package com.taskflow.service;

import com.taskflow.dto.UserSummaryResponse;
import com.taskflow.entity.User;
import com.taskflow.enums.Role;
import com.taskflow.exception.LastAdminDeletionException;
import com.taskflow.exception.SelfDeletionNotAllowedException;
import com.taskflow.exception.UserNotFoundException;
import com.taskflow.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminService {

    private static final Logger log = LoggerFactory.getLogger(AdminService.class);

    private final UserRepository userRepository;
    private final CurrentUserService currentUserService;

    public AdminService(UserRepository userRepository, CurrentUserService currentUserService) {
        this.userRepository = userRepository;
        this.currentUserService = currentUserService;
    }

    @Transactional(readOnly = true)
    public Page<UserSummaryResponse> getAllUsers(String search, Pageable pageable) {
        log.info("Admin viewed users");
        Page<User> users;
        if (search != null && !search.isBlank()) {
            users = userRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(search, search, pageable);
        } else {
            users = userRepository.findAll(pageable);
        }
        return users.map(this::mapToSummary);
    }

    @Transactional(readOnly = true)
    public UserSummaryResponse getUserById(Long id) {
        log.info("Admin viewed user: ID {}", id);
        User user = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User not found with ID: " + id));
        return mapToSummary(user);
    }

    @Transactional
    public void deleteUser(Long id) {
        User currentUser = currentUserService.getCurrentUser();
        if (currentUser.getId().equals(id)) {
            log.warn("Admin self-deletion attempt rejected: email {}", currentUser.getEmail());
            throw new SelfDeletionNotAllowedException("Admin cannot delete their own account");
        }

        User user = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User not found with ID: " + id));

        if (user.getRole() == Role.ADMIN) {
            long adminCount = userRepository.countByRole(Role.ADMIN);
            if (adminCount <= 1) {
                log.warn("Admin deletion attempt rejected - last remaining admin: target email {}", user.getEmail());
                throw new LastAdminDeletionException("Cannot delete the last remaining admin account");
            }
        }

        userRepository.delete(user);
        log.info("Admin deleted user: ID {}", id);
    }

    private UserSummaryResponse mapToSummary(User user) {
        return UserSummaryResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
