package org.example.eieras;

import org.example.eieras.buyer.BuyerRepo;
import org.example.eieras.buyer.SecurityConfig;
import org.example.eieras.common.Healthcheck;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.oidcLogin;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(Healthcheck.class)
@Import(SecurityConfig.class)
@TestPropertySource(properties = {"IDURA_DOMAIN=test.idura.broker", "IDURA_CLIENT_ID=test", "IDURA_CLIENT_SECRET=test"})
public class SecurityConfigTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private BuyerRepo buyerRepo;

    @Test
    void buyerGetsForbiddenOnAdmin() throws Exception {
        mockMvc.perform(get("/api/admin/test").with(oidcLogin().authorities(new SimpleGrantedAuthority("ROLE_BUYER"))))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminPassesSecurity() throws Exception {
        mockMvc.perform(get("/api/admin/test").with(oidcLogin().authorities(new SimpleGrantedAuthority("ROLE_ADMIN"))))
                .andExpect(status().isNotFound());
    }

    @Test
    void openEndpointsNeedNoLogin() throws Exception {
        mockMvc.perform(get("/api/health")).andExpect(status().isOk());
    }

    @Test
    void loginRedirectsToIduraWithBankId() throws Exception {
        mockMvc.perform(get("/oauth2/authorization/idura"))
                .andExpect(status().is3xxRedirection())
                .andExpect(header().string("Location", org.hamcrest.Matchers.containsString("acr_values=urn:grn:authn:no:bankid")));
    }
}
