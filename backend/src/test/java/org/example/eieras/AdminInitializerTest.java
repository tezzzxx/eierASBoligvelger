package org.example.eieras;

import org.example.eieras.buyer.AdminInitializer;
import org.example.eieras.buyer.Buyer;
import org.example.eieras.buyer.BuyerRepo;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AdminInitializerTest {
    @Mock
    private BuyerRepo buyerRepo;

private static final String Admin_SUBJECT = "test-admin-123";

@Test
void shouldCreateAdminWhenNotExists() {
    when(buyerRepo.findByBankidSubject(Admin_SUBJECT))
            .thenReturn(Optional.empty());

    AdminInitializer Initializer =
            new AdminInitializer(buyerRepo, Admin_SUBJECT);
    Initializer.run();

 verify(buyerRepo).findByBankidSubject(Admin_SUBJECT);
 verify(buyerRepo, times (1)).save(any(Buyer.class));

}

@Test
void shouldNotCreateAdminWhenAlreadyExists() {
Buyer existingAdmin =
    Buyer.admin(Admin_SUBJECT,"Admin", "Admin");

when(buyerRepo.findByBankidSubject(Admin_SUBJECT))
        .thenReturn(Optional.of(existingAdmin));
AdminInitializer initializer =
        new AdminInitializer(buyerRepo, Admin_SUBJECT);
initializer.run();

verify(buyerRepo).findByBankidSubject(Admin_SUBJECT);
verify(buyerRepo, never()).save(any(Buyer.class));

}

@Test
void  shouldNotCreateAdminWhenSubjectIsBlank() {
    AdminInitializer initializer =
            new AdminInitializer(buyerRepo, "");
    initializer.run();
    verifyNoInteractions(buyerRepo);
}
}