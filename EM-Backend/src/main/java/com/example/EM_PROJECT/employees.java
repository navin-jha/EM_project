package com.example.EM_PROJECT;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class employees {
   private Long id;
   private String name;
   private String email;
   private String password;
}
