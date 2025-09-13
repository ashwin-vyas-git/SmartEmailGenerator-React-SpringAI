package com.InboxIQ.Controller;

import com.InboxIQ.Model.EmailRequest;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/email")
@CrossOrigin(origins = "*")
public class EmailController {


        private final ChatClient chatClient;


    public EmailController(ChatClient chatClient) {
        this.chatClient = chatClient;
    }

    @PostMapping("/generate")
        public ResponseEntity<String> generateReply(@RequestBody EmailRequest request)
       {

               // Build Prompt
            String prompt = buildPrompt(request.getContent(), request.getTone());


              // Send Request
        ChatResponse response = chatClient.prompt(prompt).call().chatResponse();

           String reply = response.getResult().getOutput().getText();

            return ResponseEntity.ok(reply);
       }

        private String buildPrompt(String content, String tone)
        {

           StringBuilder prompt = new StringBuilder();
           prompt.append("Generate a professional email reply for the following email");
           if(tone != null && !tone.isEmpty())
           {
               prompt.append("Use a").append(tone).append("tone.");
               // Use a professional tone.
           }
            prompt.append("Original Email: \n").append(content);
            return prompt.toString();
        }


    }
