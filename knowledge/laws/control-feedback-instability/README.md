# Control without Feedback leads to Instability

## Metadata
- **ID:** LAW-001
- **Type:** Law
- **Level:** L3
- **Status:** Stable
- **Confidence:** Strongly Supported

## Problem
Накопление ошибок в системах, которые выполняют действия, но не проверяют их результат. Это приводит к рассинхронизации между внутренней моделью системы и реальностью.

## Principle
Закон: "CONTROL без FEEDBACK → нестабильность". Управление без обратной связи неизбежно накапливает ошибку (дрейф, потерю контроля). Каждый компонент, изменяющий состояние, должен предоставлять обратную связь компоненту-инициатору (Feedback Loop Integrity). 

## Formalization
`State_{t+1} = Control(State_t) + Error`. 
Без замкнутого контура `Error` интегрируется по времени, потенциально стремясь к бесконечности.

## Failure Modes
Разомкнутые контуры (Open-loop control), которые не считывают реальное состояние после выполнения команды, терпят неудачу при малейших возмущениях внешней среды.

## Provenance
- **Source Project:** ENGINEERING PRINCIPLES v1.0 (E-OS)
- **Context:** Выделено как универсальный Закон №1 для главного архитектора. Строго квалифицировано как `REQUIRED` в Navigation Runtime (INV-NAV-009: Feedback Loop Integrity).
