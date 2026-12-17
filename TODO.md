* **Общий план набора компонентов (слои, фазы, ядра, view.tree-идиомы) — [PLAN.md](PLAN.md); разборы источников — [decisions/research/](decisions/research/).**
* сделать какой-то delimiter для более удобной навигации. eve/app/page/components/components.view.tree . То есть я хочу группировать разделяя неакцентным маленьким шрифтом(маленьким заголовком) Input: Logical, Input: field, для визуального удобства.
* Inputs: Logical: доделать там же Табы и Segmeted
* Inputs: Field: Select(Multiselect), InputText, InputNumber, InputDate ...
* Выделить группу навигации, типа mol_book и что-то подобоное...
* Патч или локальный компонент для каталога, чтобы можно было заголовки делать и визуально группировать
* Добавить blur (плагином или чем-то ещё) для поверхностей...
* Вынести в плагины eve_flex и перевести radio_group, segmented и tabs на $eve_selection_single
* Паритет набора компонентов с **Ant Design** (`references/ant-design`): чеклист в [TODO_COMPONENTS.md](TODO_COMPONENTS.md); `@mo/ui` и design-hypothesis — доп. референсы.
* Темизация: упростить к модели как у `$mol_theme` — короткие пресеты уровня `wb-classic-dark`, `wb-classic-light`, … без обязательного повторения MO-специфичных провайдеров саббренда (см. [ADR 0001](../../../decisions/0001-colors/README.md), раздел про лишнюю абстракцию). Ядро перенесено в `palette/` — см. [решение о цветовом движке](decisions/color_engine/readme.md): тема теперь это объект из четырёх параметров, пресеты — короткий список объектов. Готово: 10 пресетов (Geist, Gruvbox, WB, VK, `$mol` × dark/light), выбор темы выпадающим списком в шапке (`$eve_theme_select`, состояние в адресе/локально), витрина пресетов — страница Themer. Осталось: живой редактор тем поверх `$eve_palette_theme_vars()`.
