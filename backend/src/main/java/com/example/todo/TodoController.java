package com.example.todo;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
public class TodoController {

    private final TodoRepository repository;

    public TodoController(TodoRepository repository) {
        this.repository = repository;
    }

    // GET /api/todos  -> list all todos, newest first
    @GetMapping
    public List<Todo> getAll() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    // POST /api/todos  body: {"title": "Buy milk"}
    @PostMapping
    public ResponseEntity<Todo> create(@RequestBody Todo request) {
        String title = cleanTitle(request.getTitle());
        Todo todo = new Todo();
        todo.setTitle(title);
        todo.setCompleted(false);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(todo));
    }

    // PUT /api/todos/5  body: {"title": "Buy milk", "completed": true}
    @PutMapping("/{id}")
    public Todo update(@PathVariable Long id, @RequestBody Todo request) {
        Todo todo = findOrThrow(id);
        todo.setTitle(cleanTitle(request.getTitle()));
        todo.setCompleted(request.isCompleted());
        return repository.save(todo);
    }

    // DELETE /api/todos/5
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        repository.delete(findOrThrow(id));
        return ResponseEntity.noContent().build();
    }

    private Todo findOrThrow(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Todo not found"));
    }

    private String cleanTitle(String title) {
        if (title == null || title.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Title is required");
        }
        String trimmed = title.trim();
        if (trimmed.length() > 255) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Title is too long");
        }
        return trimmed;
    }
}
