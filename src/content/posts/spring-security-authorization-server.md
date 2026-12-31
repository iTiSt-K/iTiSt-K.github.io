---
title: "Spring Authorization Server와 Spring Security 7 통합"
summary: "인증 서버의 지원 일정과 버전 전환 전에 확인할 항목을 정리합니다."
date: "2025-10-27"
category: "인증"
tags: ["ChatGPT","springboot","SpringAuthorizationServer","SpringSecurity"]
author: "kgi0412"
originalTitle: "Spring Authorization Server → Spring Security 통합"
---

## 📌 개요
Spring Authorization Server(SAS)는 Spring 팀이 직접 개발한 **OAuth 2.1 / OpenID Connect 인증 서버 프레임워크**로, Spring Security 기반의 Authorization Server를 공식적으로 대체하기 위해 2020년에 시작되었습니다.

하지만 2025년 9월 공식적으로 **Spring Security 7.0으로 통합**이 발표되었으며,  
SAS 1.5.x 버전이 마지막 릴리스가 되었습니다.  
이후 기능 개발 및 보안 업데이트는 **Spring Security 7.0 이상 버전**에서만 제공됩니다.

---

## 🔄 통합 배경
Spring 팀은 보안 관련 기능의 일관성과 유지보수를 위해  
Spring Security 내에 인증/인가 기능을 완전히 통합하기로 결정했습니다.

기존 SAS는 Spring Security 위에 구축된 별도 프로젝트였으나,  
다음과 같은 이유로 통합이 결정되었습니다.

1. **기능 중복 제거**  
   - Spring Security와 SAS 모두 인증 및 토큰 발급 로직을 포함하고 있었음.  
   - 두 프로젝트의 코드 중복 및 유지보수 비용이 커졌음.

2. **보안 패치 및 릴리스 주기 통합**  
   - Spring Security가 보안 업데이트의 중심이므로,  
     SAS의 보안 이슈 대응 속도에 차이가 발생함.  
   - 이를 통합하여 **단일 릴리스 체계로 관리**하기로 함.

3. **장기적인 프레임워크 일원화 전략**  
   - Spring Security 7.0은 Authorization Server, Resource Server, Client 기능을 모두 지원함.  
   - SAS의 기능은 Spring Security 7.0 내부 모듈(`spring-security-oauth2-authorization-server`)로 이전됨.

---

## 🧩 현재 상태

| 항목 | 내용 |
|------|------|
| **마지막 SAS 버전** | `1.5.3` |
| **통합 대상** | Spring Security `7.0` 이상 |
| **이전 대상 모듈** | `spring-security-oauth2-authorization-server` |
| **향후 릴리스 계획** | Spring Security가 지속적으로 유지보수 및 확장 |
| **SAS 1.5.x 지원 종료 시기** | 장기 지원 기간 중이며, 2026년까지 보안 패치 가능성 있음 (공식 문서 기준) |

![Spring Authorization Server Support](/assets/img/posts/Spring-Authorization-Server-Support.png)

---

## ⚙️ 마이그레이션 요약

| SAS 구성요소 | Spring Security 7 대응 구성 |
|---------------|-----------------------------|
| `OAuth2AuthorizationServerConfiguration` | `AuthorizationServerConfiguration` (spring-security 7 모듈 포함) |
| `RegisteredClientRepository` | 동일 (패키지 변경됨: `org.springframework.security.oauth2.server.authorization.client`) |
| `OAuth2AuthorizationService` | 동일 (기본 구현체 통합됨) |
| `AuthorizationServerSettings` | `AuthorizationServerProperties` 기반 설정으로 이전 예정 |
| `OAuth2TokenCustomizer` | `OAuth2TokenGenerator` / `JwtCustomizer` 로 대체 가능 |

> 💡 **Spring Security 7.0 정식 버전 릴리스는 2025년 11월 예정**이며,  
> 현재 [Milestone 3](https://github.com/spring-projects/spring-security/milestones) 단계에서 통합 테스트 중입니다.

---

## 🔗 공식 근거

- 📰 **공식 블로그 (Spring.io)**  
  [Spring Authorization Server moving to Spring Security 7.0 (2025-09-11)](https://spring.io/blog/2025/09/11/spring-authorization-server-moving-to-spring-security-7-0/)

- 🧩 **Spring Authorization Server 프로젝트 페이지**  
  [https://spring.io/projects/spring-authorization-server](https://spring.io/projects/spring-authorization-server)  
  > _"NOTICE: Spring Authorization Server has moved to Spring Security 7.0.  
  > The 1.5.x branch is the last generation of Spring Authorization Server."_  

---

## 🧭 정리

| 항목 | 권장 방향 |
|------|------------|
| 신규 프로젝트 | Spring Security 7.0 기반 Authorization Server 사용 |
| 기존 SAS 사용자 | 1.5.3 유지 가능하나, 신규 기능은 Spring Security에서만 제공 |
| 마이그레이션 시점 | Spring Security 7.0 정식 릴리스(2025년 11월 이후) 권장 |

---

## 🧰 참고 GitHub 리소스
- [spring-projects/spring-authorization-server](https://github.com/spring-projects/spring-authorization-server)
- [spring-projects/spring-security](https://github.com/spring-projects/spring-security)

---

📅 **Last updated:** 2025-10-27  
✍️ **Author:** 정리 by ChatGPT (based on official Spring.io announcements)
