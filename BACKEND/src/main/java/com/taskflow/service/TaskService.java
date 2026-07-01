package com.taskflow.service;

import com.taskflow.dto.TaskRequest;
import com.taskflow.dto.TaskResponse;
import com.taskflow.entity.Task;
import com.taskflow.entity.User;
import com.taskflow.enums.TaskPriority;
import com.taskflow.enums.TaskStatus;
import com.taskflow.exception.TaskNotFoundException;
import com.taskflow.repository.TaskRepository;
import com.taskflow.util.TaskMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class TaskService {

    private static final Logger log = LoggerFactory.getLogger(TaskService.class);

    private final TaskRepository taskRepository;
    private final CurrentUserService currentUserService;
    private final TaskMapper taskMapper;

    public TaskService(
            TaskRepository taskRepository,
            CurrentUserService currentUserService,
            TaskMapper taskMapper
    ) {
        this.taskRepository = taskRepository;
        this.currentUserService = currentUserService;
        this.taskMapper = taskMapper;
    }

    public TaskResponse createTask(TaskRequest request) {
        User user = currentUserService.getCurrentUser();
        Task task = taskMapper.toEntity(request, user);

        Task savedTask = taskRepository.save(task);
        log.info("Task Created successfully: ID {}", savedTask.getId());
        return taskMapper.toResponse(savedTask);
    }

    public Page<TaskResponse> getTasks(TaskStatus status, TaskPriority priority, String search, Pageable pageable) {
        User user = currentUserService.getCurrentUser();
        Page<Task> taskPage;

        if (search != null && !search.isBlank()) {
            taskPage = taskRepository.findByUserAndTitleContainingIgnoreCase(user, search, pageable);
        } else if (status != null && priority != null) {
            taskPage = taskRepository.findByUserAndStatusAndPriority(user, status, priority, pageable);
        } else if (status != null) {
            taskPage = taskRepository.findByUserAndStatus(user, status, pageable);
        } else if (priority != null) {
            taskPage = taskRepository.findByUserAndPriority(user, priority, pageable);
        } else {
            taskPage = taskRepository.findByUser(user, pageable);
        }

        return taskPage.map(taskMapper::toResponse);
    }

    public TaskResponse getTaskById(Long id) {
        User user = currentUserService.getCurrentUser();
        Task task = taskRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new TaskNotFoundException("Task not found with ID: " + id));
        return taskMapper.toResponse(task);
    }

    public TaskResponse updateTask(Long id, TaskRequest request) {
        User user = currentUserService.getCurrentUser();
        Task task = taskRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new TaskNotFoundException("Task not found with ID: " + id));

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        if (request.getStatus() != null) {
            task.setStatus(request.getStatus());
        }
        if (request.getPriority() != null) {
            task.setPriority(request.getPriority());
        }
        task.setDueDate(request.getDueDate());

        Task updatedTask = taskRepository.save(task);
        log.info("Task Updated successfully: ID {}", updatedTask.getId());
        return taskMapper.toResponse(updatedTask);
    }

    public void deleteTask(Long id) {
        User user = currentUserService.getCurrentUser();
        Task task = taskRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new TaskNotFoundException("Task not found with ID: " + id));
        taskRepository.delete(task);
        log.info("Task Deleted successfully: ID {}", id);
    }
}
