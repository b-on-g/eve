* **Общий план набора компонентов (слои, фазы, ядра, view.tree-идиомы) — [PLAN.md](PLAN.md); разборы источников — [decisions/research/](decisions/research/).**
* сделать какой-то delimiter для более удобной навигации. eve/app/page/components/components.view.tree . То есть я хочу группировать разделяя неакцентным маленьким шрифтом(маленьким заголовком) Input: Logical, Input: field, для визуального удобства.
* Inputs: Logical: доделать там же Табы и Segmeted
* Inputs: Field: Select(Multiselect), InputText, InputNumber, InputDate ...
* Выделить группу навигации, типа mol_book и что-то подобоное...
* Патч или локальный компонент для каталога, чтобы можно было заголовки делать и визуально группировать
* Добавить blur (плагином или чем-то ещё) для поверхностей...
* Вынести в плагины eve_flex и перевести radio_group, segmented и tabs на $eve_selection_single
* Идентика бренда (`identity/`) — готово, спека: [identity/readme.md](identity/readme.md). Дальше: **runtime-решение идентики → «пребилд» в запечённый (builded) бренд-бандл** (генеральное направление — [PLAN.md](PLAN.md) §3); демо-страница компонентных биндингов (агрегирующая проба segmented у брендов); новые паки (VK, Молл); `radius_ratio` паков сверять с брендгайдом.
* Паритет набора компонентов с **Ant Design** (`references/ant-design`): чеклист в [TODO_COMPONENTS.md](TODO_COMPONENTS.md); `@mo/ui` и design-hypothesis — доп. референсы.
* Темизация: упростить к модели как у `$mol_theme` — короткие пресеты уровня `wb-classic-dark`, `wb-classic-light`, … без обязательного повторения MO-специфичных провайдеров саббренда (см. [ADR 0001](../../../decisions/0001-colors/README.md), раздел про лишнюю абстракцию). Ядро — в `palette/`, см. [решение о цветовом движке](decisions/color_engine/readme.md): тема = 4 параметра + `radius_ratio`, пресеты — короткий список объектов; выбор темы и витрина Themer готовы (см. [PLAN.md](PLAN.md) §3). Осталось: живой редактор тем поверх `$eve_palette_theme_vars()`.
* Хвосты аудита каналов: нормализовать «застывшие» override-ы курсоров (`prop \value` замораживает канал) в `app/page/*`; в `pagination` `flex_wrap` подозрительно идёт не в тот канал — проверить на `wrap`.
