package org.example.eieras.common;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
@RequestMapping("/api")
public class Healthcheck{

    @GetMapping("/health")
    public String health(){
        return "ok";
    }

}
