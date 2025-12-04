package com.ssjl.Config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")  // ✅ Corrigido: era "/*" deveria ser "/**"
                        .allowedOrigins(
                            "http://localhost:3000",      // ✅ Removido a barra final
                            "http://127.0.0.1:3000",      // ✅ Adicione para desenvolvimento local
                            "http://26.196.23.218:3000"   // Para produção
                        )
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH")
                        .allowedHeaders("*")  // ✅ Corrigido: era "" deveria ser "*"
                        .allowCredentials(true)
                        .maxAge(3600);  // Cache do preflight por 1 hora
            }
        };
    }
}
