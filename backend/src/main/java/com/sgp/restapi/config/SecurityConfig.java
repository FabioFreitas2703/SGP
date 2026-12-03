package com.sgp.restapi.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import java.util.List;

import com.sgp.restapi.filter.JwtAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

        private final JwtAuthenticationFilter jwtAuthenticationFilter;

        public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
                this.jwtAuthenticationFilter = jwtAuthenticationFilter;
        }

        @Bean
        public CorsConfigurationSource corsConfigurationSource() {

                CorsConfiguration configuration = new CorsConfiguration();

                configuration.setAllowedOrigins(
                                List.of("http://localhost:5173"));

                configuration.setAllowedMethods(
                                List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));

                configuration.setAllowedHeaders(
                                List.of("*"));

                UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();

                source.registerCorsConfiguration("/**", configuration);

                return source;
        }

        @Bean
        public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

                http

                                .csrf(csrf -> csrf.disable())
                                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                                .headers(headers -> headers.frameOptions(frame -> frame.sameOrigin()))

                                .httpBasic(basic -> basic.disable())
                                .formLogin(form -> form.disable())

                                .authorizeHttpRequests(auth -> auth
                                                .requestMatchers("/swagger-ui/**", "/swagger-ui.html",
                                                                "/v3/api-docs/**")
                                                .permitAll()
                                                .requestMatchers("/h2-console/**").permitAll()

                                                // Login público
                                                .requestMatchers(HttpMethod.POST, "/api/auth/login").permitAll()

                                                // Cadastro público de usuários
                                                .requestMatchers(HttpMethod.POST, "/api/auth/registro").permitAll()

                                                // Cadastro de usuários somente para ADMIN
                                                .requestMatchers(HttpMethod.POST, "/api/usuarios").hasRole("ADMIN")

                                                // Edição de usuários somente para ADMIN
                                                .requestMatchers(HttpMethod.PUT, "/api/usuarios/**").hasRole("ADMIN")

                                                // Exclusão de usuários somente para ADMIN
                                                .requestMatchers(HttpMethod.DELETE, "/api/usuarios/**").hasRole("ADMIN")

                                                // Demais endpoints exigem autenticação
                                                .anyRequest().authenticated())

                                                // Tratamento de erros de autenticação e autorização
                                                .exceptionHandling(exception -> exception

                                                .authenticationEntryPoint((request, response, ex) -> {
                                                        response.setStatus(401);
                                                        response.setContentType("application/json");
                                                        response.setCharacterEncoding("UTF-8");

                                                        response.getWriter().write(
                                                                        "{\"error\":\"Autenticação necessária. Informe um token JWT válido.\"}");
                                                })

                                                .accessDeniedHandler((request, response, ex) -> {
                                                        response.setStatus(403);
                                                        response.setContentType("application/json");
                                                        response.setCharacterEncoding("UTF-8");

                                                        response.getWriter().write(
                                                                        "{\"error\":\"Você não tem permissão para acessar este recurso.\"}");
                                                }))

                                                .sessionManagement(session -> session
                                                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                                                .addFilterBefore(
                                                jwtAuthenticationFilter,
                                                UsernamePasswordAuthenticationFilter.class);

                return http.build();
        }
}