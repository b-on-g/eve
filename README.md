# Дизайн система и ui-kit

## Предисловие:
Мы ценим и принимаем буклетный и математический дизайн $mol, его цветовую архитектуру. Мы не отказываемся от классических паттернов, практик и идей построения сайтов. Наша задача продолжать развивать всё в совокупности, не противостоять, а объединять.

## Цели:
1) Сделать набор компонентов с привычной всем, как дизайнерам, так и разработчикам, семантикой.
2) Сделать простой редактор тем, который будет использоваться для любого из приложений $mol.

## Быстрый старт

Проект собирается инфраструктурой [MAM](https://github.com/hyoo-ru/mam) (сборщик + dev-сервер):

```sh
git clone https://github.com/hyoo-ru/mam.git mam && cd mam && npm install
git clone https://github.com/b-on-g/eve.git eve   # рабочая копия eve в корень mam (симлинк)
npm start                                          # dev-сервер в живом терминале
```

* витрина: <http://localhost:9080/eve/app/-/index.html> (переключатели темы/идентики в тулбаре)
* тесты: `node eve/app/-/node.test.js` (CI-гейт: `All tests passed`)
* подробности, ежедневные команды и «своенравность» mam — [AGENTS/окружение](AGENTS/окружение); контракт дизайн-системы — [identity/readme.md](identity/readme.md)

## Материалы для референса
Материалы, на которые стоит ориентироваться, даже несмотря на то, что они друг другу могут противоречить.  


Ссылки на сайты, аггрегирующие дизайн системы:  
* [designsystems](https://designsystems.surf/)  
* [КОД](https://www.designsystemsclub.ru/)  

Работа с цветами:
* [OKLCH Color Picker & Converter](https://oklch.com/)
* [Сайт для создания цветовых растяжек на HSB](https://colorbox.io/)
* [Сайт для цветовых растяжек](https://palettte.app/)
* [Доклад yandex про цвета](https://youtu.be/JKPMaI7QfRk?si=foVVaBfKNK3KX_KH)  
  Здесь сходу объясняется про hsl
* [Статья: методы создания гибких цветовых палитр для вашей дизайн системы](https://deadsign.ru/design/designing_systematic_colors/)

Темеры:
* https://gravity-ui.com/themer  // простой
* https://v3.daisyui.com/docs/themes/  // оч удобно выглядят пресеты
* https://daisyui.com/theme-generator/ // надо привыкнуть
* https://ant.design/theme-editor


Ресурсы
* [Web Accessibility Initiative](https://www.w3.org/WAI/ARIA/apg/patterns/)  
* [React Spectrum - Adobe](https://react-spectrum.adobe.com/react-aria/index.html)  
* [MUI](https://mui.com/material-ui/)  | [Material design](https://m3.material.io/)
* [Ant Design](https://ant.design/)  
* [Aria Kit](https://ariakit.org/)  
* [Polaris - Shopify](https://polaris.shopify.com/) | [Storybook](https://storybook.polaris.shopify.dev/?path=/story/all-components-textfield--default)  
* [Carbon - IBM](https://carbondesignsystem.com/) | [Storybook](https://react.carbondesignsystem.com/?path=/story/getting-started-welcome--welcome) 
* [Base UI](https://base-ui.com/)  
* [Shadcn](https://ui.shadcn.com/)
* [Geist](https://vercel.com/geist/introduction)  
* [Lightning](https://www.lightningdesignsystem.com/)  
* [Atlassian Design System](https://atlassian.design/)  

РУ:  
* [Gravity UI - Yandex](https://gravity-ui.com/) | [Storybook](https://preview.gravity-ui.com/uikit/) 
* [VKUI](https://github.com/VKCOM/VKUI) | [Storybook](https://vkcom.github.io/VKUI/playground/?path=/docs/service-approot--docs&globals=colorScheme:dark;storybookTheme:dark)  
* [Core components - Alfa bank](https://github.com/core-ds/core-components) | [Storybook](https://alfa-laboratory.github.io/core-components/master/?path=/story/гайдлайны-начало-работы--page)  
* [Taiga UI - Tinkoff](https://taiga-ui.dev/getting-started) 
* [Consta](https://consta.design/)

Vue:  
* [Vuetify](https://vuetifyjs.com/en/)  
* [Prime vue](https://primevue.org/)


Просто найс ресурсы и вандерфул designs:  
* https://www.awwwards.com/  
* https://tympanus.net/codrops/  
* https://reactbits.dev/get-started/index  
