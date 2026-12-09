package org.example.eieras.buyer;

import java.util.List;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.oauth2.client.web.DefaultOAuth2AuthorizationRequestResolver;
import org.springframework.security.oauth2.core.oidc.user.DefaultOidcUser;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, ClientRegistrationRepository clients, BuyerRepo buyerRepo) throws Exception {
        DefaultOAuth2AuthorizationRequestResolver resolver = new DefaultOAuth2AuthorizationRequestResolver(clients, "/oauth2/authorization");
        resolver.setAuthorizationRequestCustomizer(request -> request.additionalParameters(params -> {
            params.put("acr_values", "urn:grn:authn:no:bankid");
            params.put("prompt", "login");
        }));

        OidcUserService oidcUserService = new OidcUserService();

        http
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        .anyRequest().permitAll())
                .oauth2Login(login -> login
                        .authorizationEndpoint(endpoint -> endpoint.authorizationRequestResolver(resolver))
                        .userInfoEndpoint(userInfo -> userInfo.oidcUserService(request -> {
                            OidcUser user = oidcUserService.loadUser(request);
                            Buyer buyer = buyerRepo.findByBankidSubject(user.getSubject())
                                    .orElseGet(() -> buyerRepo.save(new Buyer(user.getSubject(), user.getGivenName(), user.getFamilyName())));
                            return new DefaultOidcUser(List.of(new SimpleGrantedAuthority("ROLE_" + buyer.getRole())), user.getIdToken());
                        })))
                .logout(logout -> logout.logoutSuccessUrl("/"))
                .csrf(csrf -> csrf.spa());
        return http.build();
    }
}
