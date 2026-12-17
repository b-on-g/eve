# Инвентаризация компонентов: Ant Design / Base UI / React Aria — материал для plan ui-kit на $mol (DS Eve)

Дата исследования: 2026-12-17. Источники: ant.design (на момент проверки — v6.7.4) и **5x.ant.design (v5.29.3 — актуальная ветка 5.x)**, каталог `github.com/ant-design/ant-design/components/*` (ветки `master` и `5.x-stable`), base-ui.com (Base UI **v1.9.0**, MUI), react-spectrum.adobe.com + исходники `packages/react-aria-components/src` (Adobe).

Примечание по версиям antd: список ниже — по **v5.x** (как и просили), дельты v6.0+ помечены `→v6`.

---

## 1. Ant Design 5.x — полный список компонентов по категориям

### General (4)
| Компонент | Ключевые варианты/пропсы и составные части |
|---|---|
| **Button** | `type` (primary/default/dashed/text/link), `danger`, `size` (large/middle/small), `shape` (default/circle/round), `loading` (встроенный спиннер), `disabled`, `ghost`, `block`, `icon`, `color`/`variant`-набор оттенков (blue/purple/…/gold + filled/outlined/dashed/text, v5.21+); иконочные кнопки, ButtonGroup (в пользу Space/Segmented) |
| **FloatButton** | `shape` circle/square, `type` primary/default, `icon`/`description`, `trigger` click/hover, `tooltip`, `badge`; составные: `FloatButton.Group` (меню с триггером), `FloatButton.BackTop`; позиционирование fixed через style (right/bottom) |
| **Icon** | легаси-обёртка SVG (в v5 рекомендуют `@ant-design/icons`): `type`, `theme` (outlined/filled/twoTone), `spin`, `twoToneColor` |
| **Typography** | составные `Title`(h1–h5)/`Text`/`Paragraph`; `type` secondary/success/warning/danger, `disabled`, `strong`, `code`, `mark`, `keyboard`, `delete`, `underline`, `copyable` (text/tooltips/icon), `editable` (startText/onChange/onEnd), `ellipsis` (rows/expandable/symbol/tooltip) |

### Layout (6)
| Компонент | Варианты и части |
|---|---|
| **Divider** | `type` horizontal/vertical, `orientation` left/center/right, `dashed`, `plain`, текст-разделитель внутри линии |
| **Flex** | `vertical`, `wrap`, `justify/align/vertical-align`, `gap` (small/middle/large/число), `component`; тонкая обёртка над flexbox |
| **Grid (Row/Col)** | `span/offset/push/pull/order`, адаптив `xs..xxl`, `gutter` (число/объект с xs..), `align`, `justify`, `wrap` |
| **Layout** | `Layout` + `Header`/`Sider`/`Content`/`Footer`; `Sider`: `collapsible`, `collapsedWidth`, `trigger`, `breakpoint`, `theme` light/dark, `reverseArrow`; автоматически переносит контент при схлопывании |
| **Space** | `direction`, `size` (small/middle/large/число/массив), `align`, `wrap`, `split`, `Space.Compact` — «слипшиеся» контролы (input+button, segmented и т.п.) |
| **Splitter** | панели `Splitter.Panel` с `size`/`defaultSize`/`min`/`max`/`collapsible`, `layout` horizontal/vertical, `onResizeStart/End`, lazy-рендер; v5.21+ |

### Navigation (7)
| Компонент | Варианты и части |
|---|---|
| **Anchor** | `items` (иерархия ссылок), `affix`, `offsetTop`, `bounds`, `targetOffset`, `getContainer`, `showInkInFixed`, `getCurrentAnchor`; скролл-спай |
| **Breadcrumb** | `items` (title/href/icon/overlay/menu/onClick), `separator`, `itemRender`, `breadcrumbNameMap`/routes; сворачивание длинных цепочек |
| **Dropdown** | `menu.items` (item/submenu/group/divider, `danger`, `disabled`, `icon`, выделенный пункт), `trigger` hover/click/contextMenu, `placement`, `arrow`, `open`; обычно триггерится кнопкой |
| **Menu** | `items`, `mode` vertical/horizontal/inline, `theme` light/dark, `selectable`, `multiple`, `inlineCollapsed`, `expandIcon`, `subMenuOpenDelay`, `motion`; уровни подменю, бок-пункты, группа, разделитель |
| **Pagination** | `total`, `current`/`pageSize` (controlled), `showSizeChanger`, `showQuickJumper`, `showTotal`, `simple`, `responsive`, `itemRender`, `disabled` |
| **Steps** | `items` (title/description/icon/subTitle/status/disabled), `current`, `status` wait/process/finish/error, `direction` h/v, `labelPlacement`, `progressDot`, `type` navigation/default, `size` |
| **Tabs** | `items` (key/label/children/icon/closable/disabled), `type` line/card/editable-card, `tabPosition` top/right/bottom/left, `size`, `activeKey`/`defaultActiveKey`, `centered`, `animated`, `tabBarExtraContent`, `hideAdd`, `onEdit` |

### Data Entry (18)
| Компонент | Варианты и части |
|---|---|
| **AutoComplete** | `options` (с кастомным контентом), `allowClear`, `filterOption`, `onSearch`, `dropdownStyle`, `placement`, `backfill`; по сути Select с произвольным вводом (для подсказок) |
| **Cascader** | `options` (дерево: value/label/children/disabled/loading), `multiple`, `changeOnSelect`, `expandTrigger` click/hover, `showSearch`, `fieldNames`, `loadData` (ленивые ветки), `displayRender`, `placement`, `maxTagCount` |
| **Checkbox** | `checked`/`defaultChecked`, `indeterminate`, `disabled`, `value`, автоперенос текста; `Checkbox.Group` (`options`, `disabled`, controlled `value`) |
| **ColorPicker** | `value` (hex/rgb/hsb), `format`, `showText`, `trigger`, `presets` (палитры), панели выбора (Panel), `disabled`, `onOpenChange`, `colorPickerProps` |
| **DatePicker** | `picker` year/quarter/month/week/date/time, `format`, `disabledDate`, `disabledTime`, `showTime`, `showNow`, `presets`, `placement`, `renderExtraFooter`, `allowClear`, `order`; составные: `RangePicker` (пара дат, `allowEmpty`, `separator`, `order`, пересечение периодов), Home/End-навигация |
| **Form** | `Form` (layout horizontal/vertical/inline, `size`, `disabled`, `colon`, `requiredMark`, `validateMessages`, `scrollToFirstError`, `preserve`); `Form.Item` (`rules` — required/type/min/max/pattern/validator/transform/validateTrigger/warningOnly, `label`+`labelCol`/`wrapperCol`, `tooltip`, `extra`, `help`, `validateStatus` success/warning/error, `dependencies`, `shouldUpdate`, `noStyle`, `normalize`/`getValueFromEvent`); `Form.List` (fields/add/remove/move, rules на список); `Form.Provider`; `useForm` (validateFields/resetFields/setFieldsValue/setFieldValue/getFieldsError) |
| **Input** | `status` error/warning, `size`, `allowClear`, `maxLength`+`showCount`, `prefix`/`suffix`, `addonBefore`/`addonAfter`, `disabled`; составные: `Input.Search` (enterButton/loading), `Input.Password` (visibilityToggle), `Input.TextArea` (autoSize/showCount/resizable), **`Input.OTP`** (v5.21+: `length`, `mask`, `formatter`, `status`, автоперенос фокуса) |
| **InputNumber** | `min`/`max`/`step`/`precision`, `formatter`/`parser`, `stringMode` (bigNumber), `keyboard`, `controls` (стрелки↑↓/кастом), `changeOnWheel`, `prefix`/`suffix`/`addon*`, `status`, `readOnly` |
| **Mentions** | `options`, `prefix` (@/#), `rows`, `validateSearch`, `loading`, `placement`, `filterOption`, `onSelect`; textarea с popup-подсказками |
| **Radio** | `checked`, `disabled`, `value`, `autoFocus`; `Radio.Group` (`options`, `optionType` default/button — «радио-кнопки», `buttonStyle` solid/outline, `block`, `size`) |
| **Rate** | `count`, `allowHalf`, `allowClear`, `character` (кастомная иконка), `tooltips`, `disabled`, `onHoverChange` |
| **Select** | `mode` multiple/tags, `options` (label/value/disabled/title), `optionFilterProp`, `showSearch`/`filterOption`, `maxTagCount`/`maxTagPlaceholder`, `labelInValue`, `virtual`, `listHeight`, `popupMatchSelectWidth`, `tokenSeparators`, `notFoundContent`, `status`, `placement`, `loading`, `showArrow`, `allowClear`, `optionRender`; составные: `Select.OptGroup` (часто в пользу options), TreeSelect-аналог отдельно |
| **Slider** | диапазон (2 значения), `marks` (реестр/массив/кастом-рейки), `step`, `dots`, `included`, `vertical`, `reverse`, `tooltip` (open/formatter), `keyboard`, `disabled`, `min`/`max` |
| **Switch** | `checked`, `checkedChildren`/`unCheckedChildren` (в т.ч. иконки loading), `loading`, `disabled`, `size` default/small |
| **TimePicker** | `format`, `hourStep/minuteStep/secondStep`, `disabledHours/Minutes/Seconds`, `hideDisabledOptions`, `showNow`, `presets`, `placement`, `inputReadOnly`, `allowEmpty`; реализован поверх DatePicker (picker=time) |
| **Transfer** | `dataSource`/`targetKeys`/`selectedKeys`, `titles`, `operations` (перенос вправо/влево), `showSearch`+`filterOption`, `render`, `oneWay`, `pagination`, `selectAllLabels`/`selections` (выбрать все/инвертировать), `listStyle`, `status`-иконки; два списка + кнопки-трансфер |
| **TreeSelect** | `treeData` (value/title/children), `treeCheckable`, `treeCheckStrictly`, `showCheckedStrategy` (SHOW_ALL/SHOW_PARENT/SHOW_CHILD), `treeNodeFilterProp`/`treeNodeLabelProp`, `loadData`, `treeDefaultExpandAll`, `maxTagCount`, `multiple`, `showSearch`; состав из Tree + Select |
| **Upload** | `fileList` (status uploading/done/error/removed), `beforeUpload`, `customRequest`, `action`/`headers`, `accept`, `multiple`, `listType` text/picture/picture-card, `maxCount`, `showUploadList` (preview/remove/download icons), `Upload.Dragger` (drag&drop зона), `directory`, `progress`, `onDrop`, `onPreview`, `onDownload` |

### Data Display (20, v5)
| Компонент | Варианты и части |
|---|---|
| **Avatar** | `size` (small/default/large/число), `shape` default/circle, `src`/`srcSet`/`icon`, `gap`, `alt`, `draggable`; `Avatar.Group` (`max`, `maxPopover`, `size`, `shape`) |
| **Badge** | `count`/`showZero`/`overflowCount` (10+), `dot`, `size` default/small, `status` success/processing/default/error/warning, `text`, `color`, `offset`; `Badge.Ribbon` (text, color, placement) |
| **Calendar** | `dateCellRender`/`monthCellRender`/`dateFullCellRender`, `headerRender`, `fullscreen`, `validRange`, `mode` month/year, `onPanelChange`; отдельный недатованный «календарь-планёрка» (для DateRangePicker используется RangeCalendar внутри) |
| **Card** | `title`/`extra`, `bordered`, `hoverable`, `loading`, `size` default/small, `cover`, `actions`, `type` inner; `Card.Grid` (сетка), `Card.Meta` (avatar/title/description) |
| **Carousel** | `autoplay`, `dots`, `dotPosition`, `effect` scrollx/fade, `easing`, `beforeChange/afterChange`, `pauseOnHover`; императивные методы goTo/next/prev, lazy-слайды |
| **Collapse** | `items` (key/label/children/extra), `accordion` (одна секция), `ghost`, `bordered`, `size`, `expandIcon`, `collapsible` header/icon/disabled |
| **Descriptions** | `items` (label/children/span), `column` (число/адаптивно), `bordered`, `size`, `layout` horizontal/vertical, `title`, `extra`, `labelStyle`/`contentStyle` |
| **Empty** | `image` (default/simple/артефакт), `description`, `imageStyle`, `footer`; используется как empty-state в Select/Table/Tree |
| **Image** | `src`/`srcSet`, `fallback`, `placeholder`, `width/height`, `preview` (mask, toolbarRender, scaleStep, movable/zoomable, forceRender), `onError`, `onLoad`; `Image.PreviewGroup` (count, controlled `current`) |
| **List** | `dataSource`/`renderItem`, `header`/`footer`, `bordered`, `split`, `loading` (Skeleton), `pagination` (пропсы Pagination), `grid` (gutter/column/xs..), `size`; `List.Item` (`actions`, `extra`) + `List.Item.Meta` (avatar/title/description). *→v6: помечен DEPRECATED, замена `Listy`* |
| **Popover** | `content`, `title`, `trigger` hover/click/focus, `placement` (12 вариантов), `arrow` (pointAtCenter), `overlayStyle`, `open` (controlled), `onOpenChange`; поверх Tooltip/Trigger |
| **QRCode** | `value`, `type` canvas/svg, `icon`, `size`, `color`, `bgColor`, `bordered`, `errorLevel` L/M/Q/H, `status` active/expired/loading, `onRefresh`, `download` |
| **Segmented** | `options` (label/value/icon/disabled), `size`, `block`, `vertical`, `shape` round, controlled `value`; переключатель вида (≈ ToggleButtonGroup) |
| **Statistic** | `title`, `value`, `precision`, `prefix`/`suffix`, `valueStyle`, `formatter`, `loading`, `groupSeparator`; `Statistic.Countdown` (`value`, `format`, `onFinish`) |
| **Table** | `columns` (title/dataIndex/key/**render**/sorter/filter/filteredValue/filterMultiple/fixed/width/align/ellipsis/responsive/className), `rowSelection` (checkbox/radio, selectedRowKeys, selections, checkStrictly, preserveSelectedRowKeys, columnTitle, onSelectAll), `pagination` (полные пропсы Pagination, позиция), `expandable` (expandedRowRender/rowExpandable/expandRowByClick/expandedRowKeys), `scroll` x/y, `sticky`, `virtual` (виртуализация, v5.9+), `summary` (`Table.Summary` fixed bottom/top, `Table.Summary.Row/Cell`), `loading`, `size`, `bordered`, `title`/`footer`, `onChange` (sorter/filters), `emptyText`, `showSorterTooltip`, `sortDirections`, `rowClassName`, `onRow`; сортировка/фильтры/группировка/фикс. колонок/итоги/дроп-даун фильтра |
| **Tag** | `color` (preset success/processing/error/warning/default, кастомный hex, статусный preset), `icon`, `closable` (+`onClose`, `closeIcon`), `bordered`, `Tag.CheckableTag` (checked/onChange) |
| **Timeline** | `items` (color, dot, label, children, position), `mode` left/right/alternate, `pending` + `pendingDot`, `reverse` |
| **Tooltip** | `title`, `placement` (top/bottom/left/right + оффсеты), `trigger` hover/focus/click, `open`, `color` (preset/кастом), `arrow` (pointAtCenter), `mouseEnterDelay`/`mouseLeaveDelay`, `destroyTooltipOnHide`, `overlayInnerStyle`; `title=""` отключает |
| **Tour** | `steps` (target — ref/CSS/функция, title, description, cover, placement, mask, nextButtonProps/prevButtonProps), `current`, `open`, `onFinish`, `type` primary/default, `arrows`, `indicators`; типичен для onboarding |
| **Tree** | `treeData` (key/title/children/icon/checkable/selectable/disabled/isLeaf), `checkable`(+поиск по checked-поддеревьям/`checkStrictly`), `selectable`, `multiple`, `expandedKeys`/`selectedKeys`/`checkedKeys` (controlled), `loadData`, `draggable` (onDrop/`allowDrop`/`blockNode`), `showLine`, `switcherIcon`, `titleRender`, `virtual`, `filterTreeNode`, `treeDataSimpleMode`; `Tree.DirectoryTree` |

### Feedback (11)
| Компонент | Варианты и части |
|---|---|
| **Alert** | `type` success/info/warning/error, `message`/`description`, `banner`, `closable` (`closeText`, `onClose`, `afterClose`), `showIcon`, `icon` (кастом), `action` (произвольные кнопки) |
| **Drawer** | `placement` right/left/top/bottom, `width`/`height`, `closable`, `mask`, `keyboard`, `push` (вложенные дроверы), `destroyOnClose`, `title`/`extra`/`footer`, `styles` (mask/wrapper/header/body), `open` |
| **Message** | императивный API `message.success/info/warning/error/loading/open` (`duration`, `key`, `icon`, `content`, `onClick`, `top`, `maxCount`); `message.useMessage()` для контекста темы/локали; компонента «Message» как такового нет |
| **Modal** | `open`, `title`, `footer` (свойства OK/Cancel кнопок), `closable`, `mask`, `keyboard`, `centered`, `width`, `okType` primary/danger, `confirmLoading`, `destroyOnClose`, `styles` (header/body/footer/mask), `zIndex`; `Modal.confirm/info/success/error/warning` (promise-API), `Modal.useModal`; Alert-диалог строится из Modal |
| **Notification** | императивный API `notification.*` (placement top/bottom × left/right, `description`, `btn`, `icon`, `closeIcon`, `duration`, `pauseOnHover`, `getContainer`); `useNotification()`; отличие от Message: больше контента и действий |
| **Popconfirm** | `title`/`description`, `okText`/`cancelText`, `okType`, `okButtonProps`/`cancelButtonProps`, `icon`, `disabled`, `onConfirm`/`onCancel`, `open` (controlled); Popover + 2 кнопки |
| **Progress** | `percent`, `type` line/circle/dashboard, `status` normal/active/success/exception, `strokeColor` (строка/градиент), `strokeLinecap`, `strokeWidth`, `size` (small/default/число), `showInfo`, `format`, `steps` + `success` (порог), `trailColor` |
| **Result** | `status` success/error/info/warning/403/404/500, `title`, `subtitle`, `icon` (кастом), `extra` (кнопки), `footer` |
| **Skeleton** | `active`, `avatar` (shape/size), `paragraph` (rows/width), `title`, `loading`, `round`; `Skeleton.Button/Avatar/Input/Image/Node` для точечных плейсхолдеров |
| **Spin** | `spinning`, `size` default/small/large, `tip`, `delay`, `indicator` (кастом), `fullscreen` (v5.12+), `percent` (прогресс загрузки), HOC-обёртка содержимого |
| **Watermark** | `content` (строка/массив), `font` (size/color/fontFamily/weight), `rotate`, `gap` (x/y), `width`/`height`, `image`, `zIndex`, `inherit` (наследование во вложенных контейнерах) |

### Other (4)
| Компонент | Варианты и части |
|---|---|
| **Affix** | `offsetTop`/`offsetBottom`, `target` (контейнер-скролл), `onChange` — «липкий» элемент |
| **App** | контейнер, дающий `App.useApp()` → `message`/`notification`/`modal` с темой/локалью и контентом (решает проблему статических методов вне React-контекста) |
| **ConfigProvider** | `theme` (token/algorithm/components/cssVar/hashed), `locale`, `direction` rtl/ltr, `prefixCls`, `componentSize`, `form` (validateMessages, requiredMark), `table`/`select`/`pagination` (дефолты), `getContainer`, `popupOverflow`, `wave`/`disabledWave`, вложенные провайдеры |
| **Util (_util)** | внутренние утилиты (responsiveObserve, useToken-совместимость, hooks), не публичный API |
| **BackTop** | *deprecated* → `FloatButton.BackTop` |

→v6 дельты: `Listy` (замена List), `Masonry`, `BorderBeam`, `zeroRuntime`-режим темы, `Util` как публичный раздел; antd v6 также добавляет `SliderInput`, редактируемый `Listy`, `BorderBeam` — следить за release notes.

Итого «публичных» компонентов v5.x: **~63** (General 4 + Layout 6 + Navigation 7 + Data Entry 18 + Data Display 20 + Feedback 11 + Other 4 + BackTop), плюс под-компоненты (≈120 публичных API-сущностей вроде `Form.Item`, `Table.Summary`, `Input.OTP`, `Avatar.Group`…).

---

## 2. Токены и тема Ant Design v5

### Архитектура (4 уровня)
1. **Seed Token** — источники намерения (~35 шт.): `colorPrimary/colorSuccess/colorWarning/colorError/colorInfo/colorLink`, `colorBgBase`, `colorTextBase`, `borderRadius` (6), `controlHeight` (32), `fontSize` (14), `fontFamily`/`fontFamilyCode`, `lineWidth`/`lineType`, `motion` + 8 кривых (`motionEaseInOut` и пр.), `motionUnit`, `sizeUnit`/`sizeStep` (база 4-пиксельной сетки), `wireframe`, `zIndexBase` (0), `zIndexPopupBase` (1000), `opacityImage`, `sizePopupArrow`, `focusOutline`; набор пресетных палитр (blue/purple/cyan/green/magenta/pink/red/orange/yellow/volcano/geekblue/lime/gold).
2. **Map Token** — дивергируется из Seed алгоритмом (~70 шт.): `colorBgContainer/Elevated/Layout/Mask/Blur/Solid(Spotlight)`, `colorBorder(.Secondary)`, `colorText(.Secondary/.Tertiary/.Quaternary)`, `colorFill(.Secondary/.Tertiary/.Quaternary)`, статусные серии `colorPrimary*/colorError*/colorSuccess*/colorWarning*/colorInfo*` (Bg/BgHover/Border/Text/…), `borderRadiusXS/SM/LG/Outer`, `fontSizeSM/LG/XL/Heading1..5`, `lineHeight(+Heading1..5)`, `sizeXXS..XXL` (4/8/12/16/20/24/32/48), `controlHeightSM/LG/XS`, `motionDurationFast/Mid/Slow` (0.1/0.2/0.3s), `lineWidthBold`.
3. **Alias Token** — семантические алиасы (~60 шт.): `boxShadow(.Secondary/.Tertiary)`, `colorTextHeading/Description/Label/Disabled/Placeholder/LightSolid`, `colorSplit`, `colorIcon(.Hover)`, `colorHighlight`, `colorErrorOutline`/`colorWarningOutline`/`controlOutline(.Width)`, `colorBgTextHover/Active`, `controlItemBgActive/Hover/…`, `controlPaddingHorizontal(.SM)`, `controlInteractiveSize`, `margin(XXS..XXL)` / `padding(XXS..XL)` / `paddingContentHorizontal/Vertical*` (шкала 4/8/12/16/20/24/32/48), `fontSizeIcon`, `fontWeightStrong`, `link(Hover/Focus)Decoration`, `opacityLoading`, `screenXS..XXXL` + Min/Max (480…1920 — брейкпоинты).
4. **Component Token** — приватный токен каждого компонента (`components.<Name>` в `theme`).

### Механика темы
- `ConfigProvider theme={{ token, components, algorithm, cssVar, hashed }}`; `algorithm` — `defaultAlgorithm | darkAlgorithm | compactAlgorithm`, комбинируются массивом (dark + compact).
- `components: { Table: {...}, Button: {...} }` — переопределение Component Token **и** алиасов локально для компонента; `algorithm: true|fn` у компонента включает пересчёт (по умолчанию component token не дивергируют из Seed).
- Потребление токенов: хук `theme.useToken()`, статика `theme.getDesignToken(config)`, режим `cssVar: { prefix, key }` (CSS-переменные вместо CSS-in-JS hash), `zeroRuntime` (v6) — прекомпайл стилей.
- `ConfigProvider` вложенность (локальная тема наследует не тронутые токены), `motion: false` (выключение анимаций), Theme Editor (ant.design/theme-editor).

### «Практический вес» компонентных токенов (подсчёт по `components/*/style/token.ts` ветки master; v5 отличается незначительно)
| Компонент | Component Token'ов | Комментарий |
|---|---|---|
| Menu | **79** | самый «тяжёлый»: вертикаль/инлайн/горизонтальный/Dark-набор, danger-состояния |
| Table | **37** | ховеры/селекты/сорт/фильтры/размеры ячеек 3 ступени, sticky scrollbar, expand icon |
| Select | 16 | опции (selected/active/padding/height), selectorBg, hover/active border, outline |
| Form | **11** | label* (color/size/height/colon-margins), itemMarginBottom, verticalLabelPadding/Margin, optional mark |
| Transfer | 6 | listWidth(-LG)/listHeight/itemHeight/itemPaddingBlock/headerHeight |
| DatePicker/TimePicker | 3 (+базовый input) | presetsWidth/MaxWidth, zIndexPopup |
| Tree | 2 | directoryNodeSelected* |
| Upload | 2 | actionsColor, pictureCardSize |

**Вывод «сколько требуют Form и Table»:**
- по объёму темы: **Table ≈ 37 component tokens + полный набор alias/map (затрагивает ~20 глобальных)** — второе место после Menu (79) и заметно тяжелее остальных (медиана — 3–6 токенов); **Form ≈ 11 component tokens**, но он критичен по *поведению* (rules/validateStatus/explain/label-layout), а не по стилям;
- по связям: **Form требует ~16 control-компонентов** (Input, Input.TextArea, InputNumber, Select, TreeSelect, Cascader, DatePicker, TimePicker, Mentions, Rate, Slider, Switch, Checkbox, Radio, Upload, Transfer) — у всех должен быть общий «контракт поля» (value/onChange/disabled/status/size/плюс статус валидации от Form.Item);
- по связям: **Table требует ~12 вложенных компонентов** (Checkbox/Radio — selection, Pagination, Dropdown/Menu — фильтры, Input — поиск в фильтре, Button, Tag, Empty, Skeleton, Spin, Tooltip, Space, Typography) и является главным «толкателем» токенов состояний (row hover/selected/expanded, zebra, sticky).
- Практический итог: Form и Table — это «компоненты-системы»: их проектировать после (или параллельно с) примитивами и не раньше чем появятся Field-контракт и компактная плотность (cell padding XS/SM/MD).

---

## 3. Base UI v1.9 (MUI) и React Aria — полные списки (+ перекрёстная сверка гэпов)

### Base UI (base-ui.com/react) — headless, ~38 компонентов
- **Accordion** — набор раскрывающихся секций (single/multiple, авто-высота, пружинная анимация).
- **Alert Dialog** — модальный диалог подтверждений/необоротных действий (`role=alertdialog`, фокус-ловушка).
- **Autocomplete** — «именованный» searchable input с popup-подсказками (теги/поиск).
- **Avatar** — картинка с fallback-инициалами и групповым рендером.
- **Button** — кнопка как render-prop примитив (native semantics, compose as child).
- **Checkbox** / **Checkbox Group** — чекбокс (`indeterminate`), группа с Field-совместимостью.
- **Collapsible** — низкоуровневая «раскрывашка» (анимация высоты без аккордеон-логики).
- **Combobox** — input + popup-список (фильтрация, `multiple`, `allowCustomValue`, чипсы) — **отдельно от Select**.
- **Context Menu** — меню по правой кнопке, вложенные подменю.
- **Dialog** — модальное окно (portal, focus trap, анимация open/close).
- **Drawer** — боковая панель на базе Dialog (mobile/edge).
- **Field** — обобщённая обёртка поля: label/description/error/валидация для **любого** контрола.
- **Fieldset** — группа полей с legend (Radio Group и пр.).
- **Form** — форма с валидацией (нативной и схемной, интеграции с zod/yup/RHF).
- **Input** — текстовое поле (нативный input + стейты).
- **Menu** / **Menubar** — меню действий (checkbox/radio items, подменю) и строка меню приложения.
- **Meter** — индикатор значения в диапазоне (не «процесс операции»).
- **Navigation Menu** — главное меню сайта с всплывающими панелями (hover-intent).
- **Number Field** — числовое поле (стрелки/скролл, i18n-форматирование, bigNumber).
- **OTP Field** — ввод одноразового кода (ячейки, автофокус, password-manager).
- **Popover** — всплывающая панель (positioning, focus management).
- **Preview Card** — «hover-card» превью ссылки/сущности.
- **Progress** — прогресс операции (determinate/indeterminate).
- **Radio Group** — группа радиокнопок (Field-совместимая).
- **Scroll Area** — стилизуемый скроллбар (кросс-браузерный, sticky-элементы).
- **Select** — селект без ввода текста (popup + selection).
- **Separator** — семантический разделитель.
- **Slider** — ползунок (multiple thumbs, range, vertical).
- **Switch** — тумблер.
- **Tabs** — вкладки (activation manual/automatic).
- **Toast** — очередь уведомлений (timeout, позиции, swipe-dismiss).
- **Toggle** / **Toggle Group** — переключаемая кнопка и группа (single/multiple).
- **Toolbar** — контейнер контролов с roving tabindex и arrow-навигацией.
- **Tooltip** — подсказка (задержки, placement).
- Utils: CSP Provider, Direction Provider (RTL), `mergeProps`, `useRender`.
- *Нет:* Table, Tree, TreeGrid, Virtualizer, Date*/NumberField-расширенные даты (DateField/DatePicker), Meter есть, а Progress есть; нет Avatar-альбомов, Breadcrumbs, Stepper.

### React Aria Components (react-spectrum.adobe.com; список по исходникам `react-aria-components/src`) — ~70 файлов
- **Autocomplete** — паттерн «поиск по коллекции» (SearchField + ListBox/Menu).
- **Breadcrumbs** — хлебные крошки (родные семантики, i18n, collapse).
- **Button** — кнопка (compose-as-child, pending, href→link).
- **Calendar** / **RangeCalendar** — сетка дат, min/max, недели/месяцы, 13 календарных систем.
- **Checkbox** / **CheckboxGroup** — чекбокс + группа, form-integration (FieldError).
- **Collection** (static/dynamic collections, `useAsyncList`, loadMore) — база для ListBox/Menu/GridList/Table/TagGroup/Toolbar.
- **ColorArea / ColorField / ColorPicker / ColorSlider / ColorSwatch / ColorSwatchPicker / ColorThumb / ColorWheel** — полный набор цветовых примитивов.
- **ComboBox** — раздельный select-vs-input (`allowCustomValue`, автокомплит, async).
- **DateField / DateInput / DateSegment / TimeField / DateRangePicker / DatePicker** — сегментированные дата/время (клавиатура, i18n), popup-календарь, период (2 поля + RangeCalendar).
- **Dialog / Modal / Sheet / PreviewTrigger** — окна: модальное, боковое-«шит», hover-превью (Preview Card-аналог).
- **Disclosure** — раскрывающаяся секция (база аккордеона).
- **Drag And Drop** (`useDragAndDrop`, `DropIndicator`) + **DropZone / FileTrigger** — полный DnD и файловая зона.
- **Form / FieldError / Label / Group / Text / Heading / Header / Keyboard / OverlayArrow / Separator / SelectionIndicator** — примитивы полей и семантики.
- **GridList** — список с выделением/колонками/mobile-first; **GridLayout / TableLayout** — layout для коллекций; **Virtualizer** — виртуализация любых коллекций.
- **Input / TextArea / SearchField / TextField** — текстовые поля (TextField = поле с label/error).
- **Link** — ссылка-кнопка.
- **ListBox** — список с клавиатурной навигацией/выделением/DnD.
- **Menu / MenuTrigger / Submenu** — меню действий (checkbox/radio items, submenus, context menu trigger).
- **Meter** — индикатор значения.
- **NavigationTree / Tree / TreeDropTargetDelegate** — навигационное дерево и иерархический **TreeGrid**.
- **NumberField** — числовое поле (i18n, step/форматирование, RangeInput).
- **Popover / OverlayArrow** — панель + стрелка.
- **ProgressBar / ProgressList** — прогресс и список прогрессов задач (параллельные загрузки).
- **RadioGroup** — группа радиокнопок.
- **SearchField** — поле поиска (clear, onSearch).
- **Select** — селект (popup + ListBox).
- **Slider / SliderOutput / SliderThumb** — ползунок (range, editable value).
- **Switch** — тумблер.
- **Table / TableHeader / TableBody / Row / Cell / Column** — таблица: resize колонок, сортировка, DnD, виртуализация, expandable rows, footer, sticky-колонки, async loading.
- **Tabs** — вкладки (collection-based, collapse tab bar).
- **TagGroup** — теги/чипсы (удаляемые, keyboard nav).
- **TokenField** — «tag input» (чипсы в поле ввода).
- **Toast / ToastQueue** — очередь уведомлений.
- **ToggleButton / ToggleButtonGroup** — переключатели (single/multiple).
- **Toolbar** — тулбар (roving tabindex).
- **Tooltip** — подсказка.
- **Wizard** — мастер шагов (новое), **SharedElementTransition** — shared-element анимации.
- React Aria также даёт hook-level API (`react-aria/*`: useButton, useCalendar, useComboBox…), 30+ языков, RTL, 5 систем счисления.

### Гэпы: есть в headless («обязательный словарь»), но нет как компонента в antd
| Примитив | Base UI | React Aria | antd |
|---|---|---|---|
| **Combobox (разделение select/combobox)** | Combobox + Select раздельно | ComboBox + Select раздельно | один `Select` (search внутри), `AutoComplete` — примитивнее |
| **Toast** (очередь, позиции, swipe) | Toast | Toast/ToastQueue | `Message`/`Notification` — императивные API без компонента |
| **Toolbar** (roving tabindex) | Toolbar | Toolbar | нет (только Space.Compact) |
| **Meter** (значение, не прогресс) | Meter | Meter | нет (≈ Progress/Statistic) |
| **NumberField** (i18n/форматирование) | Number Field | NumberField | `InputNumber` — ближе к input, слабее по i18n |
| **DateField / TimeField** (сегментный ввод) | нет (даты нет вообще) | DateField/TimeField/DateSegment | `DatePicker` c mask-вводом, отдельного сегментного поля нет |
| **Preview Card / Hover Card** | Preview Card | PreviewTrigger | нет (Popover вручную) |
| **Scroll Area** | Scroll Area | нет (нативный) | нет |
| **Context Menu / Menubar / Navigation Menu** | есть все три | ContextMenu (MenuTrigger), NavigationTree | `Dropdown trigger=contextMenu`, `Menu mode=horizontal` — частично |
| **Toggle / Toggle Group / Atom** | Toggle, Toggle Group | ToggleButton(+Group) | `Segmented`, `Button` c type=link — частично |
| **Field / Fieldset (контракт поля)** | Field, Fieldset | Label/FieldError/Group | `Form.Item` (привязка только к Form) |
| **Scroll/TreeGrid, Virtualizer** | нет | Tree, Virtualizer, TableLayout | `Table virtual`, `Tree virtual` — внутри компонентов |
| **TokenField (tag input)** | нет | TokenField | `Select mode=tags`, `Mentions` — частично |
| **OTP Field** | OTP Field | нет | `Input.OTP` (v5.21) |
| **Sheet (нижний/боковой)** | Drawer | Sheet | `Drawer placement=top/left/right` |
| **DnD-примитивы, DropZone** | нет | Drag&Drop, DropZone, FileTrigger | `Upload.Dragger`, `Table` без DnD |
| **Wizard, SharedElementTransition** | нет | есть | нет (`Steps` вручную) |
| **Метрика-набор цветовых примитивов** | нет | ColorArea/Wheel/Slider/Swatch | `ColorPicker` — компонент, но без примитивов |

### Обратные гэпы (есть в antd, нет в headless — бизнес-плоскость)
Table (фильтры/сортировка/selection/summary/fix), Descriptions, Statistic(+Countdown), Timeline, Transfer, TreeSelect, Cascader, Carousel, Collapse, Empty, Result, Skeleton, Watermark, QRCode, Tour, Steps, Breadcrumb (partially RAC Breadcrumbs), Pagination, Layout/Space/Grid, Message/Notification/Popconfirm как готовые API, Image (preview group), Card, Rate, Mentions, Affix/FloatButton.

---

## 4. Сводная таблица (antd / Base UI / React Aria / наш текущий набор)

Легенда: `+` — есть, `~` — есть частично/аналог, `-` — нет. Наш набор: Button, Surface, Flex, Page, Alert, Card, Checkbox(+group), Radio(+group), Switch, Tabs, Segmented, Chip, Avatar, Slider, Badge, Empty, Pagination, Text, Link, theme/palette.

| Компонент | antd 5.x | Base UI | React Aria | Наш |
|---|---|---|---|---|
| Button (+IconButton, loading) | + | + | + | + |
| ToggleButton / Toggle Group | ~ (Segmented) | + / + | + / + | ~ (Segmented) |
| Icon | + | - | + (пакет иконок) | - |
| Text/Heading (Typography) | + | - | + (Text/Heading) | + (Text) |
| Link | + (Typography.Link) | - | + | + |
| Input (text) | + | + | + (Input/TextField) | - |
| TextArea | + (Input.TextArea) | ~ (Input) | + | - |
| SearchField | + (Input.Search) | ~ (Autocomplete) | + | - |
| NumberField/InputNumber | + | + | + | - |
| OTP Field | + (Input.OTP) | + | - | - |
| Field/Set (label+error контракт) | ~ (Form.Item) | + | + | - |
| Form (validate/rules) | + | + | + | - |
| Checkbox (+group) | + | + | + | + |
| Radio (+group) | + | + | + | + |
| Switch | + | + | + | + |
| Slider (+range) | + | + | + | + |
| Select (без ввода) | + | + | + | - |
| Combobox/AutoComplete | ~ | + | + | - |
| Mentions | + | - | - | - |
| Rate | + | - | - | - |
| DatePicker (+range, Calendar) | + | - | + (DateField/Calendar/RangeCalendar) | - |
| TimePicker / TimeField | + | - | + | - |
| ColorPicker (+примитивы) | + | - | + (+Swatch/Wheel/Area) | - |
| Upload / DropZone | + | - | + (DropZone/FileTrigger) | - |
| Table (sort/filter/selection) | + | - | + | - |
| Tree (+virtual, draggable) | + | - | + | - |
| TreeSelect / Cascader | + / + | - | ~ (Tree+Select вручную) | - |
| Transfer | + | - | - | - |
| List / GridList | + (v5) | - | + (GridList) | - |
| Card | + | - | - | + |
| Descriptions | + | - | ~ (LabeledValue в S2) | - |
| Statistic (+Countdown) | + | ~ (Meter) | - | - |
| Timeline | + | - | - | - |
| Tag/Chip (+group) | + | - | + (TagGroup) | + (Chip) |
| Badge | + | - | + (в S2) | + |
| Avatar (+group) | + | + | + (в S2) | + |
| Empty (empty-state) | + | - | ~ (IllustratedMessage в S2) | + |
| Skeleton | + | - | + (в S2) | - |
| Progress | + | + | + (ProgressBar) | - |
| Meter | - | + | + | - |
| Alert (+inline/status) | + | - (есть Alert Dialog) | + (InlineAlert в S2) | + |
| Toast / Message | ~ (Message/Notification) | + | + (Toast/ToastQueue) | - |
| Modal / Dialog / Alert Dialog | + | + / + | + (Dialog/Modal) | - |
| Alert Dialog (confirm) | + (Modal.confirm/Popconfirm) | + | + (useDialog) | - |
| Drawer / Sheet | + | + | + (Sheet) | - |
| Popover | + | + | + | - |
| Tooltip | + | + | + | - |
| Preview Card / Hover Card | - | + | + (PreviewTrigger) | - |
| Popconfirm | + | ~ (AlertDialog от триггера) | ~ (Dialog trigger) | - |
| Menu (+submenus) | + | + | + | - |
| Dropdown | + | ~ (Menu с триггером) | ~ (MenuTrigger) | - |
| Context Menu | - | + | + (trigger=contextMenu) | - |
| MenuBar / Navigation Menu | ~ (Menu horizontal) | + / + | ~ (NavigationTree) | - |
| Tabs | + | + | + | + |
| Accordion / Collapse | + (Collapse) | + (Accordion/Collapsible) | + (Disclosure) | - |
| Breadcrumb | + | - | + | - |
| Steps / Wizard | + | - | + (Wizard) | - |
| Pagination | + | - | - | + |
| Toolbar | - | + | + | - |
| Scroll Area | - | + | - | - |
| Separator/Divider | + | + | + | - |
| Segmented | + | ~ (Toggle Group) | ~ (ToggleButtonGroup) | + |
| Spin/Spinner | + | ~ (Pending-состояния кнопок) | ~ (ProgressBar/ProgressCircle) | - |
| Result | + | - | - | - |
| Image (+preview group) | + | - | + (Image в S2) | - |
| Calendar (планёрка) | + | - | + | - |
| Carousel | + | - | - | - |
| Space/Grid/Layout | + | - | - | + (Flex/Page/Surface) |
| Splitter | + | - | - | - |
| Affix / FloatButton | + | - | - | - |
| Watermark / QRCode / Tour | + | - | - | - |
| DnD-примитивы | - | - | + | - |
| Virtualizer (утилита) | ~ (virtual у Table/Tree/Select) | - | + | - |

---

## 5. Вывод: минимальный обязательный словарь зрелой DS

### Top-30 (первая очередь — «клетка полноты» antd ∩ base-ui ∩ react-aria, плюс бизнес-обязательные)
**Контролы (12):** 1. Button (+IconButton/ToggleButton/группа) · 2. Input (+TextArea) · 3. NumberField · 4. Checkbox(+group) · 5. Radio(+group) · 6. Switch · 7. Slider(+range) · 8. Select · 9. Combobox (=AutoComplete) · 10. DatePicker(+DateField/Calendar/range) · 11. TimePicker(=TimeField) · 12. Form + Field (контракт: label/description/error/validateStatus/size/disabled).
**Оверлеи и навигация (8):** 13. Dialog(+AlertDialog/Confirm) · 14. Drawer/Sheet · 15. Popover · 16. Tooltip · 17. Menu(+Dropdown, позже Context Menu) · 18. Tabs · 19. Toast · 20. Pagination.
**Дисплей (10):** 21. Table(+column/sorter/filter/selection/pagination/summary) · 22. Tag/Chip(+TagGroup) · 23. Badge · 24. Avatar(+group) · 25. Alert · 26. Progress · 27. Skeleton(+Spin) · 28. Card · 29. Divider/Separator · 30. Text/Heading/Link (Typography).

Из top-30 **уже есть у нас** (10): Button, Checkbox+, Radio+, Switch, Tabs, Chip, Avatar, Badge, Card, Text/Link, Alert, Slider, Segmented (=Toggle), Empty, Pagination. **Критические дыры (16):** Input/TextArea, NumberField, Select, Combobox, DatePicker/TimePicker, **Form+Field**, Dialog, Drawer, Popover, Tooltip, Menu/Dropdown, **Toast**, **Table**, Progress, Skeleton, Divider.

### Второй эшелон (порядок проектирования)
1) «Примитивы состояний»: Icon, Scroll Area, Skeleton-детали, HoverCard/PreviewCard, Context Menu, Toolbar, Toggle Group (расширение Segmented), Meter, SearchField, TokenField, OTP Field, NumberField-r (range), DateRange с масками.
2) «Бизнес-плоскость»: Collapse/Accordion, Breadcrumb, Steps/Wizard, Upload/DropZone, Tree(+virtual/drag), TreeSelect, Cascader, Transfer, Descriptions, Statistic(+Countdown), Timeline, List/GridList, Image(+preview), Calendar, Popconfirm.
3) «Специализированное»: Carousel, Rate, Mentions, ColorPicker(+примитивы Swatch/Wheel/Area), Splitter, Masonry, Affiliate: Affix, FloatButton, Result, Empty-иллюстрации, Watermark, QRCode, Tour, Virtualizer/DnD, SharedElementTransition, TablePro (перетаскивание колонок/группировка — см. ProTable).
4) Инфраструктура темы (по модели antd): seed → map → alias → component token, палитра статусов (primary/success/warning/error/info/neutral), шкала размеров/радиусов/отступов (сетка 4px), motion-токены, z-index-иерархия (base/popup/modal/toast), тёмная тема algorithm-подобным пересчётом, compact-режим.

### Ключевые решения для плана ui-kit
1. **Select и Combobox — раздельные сущности** (так делают Base UI и React Aria; antd-модель «один Select со всем» — источник сложности; начать с Select, Combobox добавить позже).
2. **Field-контракт — до Form**: label/description/error/status должны жить на уровне поля и использоваться Form'ом (как Base UI Field), иначе «форма» привяжет контролы к себе навсегда.
3. **Toast ≠ Alert**: Alert — инлайн в потоке, Toast — очередь поверх (в antd они разные API: Alert vs Message/Notification).
4. **Table = проект внутри проекта**: 37 component tokens + ~12 внутренних зависимостей; закладывать column-config (sorter/filter/selection/pagination) сразу, но реализацию срезать до «rows/columns/render + selection + sort» на первом шаге.
5. Добавить в словарь то, что headless-стандарт считает обязательным, а antd не имеет: **Toolbar, Meter, Scroll Area, PreviewCard, Context Menu, segmented Date/Time field, Virtualizer**.
