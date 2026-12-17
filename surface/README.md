# Surface Component Theme System

Компонент `$eve_surface` предоставляет базовую систему темизации для интерактивных и неинтерактивных поверхностей.

## Архитектура

### Цветовая палитра

**Адаптивные цвета** (наследуются от mol_theme):
- `primary` - основной цвет интерфейса (mol_theme_hue)
- `secondary` - вторичный цвет (mol_theme_hue + 90deg)
- `tertiary` - третичный цвет (mol_theme_hue - 90deg)

**Семантические цвета** (фиксированные hue):
- `danger` (0deg) - деструктивные действия, ошибки
- `warning` (45deg) - предупреждения, важные уведомления
- `success` (145deg) - успешные операции
- `info` (210deg) - информационные сообщения

**Уровни поверхностей** (неинтерактивные фоны):
- `lowest`, `low`, `medium`, `high`, `highest` - для создания визуальной иерархии

### Варианты отображения (Variants)

1. **solid** - заполненная поверхность с высоким контрастом
   - Насыщенный цветной фон
   - Белый/черный текст для максимальной читаемости
   - Используется для primary actions (CTA)

2. **soft** - мягкая поверхность с тонированным фоном
   - Полупрозрачный цветной фон (opacity ~0.15)
   - Цветной текст
   - Используется для вторичных элементов с меньшим визуальным весом

3. **outline** - обведенная поверхность
   - Прозрачный фон
   - Цветная рамка и текст
   - Используется для альтернативных действий

4. **ghost** - призрачная поверхность
   - Полностью прозрачная до взаимодействия
   - Минимальный визуальный вес
   - Используется для tertiary actions

### Состояния (States)

Каждый вариант поддерживает состояния:
- `enabled` - базовое состояние
- `hover` - наведение курсора
- `pressed` - активное нажатие
- `disabled` - недоступное состояние
- `loading` - процесс загрузки

### Размеры (Sizes)

- `xs` - extra small (28px height)
- `sm` - small (32px height)
- `md` - medium (40px height) - по умолчанию
- `lg` - large (48px height)
- `xl` - extra large (56px height)

## Использование CSS переменных

### Структура переменных

```
--eve_surface_{color}_{variant}_{property}
--eve_surface_{color}_{variant}_{state}_{property}
```

Примеры:
```css
/* Базовое состояние */
--eve_surface_primary_solid_bg
--eve_surface_primary_solid_text

/* Состояния hover/pressed */
--eve_surface_primary_solid_hover_bg
--eve_surface_primary_solid_pressed_bg

/* Disabled состояние */
--eve_surface_primary_solid_disabled_bg
--eve_surface_primary_solid_disabled_text
```

**Note о border:** Border цвета не выделены в отдельные переменные, т.к.:
- **solid/soft/ghost**: всегда `transparent`
- **outline**: использует цвет из `*_text` переменной (следует за текстом)

### Пример применения

```css
[eve_surface_color="primary"][eve_surface_variant="solid"] {
  background: var(--eve_surface_primary_solid_bg);
  color: var(--eve_surface_primary_solid_text);
  border: var(--eve_surface_border_width) solid transparent;
}

[eve_surface_color="primary"][eve_surface_variant="outline"] {
  background: transparent;
  color: var(--eve_surface_primary_outline_text);
  border: var(--eve_surface_border_width) solid var(--eve_surface_primary_outline_text);
}

[eve_surface_state="hover"] {
  background: var(--eve_surface_primary_solid_hover_bg);
  /* Border автоматически следует за color для outline */
}
```

## Технические детали

### Значения токенов генерируются

Файл темы больше не ведётся руками: все значения считает модуль `eve/palette/`
(математика OKLCH + генератор токенов), см. [решение о цветовом движке](../decisions/color_engine/readme.md).

* Хрома — доля от максимально доступной для тона и светлоты, поэтому цвета насыщенные
  и не обрезаются в серый.
* Состояния — поправки светлоты и альфы, а не отдельные цвета.
* Пара чернил для текста выбирается по контрасту, заливки силы solid гарантированно
  дают AA (4.5+) — это проверяют тесты `palette/palette.test.ts`.
* Токены: `--eve_surface_{color}_{variant}_{part}_{state}`, размеры `--eve_surface_size_{size}_{property}`,
  радиусы `--eve_surface_radius_{size}`, переходы `--eve_surface_transition_*`.

### Наследование от mol_theme

Темы переключаются атрибутом `mol_theme="$mol_theme_dark" | "$mol_theme_light"` —
плагин `$mol_theme_auto` работает как раньше, а значение тона задаётся моделью темы
(`--eve_theme_hue`, `--eve_surface_*_hue`) и может быть переопределено на любом узле
через CSS-переменные.
