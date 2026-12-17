#!/usr/bin/env node
"use strict";
function require( path ){ return $node[ path ] };

var $node = $node || {}
void function( module ) { var exports = module.exports = this; function require( id ) { return $node[ id.replace( /^.\// , "../" ) ] }; 
;
"use strict";
Error.stackTraceLimit = 50;
var $;
(function ($) {
})($ || ($ = {}));
module.exports = $;

;

$node[ "../mam.ts" ] = $node[ "../mam.ts" ] = module.exports }.call( {} , {} )
;
"use strict"

var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
	var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
	if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
	else for (var i = decorators.length - 1; i >= 0; i--) if ((d = decorators[i])) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
	return c > 3 && r && Object.defineProperty(target, key, r), r;
};

var $ = ( typeof module === 'object' ) ? ( module['export'+'s'] = globalThis ) : globalThis
$.$$ = $

;
"use strict";
var $;
(function ($) {
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_dom_context = self;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_dom = $mol_dom_context;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_style_attach(id, text) {
        const doc = $mol_dom_context.document;
        if (!doc)
            return null;
        const elid = `$mol_style_attach:${id}`;
        let el = doc.getElementById(elid);
        if (!el) {
            el = doc.createElement('style');
            el.id = elid;
            doc.head.appendChild(el);
        }
        if (el.innerHTML != text)
            el.innerHTML = text;
        return el;
    }
    $.$mol_style_attach = $mol_style_attach;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_promise extends Promise {
        done;
        fail;
        constructor(executor) {
            let done;
            let fail;
            super((d, f) => {
                done = d;
                fail = f;
                executor?.(d, f);
            });
            this.done = done;
            this.fail = fail;
        }
    }
    $.$mol_promise = $mol_promise;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_promise_blocker extends $mol_promise {
        static [Symbol.toStringTag] = '$mol_promise_blocker';
    }
    $.$mol_promise_blocker = $mol_promise_blocker;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_decor {
        value;
        constructor(value) {
            this.value = value;
        }
        prefix() { return ''; }
        valueOf() { return this.value; }
        postfix() { return ''; }
        toString() {
            return `${this.prefix()}${this.valueOf()}${this.postfix()}`;
        }
    }
    $.$mol_decor = $mol_decor;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * CSS Units
     * @see https://mol.hyoo.ru/#!section=docs/=xwq9q5_f966fg
     */
    class $mol_style_unit extends $mol_decor {
        literal;
        constructor(value, literal) {
            super(value);
            this.literal = literal;
        }
        postfix() {
            return this.literal;
        }
        static per(value) { return `${value}%`; }
        static px(value) { return `${value}px`; }
        static mm(value) { return `${value}mm`; }
        static cm(value) { return `${value}cm`; }
        static Q(value) { return `${value}Q`; }
        static in(value) { return `${value}in`; }
        static pc(value) { return `${value}pc`; }
        static pt(value) { return `${value}pt`; }
        static cap(value) { return `${value}cap`; }
        static ch(value) { return `${value}ch`; }
        static em(value) { return `${value}em`; }
        static rem(value) { return `${value}rem`; }
        static ex(value) { return `${value}ex`; }
        static ic(value) { return `${value}ic`; }
        static lh(value) { return `${value}lh`; }
        static rlh(value) { return `${value}rlh`; }
        static vh(value) { return `${value}vh`; }
        static vw(value) { return `${value}vw`; }
        static vi(value) { return `${value}vi`; }
        static vb(value) { return `${value}vb`; }
        static vmin(value) { return `${value}vmin`; }
        static vmax(value) { return `${value}vmax`; }
        static deg(value) { return `${value}deg`; }
        static rad(value) { return `${value}rad`; }
        static grad(value) { return `${value}grad`; }
        static turn(value) { return `${value}turn`; }
        static s(value) { return `${value}s`; }
        static ms(value) { return `${value}ms`; }
    }
    $.$mol_style_unit = $mol_style_unit;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const { per } = $mol_style_unit;
    /**
     * CSS Functions
     * @see https://mol.hyoo.ru/#!section=docs/=xwq9q5_f966fg
     */
    class $mol_style_func extends $mol_decor {
        name;
        constructor(name, value) {
            super(value);
            this.name = name;
        }
        prefix() { return this.name + '('; }
        postfix() { return ')'; }
        static linear_gradient(value) {
            return new $mol_style_func('linear-gradient', value);
        }
        static radial_gradient(value) {
            return new $mol_style_func('radial-gradient', value);
        }
        static calc(value) {
            return new $mol_style_func('calc', value);
        }
        static vary(name, defaultValue) {
            return new $mol_style_func('var', defaultValue ? [name, defaultValue] : name);
        }
        static url(href) {
            return new $mol_style_func('url', JSON.stringify(href));
        }
        static hsla(hue, saturation, lightness, alpha) {
            return new $mol_style_func('hsla', [hue, per(saturation), per(lightness), alpha]);
        }
        static clamp(min, mid, max) {
            return new $mol_style_func('clamp', [min, mid, max]);
        }
        static rgba(red, green, blue, alpha) {
            return new $mol_style_func('rgba', [red, green, blue, alpha]);
        }
        static scale(zoom) {
            return new $mol_style_func('scale', [zoom]);
        }
        static linear(...breakpoints) {
            return new $mol_style_func("linear", breakpoints.map((e) => Array.isArray(e)
                ? String(e[0]) +
                    " " +
                    (typeof e[1] === "number" ? e[1] + "%" : e[1].toString())
                : String(e)));
        }
        static cubic_bezier(x1, y1, x2, y2) {
            return new $mol_style_func('cubic-bezier', [x1, y1, x2, y2]);
        }
        static steps(value, step_position) {
            return new $mol_style_func('steps', [value, step_position]);
        }
        static blur(value) {
            return new $mol_style_func('blur', value ?? "");
        }
        static brightness(value) {
            return new $mol_style_func('brightness', value ?? "");
        }
        static contrast(value) {
            return new $mol_style_func('contrast', value ?? "");
        }
        static drop_shadow(color, x_offset, y_offset, blur_radius) {
            return new $mol_style_func("drop-shadow", blur_radius
                ? [color, x_offset, y_offset, blur_radius]
                : [color, x_offset, y_offset]);
        }
        static grayscale(value) {
            return new $mol_style_func('grayscale', value ?? "");
        }
        static hue_rotate(value) {
            return new $mol_style_func('hue-rotate', value ?? "");
        }
        static invert(value) {
            return new $mol_style_func('invert', value ?? "");
        }
        static opacity(value) {
            return new $mol_style_func('opacity', value ?? "");
        }
        static sepia(value) {
            return new $mol_style_func('sepia', value ?? "");
        }
        static saturate(value) {
            return new $mol_style_func('saturate', value ?? "");
        }
    }
    $.$mol_style_func = $mol_style_func;
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    /** Create record of CSS variables. */
    function $mol_style_prop(prefix, keys) {
        const record = keys.reduce((rec, key) => {
            rec[key] = $mol_style_func.vary(`--${prefix}_${key}`);
            return rec;
        }, {});
        return record;
    }
    $.$mol_style_prop = $mol_style_prop;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Theme css variables
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_textarea_demo
     */
    $.$mol_theme = $mol_style_prop('mol_theme', [
        'back',
        'hover',
        'card',
        'current',
        'special',
        'text',
        'control',
        'shade',
        'line',
        'focus',
        'field',
        'image',
        'spirit',
        'hue',
        'hue_spread',
    ]);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/theme/theme.css", ":root {\n\t--mol_theme_hue: 240deg;\n\t--mol_theme_hue_spread: 90deg;\n\tcolor-scheme: dark light;\n}\n\nbody, :where([mol_theme]) {\n\tcolor: var(--mol_theme_text);\n\tfill: var(--mol_theme_text);\n\tbackground-color: var(--mol_theme_back);\n}\n\t\n:root, [mol_theme=\"$mol_theme_dark\"], :where([mol_theme=\"$mol_theme_dark\"]) [mol_theme]  {\n\n\t--mol_theme_luma: -1;\n\t--mol_theme_image: invert(1) hue-rotate( 180deg );\n\t--mol_theme_spirit: hsl( 0deg, 0%, 0%, .75 );\n\n\t--mol_theme_back: hsl( var(--mol_theme_hue), 20%, 10% );\n\t--mol_theme_card: hsl( var(--mol_theme_hue), 50%, 20%, .25 );\n\t--mol_theme_field: hsl( var(--mol_theme_hue), 50%, 8%, .25 );\n\t--mol_theme_hover: hsl( var(--mol_theme_hue), 0%, 50%, .1 );\n\t\n\t--mol_theme_text: hsl( var(--mol_theme_hue), 0%, 80% );\n\t--mol_theme_shade: hsl( var(--mol_theme_hue), 0%, 60%, 1 );\n\t--mol_theme_line: hsl( var(--mol_theme_hue), 0%, 50%, .25 );\n\t--mol_theme_focus: hsl( calc( var(--mol_theme_hue) + 180deg ), 100%, 65% );\n\t\n\t--mol_theme_control: hsl( var(--mol_theme_hue), 60%, 65% );\n\t--mol_theme_current: hsl( calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ), 60%, 65% );\n\t--mol_theme_special: hsl( calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ), 60%, 65% );\n\n} @supports( color: oklch( 0% 0 0deg ) ) {\n:root, [mol_theme=\"$mol_theme_dark\"], :where([mol_theme=\"$mol_theme_dark\"]) [mol_theme]  {\n\t\n\t--mol_theme_back: oklch( 20% .03 var(--mol_theme_hue) );\n\t--mol_theme_card: oklch( 30% .05 var(--mol_theme_hue) / .25 );\n\t--mol_theme_field: oklch( 15% 0 var(--mol_theme_hue) / .25 );\n\t--mol_theme_hover: oklch( 70% 0 var(--mol_theme_hue) / .1 );\n\t\n\t--mol_theme_text: oklch( 80% 0 var(--mol_theme_hue) );\n\t--mol_theme_shade: oklch( 60% 0 var(--mol_theme_hue) );\n\t--mol_theme_line: oklch( 60% 0 var(--mol_theme_hue) / .25 );\n\t--mol_theme_focus: oklch( 80% .2 calc( var(--mol_theme_hue) + 180deg ) );\n\t\n\t--mol_theme_control: oklch( 70% .1 var(--mol_theme_hue) );\n\t--mol_theme_current: oklch( 70% .2 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) );\n\t--mol_theme_special: oklch( 70% .2 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) );\n\n} }\n\n[mol_theme=\"$mol_theme_light\"], :where([mol_theme=\"$mol_theme_light\"]) [mol_theme] {\n\t\n\t--mol_theme_luma: 1;\n\t--mol_theme_image: none;\n\t--mol_theme_spirit: hsl( 0deg, 0%, 100%, .75 );\n\t\n\t--mol_theme_back: hsl( var(--mol_theme_hue), 20%, 92% );\n\t--mol_theme_card: hsl( var(--mol_theme_hue), 50%, 100%, .5 );\n\t--mol_theme_field: hsl( var(--mol_theme_hue), 50%, 100%, .75 );\n\t--mol_theme_hover: hsl( var(--mol_theme_hue), 0%, 50%, .1 );\n\t\n\t--mol_theme_text: hsl( var(--mol_theme_hue), 0%, 0% );\n\t--mol_theme_shade: hsl( var(--mol_theme_hue), 0%, 40%, 1 );\n\t--mol_theme_line: hsl( var(--mol_theme_hue), 0%, 50%, .25 );\n\t--mol_theme_focus: hsl( calc( var(--mol_theme_hue) + 180deg ), 100%, 40% );\n\t\n\t--mol_theme_control: hsl( var(--mol_theme_hue), 80%, 30% );\n\t--mol_theme_current: hsl( calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ), 80%, 30% );\n\t--mol_theme_special: hsl( calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ), 80%, 30% );\n\n} @supports( color: oklch( 0% 0 0deg ) ) {\n[mol_theme=\"$mol_theme_light\"], :where([mol_theme=\"$mol_theme_light\"]) [mol_theme] {\n\t--mol_theme_back: oklch( 92% .01 var(--mol_theme_hue) );\n\t--mol_theme_card: oklch( 99% .01 var(--mol_theme_hue) / .5 );\n\t--mol_theme_field: oklch( 100% 0 var(--mol_theme_hue) / .5 );\n\t--mol_theme_hover: oklch( 50% 0 var(--mol_theme_hue) / .1 );\n\t\n\t--mol_theme_text: oklch( 20% 0 var(--mol_theme_hue) );\n\t--mol_theme_shade: oklch( 60% 0 var(--mol_theme_hue) );\n\t--mol_theme_line: oklch( 50% 0 var(--mol_theme_hue) / .25 );\n\t--mol_theme_focus: oklch( 60% .2 calc( var(--mol_theme_hue) + 180deg ) );\n\t\n\t--mol_theme_control: oklch( 40% .15 var(--mol_theme_hue) );\n\t--mol_theme_current: oklch( 50% .2 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) );\n\t--mol_theme_special: oklch( 50% .2 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) );\n\n} }\n\n:where( :root, [mol_theme=\"$mol_theme_dark\"] ) [mol_theme=\"$mol_theme_base\"] {\n\t--mol_theme_back: oklch( 25% .075 var(--mol_theme_hue) );\n\t--mol_theme_card: oklch( 35% .1 var(--mol_theme_hue) / .25 );\n}\n:where( [mol_theme=\"$mol_theme_light\"] ) [mol_theme=\"$mol_theme_base\"] {\n\t--mol_theme_back: oklch( 85% .075 var(--mol_theme_hue) );\n\t--mol_theme_card: oklch( 98% .03 var(--mol_theme_hue) / .25 );\n}\n\n:where( :root, [mol_theme=\"$mol_theme_dark\"] ) [mol_theme=\"$mol_theme_current\"] {\n\t--mol_theme_back: oklch( 25% .05 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) );\n\t--mol_theme_card: oklch( 35% .1 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) / .25 );\n}\n:where( [mol_theme=\"$mol_theme_light\"] ) [mol_theme=\"$mol_theme_current\"] {\n\t--mol_theme_back: oklch( 85% .05 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) );\n\t--mol_theme_card: oklch( 98% .03 calc( var(--mol_theme_hue) - var(--mol_theme_hue_spread) ) / .25 );\n}\n\n:where( :root, [mol_theme=\"$mol_theme_dark\"] ) [mol_theme=\"$mol_theme_special\"] {\n\t--mol_theme_back: oklch( 25% .05 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) );\n\t--mol_theme_card: oklch( 35% .1 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) / .25 );\n}\n:where( [mol_theme=\"$mol_theme_light\"] ) [mol_theme=\"$mol_theme_special\"] {\n\t--mol_theme_back: oklch( 85% .05 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) );\n\t--mol_theme_card: oklch( 98% .03 calc( var(--mol_theme_hue) + var(--mol_theme_hue_spread) ) / .25 );\n}\n\n:where( :root, [mol_theme=\"$mol_theme_dark\"] ) [mol_theme=\"$mol_theme_accent\"] {\n\t--mol_theme_back: oklch( 35% .1 calc( var(--mol_theme_hue) + 180deg ) );\n\t--mol_theme_card: oklch( 45% .15 calc( var(--mol_theme_hue) + 180deg ) / .25 );\n}\n:where( [mol_theme=\"$mol_theme_light\"] ) [mol_theme=\"$mol_theme_accent\"] {\n\t--mol_theme_back: oklch( 83% .1 calc( var(--mol_theme_hue) + 180deg ) );\n\t--mol_theme_card: oklch( 98% .03 calc( var(--mol_theme_hue) + 180deg ) / .25 );\n}\n\n");
})($ || ($ = {}));

;
"use strict";
// namespace $ {
// 	$mol_style_attach( '$mol_theme_lights', `:root { --mol_theme_back: oklch( ${ $$.$mol_lights() ? 92 : 20 }% .01 var(--mol_theme_hue) ) }` )
// }

;
"use strict";
var $;
(function ($) {
    /**
     * Gap in CSS
     * @see https://page.hyoo.ru/#!=msdb74_bm7nsq
     */
    $.$mol_gap = $mol_style_prop('mol_gap', [
        'page',
        'block',
        'text',
        'emoji',
        'round',
        'space',
        'blur',
    ]);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/gap/gap.css", ":root {\n\t--mol_gap_page: 3rem;\n\t--mol_gap_block: .75rem;\n\t--mol_gap_text: .5rem .75rem;\n\t--mol_gap_emoji: .5rem;\n\t--mol_gap_round: .25rem;\n\t--mol_gap_space: .25rem;\n\t--mol_gap_blur: .5rem;\n}\n");
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_fail(error) {
        throw error;
    }
    $.$mol_fail = $mol_fail;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const named = new WeakSet();
    function $mol_func_name(func) {
        let name = func.name;
        if (name?.length > 1)
            return name;
        if (named.has(func))
            return name;
        for (let key in this) {
            try {
                if (this[key] !== func)
                    continue;
                name = key;
                Object.defineProperty(func, 'name', { value: name });
                break;
            }
            catch { }
        }
        named.add(func);
        return name;
    }
    $.$mol_func_name = $mol_func_name;
    function $mol_func_name_from(target, source) {
        Object.defineProperty(target, 'name', { value: source.name });
        return target;
    }
    $.$mol_func_name_from = $mol_func_name_from;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_render_children(el, childNodes) {
        const node_set = new Set(childNodes);
        let nextNode = el.firstChild;
        for (let view of childNodes) {
            if (view == null)
                continue;
            if (view instanceof $mol_dom_context.Node) {
                while (true) {
                    if (!nextNode) {
                        el.appendChild(view);
                        break;
                    }
                    if (nextNode == view) {
                        nextNode = nextNode.nextSibling;
                        break;
                    }
                    else {
                        if (node_set.has(nextNode)) {
                            el.insertBefore(view, nextNode);
                            break;
                        }
                        else {
                            const nn = nextNode.nextSibling;
                            el.removeChild(nextNode);
                            nextNode = nn;
                        }
                    }
                }
            }
            else {
                if (nextNode && nextNode.nodeName === '#text') {
                    const str = String(view);
                    if (nextNode.nodeValue !== str)
                        nextNode.nodeValue = str;
                    nextNode = nextNode.nextSibling;
                }
                else {
                    const textNode = $mol_dom_context.document.createTextNode(String(view));
                    el.insertBefore(textNode, nextNode);
                }
            }
        }
        while (nextNode) {
            const currNode = nextNode;
            nextNode = currNode.nextSibling;
            el.removeChild(currNode);
        }
    }
    $.$mol_dom_render_children = $mol_dom_render_children;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $.$mol_jsx_prefix = '';
    $.$mol_jsx_crumbs = '';
    $.$mol_jsx_booked = null;
    $.$mol_jsx_document = {
        getElementById: () => null,
        createElementNS: (space, name) => $mol_dom_context.document.createElementNS(space, name),
        createDocumentFragment: () => $mol_dom_context.document.createDocumentFragment(),
    };
    $.$mol_jsx_frag = '';
    /**
     * JSX adapter that makes DOM tree.
     * Generates global unique ids for every DOM-element by components tree with ids.
     * Ensures all local ids are unique.
     * Can reuse an existing nodes by GUIDs when used inside [`mol_jsx_attach`](https://github.com/hyoo-ru/mam_mol/tree/master/jsx/attach).
     */
    function $mol_jsx(Elem, props, ...childNodes) {
        const id = props && props.id || '';
        const guid = id ? $.$mol_jsx_prefix ? $.$mol_jsx_prefix + '/' + id : id : $.$mol_jsx_prefix;
        const crumbs_self = id ? $.$mol_jsx_crumbs.replace(/(\S+)/g, `$1_${id.replace(/\/.*/i, '')}`) : $.$mol_jsx_crumbs;
        if (Elem && $.$mol_jsx_booked) {
            if ($.$mol_jsx_booked.has(id)) {
                $mol_fail(new Error(`JSX already has tag with id ${JSON.stringify(guid)}`));
            }
            else {
                $.$mol_jsx_booked.add(id);
            }
        }
        let node = guid ? $.$mol_jsx_document.getElementById(guid) : null;
        if ($.$mol_jsx_prefix) {
            const prefix_ext = $.$mol_jsx_prefix;
            const booked_ext = $.$mol_jsx_booked;
            const crumbs_ext = $.$mol_jsx_crumbs;
            for (const field in props) {
                const func = props[field];
                if (typeof func !== 'function')
                    continue;
                const wrapper = function (...args) {
                    const prefix = $.$mol_jsx_prefix;
                    const booked = $.$mol_jsx_booked;
                    const crumbs = $.$mol_jsx_crumbs;
                    try {
                        $.$mol_jsx_prefix = prefix_ext;
                        $.$mol_jsx_booked = booked_ext;
                        $.$mol_jsx_crumbs = crumbs_ext;
                        return func.call(this, ...args);
                    }
                    finally {
                        $.$mol_jsx_prefix = prefix;
                        $.$mol_jsx_booked = booked;
                        $.$mol_jsx_crumbs = crumbs;
                    }
                };
                $mol_func_name_from(wrapper, func);
                props[field] = wrapper;
            }
        }
        if (typeof Elem !== 'string') {
            if ('prototype' in Elem) {
                const view = node && node[String(Elem)] || new Elem;
                Object.assign(view, props);
                view[Symbol.toStringTag] = guid;
                view.childNodes = childNodes;
                if (!view.ownerDocument)
                    view.ownerDocument = $.$mol_jsx_document;
                view.className = (crumbs_self ? crumbs_self + ' ' : '') + (Elem['name'] || Elem);
                node = view.valueOf();
                node[String(Elem)] = view;
                return node;
            }
            else {
                const prefix = $.$mol_jsx_prefix;
                const booked = $.$mol_jsx_booked;
                const crumbs = $.$mol_jsx_crumbs;
                try {
                    $.$mol_jsx_prefix = guid;
                    $.$mol_jsx_booked = new Set;
                    $.$mol_jsx_crumbs = (crumbs_self ? crumbs_self + ' ' : '') + (Elem['name'] || Elem);
                    return Elem(props, ...childNodes);
                }
                finally {
                    $.$mol_jsx_prefix = prefix;
                    $.$mol_jsx_booked = booked;
                    $.$mol_jsx_crumbs = crumbs;
                }
            }
        }
        if (!node) {
            node = Elem
                ? $.$mol_jsx_document.createElementNS(props?.xmlns ?? 'http://www.w3.org/1999/xhtml', Elem)
                : $.$mol_jsx_document.createDocumentFragment();
        }
        $mol_dom_render_children(node, [].concat(...childNodes));
        if (!Elem)
            return node;
        if (guid)
            node.id = guid;
        for (const key in props) {
            if (key === 'id')
                continue;
            if (typeof props[key] === 'string') {
                if (typeof node[key] === 'string')
                    node[key] = props[key];
                node.setAttribute(key, props[key]);
            }
            else if (props[key] &&
                typeof props[key] === 'object' &&
                Reflect.getPrototypeOf(props[key]) === Reflect.getPrototypeOf({})) {
                if (typeof node[key] === 'object') {
                    Object.assign(node[key], props[key]);
                    continue;
                }
            }
            else {
                node[key] = props[key];
            }
        }
        if ($.$mol_jsx_crumbs)
            node.className = (props?.['class'] ? props['class'] + ' ' : '') + crumbs_self;
        return node;
    }
    $.$mol_jsx = $mol_jsx;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_ambient_ref = Symbol('$mol_ambient_ref');
    function $mol_ambient(overrides) {
        return Object.setPrototypeOf(overrides, this || $);
    }
    $.$mol_ambient = $mol_ambient;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const instances = new WeakSet();
    /**
     * Proxy that delegates all to lazy returned target.
     *
     * 	$mol_delegate( Array.prototype , ()=> fetch_array() )
     */
    function $mol_delegate(proto, target) {
        const proxy = new Proxy(proto, {
            get: (_, field) => {
                const obj = target();
                let val = Reflect.get(obj, field);
                if (typeof val === 'function') {
                    val = val.bind(obj);
                }
                return val;
            },
            has: (_, field) => Reflect.has(target(), field),
            set: (_, field, value) => Reflect.set(target(), field, value),
            getOwnPropertyDescriptor: (_, field) => Reflect.getOwnPropertyDescriptor(target(), field),
            ownKeys: () => Reflect.ownKeys(target()),
            getPrototypeOf: () => Reflect.getPrototypeOf(target()),
            setPrototypeOf: (_, donor) => Reflect.setPrototypeOf(target(), donor),
            isExtensible: () => Reflect.isExtensible(target()),
            preventExtensions: () => Reflect.preventExtensions(target()),
            apply: (_, self, args) => Reflect.apply(target(), self, args),
            construct: (_, args, retarget) => Reflect.construct(target(), args, retarget),
            defineProperty: (_, field, descr) => Reflect.defineProperty(target(), field, descr),
            deleteProperty: (_, field) => Reflect.deleteProperty(target(), field),
        });
        instances.add(proxy);
        return proxy;
    }
    $.$mol_delegate = $mol_delegate;
    Reflect.defineProperty($mol_delegate, Symbol.hasInstance, {
        value: (obj) => instances.has(obj),
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_owning_map = new WeakMap();
    function $mol_owning_allow(having) {
        try {
            if (!having)
                return false;
            if (typeof having !== 'object' && typeof having !== 'function')
                return false;
            if (having instanceof $mol_delegate)
                return false;
            if (typeof having['destructor'] !== 'function')
                return false;
            return true;
        }
        catch {
            return false;
        }
    }
    $.$mol_owning_allow = $mol_owning_allow;
    function $mol_owning_get(having, Owner) {
        if (!$mol_owning_allow(having))
            return null;
        while (true) {
            const owner = $.$mol_owning_map.get(having);
            if (!owner)
                return owner;
            if (!Owner)
                return owner;
            if (owner instanceof Owner)
                return owner;
            having = owner;
        }
    }
    $.$mol_owning_get = $mol_owning_get;
    function $mol_owning_check(owner, having) {
        if (!$mol_owning_allow(having))
            return false;
        if ($.$mol_owning_map.get(having) !== owner)
            return false;
        return true;
    }
    $.$mol_owning_check = $mol_owning_check;
    function $mol_owning_catch(owner, having) {
        if (!$mol_owning_allow(having))
            return false;
        if ($.$mol_owning_map.get(having))
            return false;
        $.$mol_owning_map.set(having, owner);
        return true;
    }
    $.$mol_owning_catch = $mol_owning_catch;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_fail_hidden(error) {
        throw error; /// Use 'Never Pause Here' breakpoint in DevTools or simply blackbox this script
    }
    $.$mol_fail_hidden = $mol_fail_hidden;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $.$mol_key_handle = Symbol.for('$mol_key_handle');
    $.$mol_key_store = new WeakMap();
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    if (!Symbol.dispose)
        Symbol.dispose = Symbol('Symbol.dispose');
    class $mol_object2 {
        static $ = $;
        [Symbol.toStringTag];
        [$mol_ambient_ref] = null;
        get $() {
            if (this[$mol_ambient_ref])
                return this[$mol_ambient_ref];
            const owner = $mol_owning_get(this);
            return this[$mol_ambient_ref] = owner?.$ || this.constructor.$ || $mol_object2.$;
        }
        set $(next) {
            if (this[$mol_ambient_ref])
                $mol_fail_hidden(new Error('Context already defined'));
            this[$mol_ambient_ref] = next;
        }
        static create(init) {
            const obj = new this;
            if (init)
                init(obj);
            return obj;
        }
        static [Symbol.toPrimitive]() {
            return this.toString();
        }
        static toString() {
            return this[Symbol.toStringTag] || this.$.$mol_func_name(this);
        }
        static toJSON() {
            return this.toString();
        }
        static [$mol_key_handle]() {
            return this.toString();
        }
        destructor() { }
        static destructor() { }
        [Symbol.dispose]() {
            this.destructor();
        }
        //[ Symbol.toPrimitive ]( hint: string ) {
        //	return hint === 'number' ? this.valueOf() : this.toString()
        //}
        toString() {
            return this[Symbol.toStringTag] || this.constructor.name + '<>';
        }
    }
    $.$mol_object2 = $mol_object2;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    let $$;
    (function ($$) {
        let $;
    })($$ = $_1.$$ || ($_1.$$ = {}));
    $_1.$mol_object_field = Symbol('$mol_object_field');
    class $mol_object extends $mol_object2 {
        static make(config) {
            return super.create(obj => {
                for (let key in config)
                    obj[key] = config[key];
            });
        }
    }
    $_1.$mol_object = $mol_object;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Generates unique identifier. */
    function $mol_guid(length = 8, exists = () => false) {
        for (;;) {
            let id = Math.random().toString(36).substring(2, length + 2).toUpperCase();
            if (exists(id))
                continue;
            return id;
        }
    }
    $.$mol_guid = $mol_guid;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Special status statuses. */
    let $mol_wire_cursor;
    (function ($mol_wire_cursor) {
        /** Update required. */
        $mol_wire_cursor[$mol_wire_cursor["stale"] = -1] = "stale";
        /** Some of (transitive) pub update required. */
        $mol_wire_cursor[$mol_wire_cursor["doubt"] = -2] = "doubt";
        /** Actual state but may be dropped. */
        $mol_wire_cursor[$mol_wire_cursor["fresh"] = -3] = "fresh";
        /** State will never be changed. */
        $mol_wire_cursor[$mol_wire_cursor["final"] = -4] = "final";
    })($mol_wire_cursor = $.$mol_wire_cursor || ($.$mol_wire_cursor = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Collects subscribers in compact array. 28B
     */
    class $mol_wire_pub extends Object {
        constructor(id = `$mol_wire_pub:${$mol_guid()}`) {
            super();
            this[Symbol.toStringTag] = id;
        }
        [Symbol.toStringTag];
        data = [];
        // Derived objects should be Arrays.
        static get [Symbol.species]() {
            return Array;
        }
        /**
         * Index of first subscriber.
         */
        sub_from = 0; // 4B
        /**
         * All current subscribers.
         */
        get sub_list() {
            const res = [];
            for (let i = this.sub_from; i < this.data.length; i += 2) {
                res.push(this.data[i]);
            }
            return res;
        }
        /**
         * Has any subscribers or not.
         */
        get sub_empty() {
            return this.sub_from === this.data.length;
        }
        /**
         * Subscribe subscriber to this publisher events and return position of subscriber that required to unsubscribe.
         */
        sub_on(sub, pub_pos) {
            const pos = this.data.length;
            this.data.push(sub, pub_pos);
            return pos;
        }
        /**
         * Unsubscribe subscriber from this publisher events by subscriber position provided by `on(pub)`.
         */
        sub_off(sub_pos) {
            if (!(sub_pos < this.data.length)) {
                $mol_fail(new Error(`Wrong pos ${sub_pos}`));
            }
            const end = this.data.length - 2;
            if (sub_pos !== end) {
                this.peer_move(end, sub_pos);
            }
            this.data.length = end;
            if (end === this.sub_from)
                this.reap();
        }
        /**
         * Called when last sub was unsubscribed.
         **/
        reap() { }
        /**
         * Autowire this publisher with current subscriber.
         **/
        promote() {
            $mol_wire_auto()?.track_next(this);
        }
        /**
         * Enforce actualization. Should not throw errors.
         */
        fresh() { }
        /**
         * Allow to put data to caches in the subtree.
         */
        complete() { }
        get incompleted() {
            return false;
        }
        /**
         * Notify subscribers about self changes.
         */
        emit(quant = $mol_wire_cursor.stale) {
            for (let i = this.sub_from; i < this.data.length; i += 2) {
                ;
                this.data[i].absorb(quant, this.data[i + 1]);
            }
        }
        /**
         * Moves peer from one position to another. Doesn't clear data at old position!
         */
        peer_move(from_pos, to_pos) {
            const peer = this.data[from_pos];
            const self_pos = this.data[from_pos + 1];
            this.data[to_pos] = peer;
            this.data[to_pos + 1] = self_pos;
            peer.peer_repos(self_pos, to_pos);
        }
        /**
         * Updates self position in the peer.
         */
        peer_repos(peer_pos, self_pos) {
            this.data[peer_pos + 1] = self_pos;
        }
    }
    $.$mol_wire_pub = $mol_wire_pub;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $.$mol_wire_auto_sub = null;
    /**
     * When fulfilled, all publishers are promoted to this subscriber on access to its.
     */
    function $mol_wire_auto(next = $.$mol_wire_auto_sub) {
        return $.$mol_wire_auto_sub = next;
    }
    $.$mol_wire_auto = $mol_wire_auto;
    /**
     * Affection queue. Used to prevent accidental stack overflow on emit.
     */
    $.$mol_wire_affected = [];
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    // https://docs.google.com/document/d/1FTascZXT9cxfetuPRT2eXPQKXui4nWFivUnS_335T3U/preview#
    $['devtoolsFormatters'] ||= [];
    function $mol_dev_format_register(config) {
        $['devtoolsFormatters'].push(config);
    }
    $.$mol_dev_format_register = $mol_dev_format_register;
    $.$mol_dev_format_head = Symbol('$mol_dev_format_head');
    $.$mol_dev_format_body = Symbol('$mol_dev_format_body');
    function $mol_dev_format_button(label, click) {
        return $mol_dev_format_auto({
            [$.$mol_dev_format_head]() {
                return $.$mol_dev_format_span({ color: 'cornflowerblue' }, label);
            },
            [$.$mol_dev_format_body]() {
                Promise.resolve().then(click);
                return $.$mol_dev_format_span({});
            }
        });
    }
    $mol_dev_format_register({
        header: (val, config = false) => {
            if (config)
                return null;
            if (!val)
                return null;
            if ($.$mol_dev_format_head in val) {
                try {
                    return val[$.$mol_dev_format_head]();
                }
                catch (error) {
                    return $.$mol_dev_format_accent($mol_dev_format_native(val), '💨', $mol_dev_format_native(error), '');
                }
            }
            if (typeof val === 'function') {
                return $mol_dev_format_native(val);
            }
            if (val instanceof Error) {
                return $.$mol_dev_format_span({}, $mol_dev_format_native(val), ' ', $mol_dev_format_button('throw', () => $mol_fail_hidden(val)));
            }
            if (val instanceof Promise) {
                return $.$mol_dev_format_shade($mol_dev_format_native(val), ' ', val[Symbol.toStringTag] ?? '');
            }
            if (Symbol.toStringTag in val) {
                return $mol_dev_format_native(val);
            }
            return null;
        },
        hasBody: (val, config = false) => {
            if (config)
                return false;
            if (!val)
                return false;
            // if( Error.isError( val ) ) true
            if (val[$.$mol_dev_format_body])
                return true;
            return false;
        },
        body: (val, config = false) => {
            if (config)
                return null;
            if (!val)
                return null;
            if ($.$mol_dev_format_body in val) {
                try {
                    return val[$.$mol_dev_format_body]();
                }
                catch (error) {
                    return $.$mol_dev_format_accent($mol_dev_format_native(val), '💨', $mol_dev_format_native(error), '');
                }
            }
            // if( Error.isError( val ) ) {
            // 	return $mol_dev_format_native( val )
            // }
            return null;
        },
    });
    function $mol_dev_format_native(obj) {
        if (typeof obj === 'undefined')
            return $.$mol_dev_format_shade('undefined');
        // if( ![ 'object', 'function', 'symbol' ].includes( typeof obj )  ) return obj
        return [
            'object',
            {
                object: obj,
                config: true,
            },
        ];
    }
    $.$mol_dev_format_native = $mol_dev_format_native;
    function $mol_dev_format_auto(obj) {
        if (obj == null)
            return $.$mol_dev_format_shade(String(obj));
        return [
            'object',
            {
                object: obj,
                config: false,
            },
        ];
    }
    $.$mol_dev_format_auto = $mol_dev_format_auto;
    function $mol_dev_format_element(element, style, ...content) {
        const styles = [];
        for (let key in style)
            styles.push(`${key} : ${style[key]}`);
        return [
            element,
            {
                style: styles.join(' ; '),
            },
            ...content,
        ];
    }
    $.$mol_dev_format_element = $mol_dev_format_element;
    $.$mol_dev_format_span = $mol_dev_format_element.bind(null, 'span');
    $.$mol_dev_format_div = $mol_dev_format_element.bind(null, 'div');
    $.$mol_dev_format_ol = $mol_dev_format_element.bind(null, 'ol');
    $.$mol_dev_format_li = $mol_dev_format_element.bind(null, 'li');
    $.$mol_dev_format_table = $mol_dev_format_element.bind(null, 'table');
    $.$mol_dev_format_tr = $mol_dev_format_element.bind(null, 'tr');
    $.$mol_dev_format_td = $mol_dev_format_element.bind(null, 'td');
    $.$mol_dev_format_accent = $.$mol_dev_format_span.bind(null, {
        'color': 'magenta',
    });
    $.$mol_dev_format_strong = $.$mol_dev_format_span.bind(null, {
        'font-weight': 'bold',
    });
    $.$mol_dev_format_string = $.$mol_dev_format_span.bind(null, {
        'color': 'green',
    });
    $.$mol_dev_format_shade = $.$mol_dev_format_span.bind(null, {
        'color': 'gray',
    });
    $.$mol_dev_format_indent = $.$mol_dev_format_div.bind(null, {
        'margin-inline-start': '13px'
    });
    class Stack extends Array {
        // [ Symbol.toPrimitive ]() {
        // 	return this.toString()
        // }
        match(...args) {
            return this.toString().match(...args);
        }
        split(...args) {
            return this.toString().split(...args);
        }
        toString() {
            return this.join('\n');
        }
    }
    class Call extends Object {
        type;
        function;
        method;
        eval;
        source;
        offset;
        pos;
        object;
        flags;
        [Symbol.toStringTag];
        constructor(call) {
            super();
            this.type = call.getTypeName() ?? '';
            this.function = call.getFunctionName() ?? '';
            this.method = call.getMethodName() ?? '';
            if (this.method === this.function)
                this.method = '';
            // const func = c.getFunction()
            this.pos = [call.getEnclosingLineNumber() ?? 0, call.getEnclosingColumnNumber() ?? 0];
            this.eval = call.getEvalOrigin() ?? '';
            this.source = call.getScriptNameOrSourceURL() ?? '';
            this.object = call.getThis();
            this.offset = call.getPosition();
            const flags = [];
            if (call.isAsync())
                flags.push('async');
            if (call.isConstructor())
                flags.push('constructor');
            if (call.isEval())
                flags.push('eval');
            if (call.isNative())
                flags.push('native');
            if (call.isPromiseAll())
                flags.push('PromiseAll');
            if (call.isToplevel())
                flags.push('top');
            this.flags = flags;
            const type = this.type ? this.type + '.' : '';
            const func = this.function || '<anon>';
            const method = this.method ? ' [' + this.method + '] ' : '';
            this[Symbol.toStringTag] = `${type}${func}${method}`;
        }
        [Symbol.toPrimitive]() {
            return this.toString();
        }
        toString() {
            const object = this.object || '';
            const label = this[Symbol.toStringTag];
            const source = `${this.source}:${this.pos.join(':')} #${this.offset}`;
            return `\tat ${object}${label} (${source})`;
        }
        [$.$mol_dev_format_head]() {
            return $.$mol_dev_format_div({}, $mol_dev_format_native(this), $.$mol_dev_format_shade(' '), ...this.object ? [
                $mol_dev_format_native(this.object),
            ] : [], ...this.method ? [$.$mol_dev_format_shade(' ', ' [', this.method, ']')] : [], $.$mol_dev_format_shade(' ', this.flags.join(', ')));
        }
    }
    Error.prepareStackTrace ??= (error, stack) => new Stack(...stack.map(call => new Call(call)));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Publisher that can auto collect other publishers. 32B
     *
     * 	P1 P2 P3 P4 S1 S2 S3
     * 	^           ^
     * 	pubs_from   subs_from
     */
    class $mol_wire_pub_sub extends $mol_wire_pub {
        pub_from = 0; // 4B
        cursor = $mol_wire_cursor.stale; // 4B
        get temp() {
            return false;
        }
        get pub_list() {
            const res = [];
            const max = this.cursor >= 0 ? this.cursor : this.sub_from;
            for (let i = this.pub_from; i < max; i += 2) {
                if (this.data[i])
                    res.push(this.data[i]);
            }
            return res;
        }
        track_on() {
            this.cursor = this.pub_from;
            const sub = $mol_wire_auto();
            $mol_wire_auto(this);
            return sub;
        }
        promote() {
            if (this.cursor >= this.pub_from) {
                $mol_fail(new Error('Circular subscription'));
            }
            super.promote();
        }
        track_next(pub) {
            if (this.cursor < 0)
                $mol_fail(new Error('Promo to non begun sub'));
            if (this.cursor < this.sub_from) {
                const next = this.data[this.cursor];
                if (pub === undefined)
                    return next ?? null;
                if (next === pub) {
                    this.cursor += 2;
                    return next;
                }
                if (next) {
                    if (this.sub_from < this.data.length) {
                        this.peer_move(this.sub_from, this.data.length);
                    }
                    this.peer_move(this.cursor, this.sub_from);
                    this.sub_from += 2;
                }
            }
            else {
                if (pub === undefined)
                    return null;
                if (this.sub_from < this.data.length) {
                    this.peer_move(this.sub_from, this.data.length);
                }
                this.sub_from += 2;
            }
            this.data[this.cursor] = pub;
            this.data[this.cursor + 1] = pub.sub_on(this, this.cursor);
            this.cursor += 2;
            return pub;
        }
        track_off(sub) {
            $mol_wire_auto(sub);
            if (this.cursor < 0) {
                $mol_fail(new Error('End of non begun sub'));
            }
            for (let cursor = this.pub_from; cursor < this.cursor; cursor += 2) {
                const pub = this.data[cursor];
                pub.fresh();
            }
            this.cursor = $mol_wire_cursor.fresh;
        }
        pub_off(sub_pos) {
            this.data[sub_pos] = undefined;
            this.data[sub_pos + 1] = undefined;
        }
        destructor() {
            for (let cursor = this.data.length - 2; cursor >= this.sub_from; cursor -= 2) {
                const sub = this.data[cursor];
                const pos = this.data[cursor + 1];
                sub.pub_off(pos);
            }
            this.data.length = this.sub_from;
            this.cursor = this.pub_from;
            this.track_cut();
            this.cursor = $mol_wire_cursor.stale;
        }
        track_cut() {
            if (this.cursor < this.pub_from) {
                $mol_fail(new Error('Cut of non begun sub'));
            }
            let end = this.data.length;
            for (let cursor = this.cursor; cursor < this.sub_from; cursor += 2) {
                const pub = this.data[cursor];
                pub?.sub_off(this.data[cursor + 1]);
                end -= 2;
                if (this.sub_from <= end)
                    this.peer_move(end, cursor);
            }
            this.data.length = end;
            this.sub_from = this.cursor;
        }
        complete() { }
        complete_pubs() {
            const limit = this.cursor < 0 ? this.sub_from : this.cursor;
            for (let cursor = this.pub_from; cursor < limit; cursor += 2) {
                const pub = this.data[cursor];
                if (pub?.incompleted)
                    return;
            }
            for (let cursor = this.pub_from; cursor < limit; cursor += 2) {
                const pub = this.data[cursor];
                pub?.complete();
            }
        }
        absorb(quant = $mol_wire_cursor.stale, pos = -1) {
            if (this.cursor === $mol_wire_cursor.final)
                return;
            if (this.cursor >= quant)
                return;
            this.cursor = quant;
            this.emit($mol_wire_cursor.doubt);
            // if( pos >= 0 && pos < this.sub_from - 2 ) {
            // 	const pub = this.data[ pos ] as $mol_wire_pub
            // 	if( pub instanceof $mol_wire_task ) return
            // 	for(
            // 		let cursor = this.pub_from;
            // 		cursor < this.sub_from;
            // 		cursor += 2
            // 	) {
            // 		const pub = this.data[ cursor ] as $mol_wire_pub
            // 		if( pub instanceof $mol_wire_task ) {
            // 			pub.destructor()
            // 		}
            // 	}
            // }
        }
        [$mol_dev_format_head]() {
            return $mol_dev_format_native(this);
        }
        /**
         * Is subscribed to any publisher or not.
         */
        get pub_empty() {
            return this.sub_from === this.pub_from;
        }
    }
    $.$mol_wire_pub_sub = $mol_wire_pub_sub;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_after_tick extends $mol_object2 {
        task;
        static promise = null;
        cancelled = false;
        constructor(task) {
            super();
            this.task = task;
            if (!$mol_after_tick.promise)
                $mol_after_tick.promise = Promise.resolve().then(() => {
                    $mol_after_tick.promise = null;
                });
            $mol_after_tick.promise.then(() => {
                if (this.cancelled)
                    return;
                task();
            });
        }
        destructor() {
            this.cancelled = true;
        }
    }
    $.$mol_after_tick = $mol_after_tick;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_promise_like(val) {
        try {
            return val && typeof val === 'object' && 'then' in val && typeof val.then === 'function';
        }
        catch {
            return false;
        }
    }
    $.$mol_promise_like = $mol_promise_like;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const wrappers = new WeakMap();
    /**
     * Suspendable task with support both sync/async api.
     *
     * 	A1 A2 A3 A4 P1 P2 P3 P4 S1 S2 S3
     * 	^           ^           ^
     * 	args_from   pubs_from   subs_from
     **/
    class $mol_wire_fiber extends $mol_wire_pub_sub {
        task;
        host;
        static warm = true;
        static planning = new Set();
        static reaping = new Set();
        static plan_task = null;
        static plan() {
            if (this.plan_task)
                return;
            this.plan_task = new $mol_after_tick(() => {
                try {
                    this.sync();
                }
                finally {
                    $mol_wire_fiber.plan_task = null;
                }
            });
        }
        static sync() {
            // Sync whole fiber graph
            while (this.planning.size) {
                for (const fiber of this.planning) {
                    this.planning.delete(fiber);
                    if (fiber.cursor >= 0)
                        continue;
                    if (fiber.cursor === $mol_wire_cursor.final)
                        continue;
                    fiber.fresh();
                }
            }
            // Collect garbage
            while (this.reaping.size) {
                const fibers = this.reaping;
                this.reaping = new Set;
                for (const fiber of fibers) {
                    if (!fiber.sub_empty)
                        continue;
                    fiber.destructor();
                }
            }
        }
        cache = undefined;
        get args() {
            return this.data.slice(0, this.pub_from);
        }
        result() {
            if ($mol_promise_like(this.cache))
                return;
            if (this.cache instanceof Error)
                return;
            return this.cache;
        }
        get incompleted() {
            return $mol_promise_like(this.cache);
        }
        field() {
            return this.task.name + '()';
        }
        constructor(id, task, host, args) {
            super(id);
            this.task = task;
            this.host = host;
            if (args)
                this.data.push(...args);
            this.pub_from = this.sub_from = args?.length ?? 0;
        }
        plan() {
            $mol_wire_fiber.planning.add(this);
            $mol_wire_fiber.plan();
            return this;
        }
        reap() {
            $mol_wire_fiber.reaping.add(this);
            $mol_wire_fiber.plan();
        }
        toString() {
            return this[Symbol.toStringTag];
        }
        toJSON() {
            return this[Symbol.toStringTag];
        }
        [$mol_dev_format_head]() {
            const cursor = {
                [$mol_wire_cursor.stale]: '🔴',
                [$mol_wire_cursor.doubt]: '🟡',
                [$mol_wire_cursor.fresh]: '🟢',
                [$mol_wire_cursor.final]: '🔵',
            }[this.cursor] ?? this.cursor.toString();
            return $mol_dev_format_div({}, $mol_owning_check(this, this.cache)
                ? $mol_dev_format_shade(cursor)
                : $mol_dev_format_shade(this[Symbol.toStringTag], cursor), $mol_dev_format_auto(this.cache));
        }
        [$mol_dev_format_body]() { return null; }
        get $() {
            return (this.host ?? this.task)['$'];
        }
        emit(quant = $mol_wire_cursor.stale) {
            if (this.sub_empty)
                this.plan();
            else
                super.emit(quant);
        }
        fresh() {
            if (this.cursor === $mol_wire_cursor.fresh)
                return;
            if (this.cursor === $mol_wire_cursor.final)
                return;
            check: if (this.cursor === $mol_wire_cursor.doubt) {
                for (let i = this.pub_from; i < this.sub_from; i += 2) {
                    ;
                    this.data[i]?.fresh();
                    if (this.cursor !== $mol_wire_cursor.doubt)
                        break check;
                }
                this.cursor = $mol_wire_cursor.fresh;
                return;
            }
            const bu = this.track_on();
            let result;
            try {
                switch (this.pub_from) {
                    case 0:
                        result = this.task.call(this.host);
                        break;
                    case 1:
                        result = this.task.call(this.host, this.data[0]);
                        break;
                    default:
                        result = this.task.call(this.host, ...this.args);
                        break;
                }
                if ($mol_promise_like(result)) {
                    if (wrappers.has(result)) {
                        result = wrappers.get(result).then(a => a);
                    }
                    else {
                        const put = (res) => {
                            if (this.cache === result)
                                this.put(res);
                            return res;
                        };
                        wrappers.set(result, result = Object.assign(result.then(put, put), { destructor: result.destructor || (() => { }) }));
                        wrappers.set(result, result);
                        const error = new Error(`Promise in ${this}`);
                        Object.defineProperty(result, 'stack', { get: () => error.stack });
                    }
                }
            }
            catch (error) {
                if (error instanceof Error || $mol_promise_like(error)) {
                    result = error;
                }
                else {
                    result = new Error(String(error), { cause: error });
                }
                if ($mol_promise_like(result)) {
                    if (wrappers.has(result)) {
                        result = wrappers.get(result);
                    }
                    else {
                        const put = (v) => {
                            if (this.cache === result)
                                this.absorb();
                            return v;
                        };
                        wrappers.set(result, result = Object.assign(result.then(put, put), { destructor: result.destructor || (() => { }) }));
                        const error = new Error(`Promise in ${this}`);
                        Object.defineProperty(result, 'stack', { get: () => error.stack });
                    }
                }
            }
            if (!$mol_promise_like(result)) {
                this.track_cut();
            }
            this.track_off(bu);
            this.put(result);
            return this;
        }
        refresh() {
            this.cursor = $mol_wire_cursor.stale;
            this.fresh();
        }
        /**
         * Synchronous execution. Throws Promise when waits async task (SuspenseAPI provider).
         * Should be called inside SuspenseAPI consumer (ie fiber).
         */
        sync() {
            if (!$mol_wire_fiber.warm) {
                return this.result();
            }
            this.promote();
            this.fresh();
            if (this.cache instanceof Error) {
                return $mol_fail_hidden(this.cache);
            }
            if ($mol_promise_like(this.cache)) {
                return $mol_fail_hidden(this.cache);
            }
            return this.cache;
        }
        /**
         * Asynchronous execution.
         * It's SuspenseAPI consumer. So SuspenseAPI providers can be called inside.
         */
        async async_raw() {
            while (true) {
                this.fresh();
                if (this.cache instanceof Error) {
                    $mol_fail_hidden(this.cache);
                }
                if (!$mol_promise_like(this.cache))
                    return this.cache;
                await Promise.race([this.cache, this.step()]);
                if (!$mol_promise_like(this.cache))
                    return this.cache;
                if (this.cursor === $mol_wire_cursor.final) {
                    // never ends on destructed fiber
                    await new Promise(() => { });
                }
            }
        }
        async() {
            const promise = this.async_raw();
            if (!promise.destructor)
                promise.destructor = () => this.destructor();
            return promise;
        }
        step() {
            return new Promise(done => {
                const sub = new $mol_wire_pub_sub;
                const prev = sub.track_on();
                sub.track_next(this);
                sub.track_off(prev);
                sub.absorb = () => {
                    done(null);
                    setTimeout(() => sub.destructor());
                };
            });
        }
        destructor() {
            super.destructor();
            $mol_wire_fiber.planning.delete(this);
            if (!$mol_owning_check(this, this.cache))
                return;
            try {
                this.cache.destructor();
            }
            catch (result) {
                if ($mol_promise_like(result)) {
                    const error = new Error(`Promise in ${this}.destructor()`);
                    Object.defineProperty(result, 'stack', { get: () => error.stack });
                }
                $mol_fail_hidden(result);
            }
        }
    }
    $.$mol_wire_fiber = $mol_wire_fiber;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const TypedArray = Object.getPrototypeOf(Uint8Array);
    /** Returns string key for any value. */
    function $mol_key(value) {
        primitives: {
            if (typeof value === 'bigint')
                return value.toString() + 'n';
            if (typeof value === 'symbol')
                return `Symbol(${value.description})`;
            if (!value)
                return JSON.stringify(value); // 0, null, ""
            if (typeof value !== 'object' && typeof value !== 'function')
                return JSON.stringify(value); // boolean, number, string
        }
        caching: {
            let key = $mol_key_store.get(value);
            if (key)
                return key;
        }
        objects: {
            if (value instanceof TypedArray) {
                return `${value[Symbol.toStringTag]}([${[...value].map(v => $mol_key(v))}])`;
            }
            if (Array.isArray(value))
                return `[${value.map(v => $mol_key(v))}]`;
            if (value instanceof RegExp)
                return value.toString();
            if (value instanceof Date)
                return `Date(${value.valueOf()})`;
        }
        structures: {
            const proto = Reflect.getPrototypeOf(value);
            if (!proto || !Reflect.getPrototypeOf(proto)) {
                return `{${Object.entries(value).map(([k, v]) => JSON.stringify(k) + ':' + $mol_key(v))}}`;
            }
        }
        handlers: {
            if ($mol_key_handle in value) {
                return value[$mol_key_handle]();
            }
        }
        containers: {
            const key = JSON.stringify('#' + $mol_guid());
            $mol_key_store.set(value, key);
            return key;
        }
    }
    $.$mol_key = $mol_key;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_after_frame extends $mol_object2 {
        task;
        static _promise = null;
        static get promise() {
            if (this._promise)
                return this._promise;
            return this._promise = new Promise(done => {
                const complete = () => {
                    this._promise = null;
                    done();
                };
                if (typeof requestAnimationFrame === 'function') {
                    requestAnimationFrame(complete);
                }
                else {
                    setTimeout(complete, 16);
                }
            });
        }
        cancelled = false;
        promise;
        constructor(task) {
            super();
            this.task = task;
            this.promise = $mol_after_frame.promise.then(() => {
                if (this.cancelled)
                    return;
                task();
            });
        }
        destructor() {
            this.cancelled = true;
        }
    }
    $.$mol_after_frame = $mol_after_frame;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_compare_deep_cache = new WeakMap();
    /**
     * Deeply compares two values. Returns true if equal.
     * Define `Symbol.toPrimitive` to customize.
     */
    function $mol_compare_deep(left, right) {
        if (Object.is(left, right))
            return true;
        if (left === null)
            return false;
        if (right === null)
            return false;
        if (typeof left !== 'object')
            return false;
        if (typeof right !== 'object')
            return false;
        const left_proto = Reflect.getPrototypeOf(left);
        const right_proto = Reflect.getPrototypeOf(right);
        if (left_proto !== right_proto)
            return false;
        if (left instanceof Boolean)
            return Object.is(left.valueOf(), right['valueOf']());
        if (left instanceof Number)
            return Object.is(left.valueOf(), right['valueOf']());
        if (left instanceof String)
            return Object.is(left.valueOf(), right['valueOf']());
        if (left instanceof Date)
            return Object.is(left.valueOf(), right['valueOf']());
        if (left instanceof RegExp)
            return left.source === right.source && left.flags === right.flags;
        if (left instanceof Error)
            return left.message === right.message && $mol_compare_deep(left.stack, right.stack);
        let left_cache = $.$mol_compare_deep_cache.get(left);
        if (left_cache) {
            const right_cache = left_cache.get(right);
            if (typeof right_cache === 'boolean')
                return right_cache;
        }
        else {
            left_cache = new WeakMap();
            $.$mol_compare_deep_cache.set(left, left_cache);
        }
        left_cache.set(right, true);
        let result;
        try {
            if (!left_proto)
                result = compare_pojo(left, right);
            else if (!Reflect.getPrototypeOf(left_proto))
                result = compare_pojo(left, right);
            else if (Symbol.toPrimitive in left)
                result = compare_primitive(left, right);
            else if (Array.isArray(left))
                result = compare_array(left, right);
            else if (left instanceof Set)
                result = compare_set(left, right);
            else if (left instanceof Map)
                result = compare_map(left, right);
            else if (ArrayBuffer.isView(left))
                result = compare_buffer(left, right);
            else if (Symbol.iterator in left)
                result = compare_iterator(left[Symbol.iterator](), right[Symbol.iterator]());
            else
                result = false;
        }
        finally {
            left_cache.set(right, result);
        }
        return result;
    }
    $.$mol_compare_deep = $mol_compare_deep;
    function compare_array(left, right) {
        const len = left.length;
        if (len !== right.length)
            return false;
        for (let i = 0; i < len; ++i) {
            if (!$mol_compare_deep(left[i], right[i]))
                return false;
        }
        return true;
    }
    function compare_buffer(left, right) {
        const len = left.byteLength;
        if (len !== right.byteLength)
            return false;
        if (left instanceof DataView)
            return compare_buffer(new Uint8Array(left.buffer, left.byteOffset, left.byteLength), new Uint8Array(right.buffer, right.byteOffset, right.byteLength));
        for (let i = 0; i < len; ++i) {
            if (left[i] !== right[i])
                return false;
        }
        return true;
    }
    function compare_iterator(left, right) {
        while (true) {
            const left_next = left.next();
            const right_next = right.next();
            if (left_next.done !== right_next.done)
                return false;
            if (left_next.done)
                break;
            if (!$mol_compare_deep(left_next.value, right_next.value))
                return false;
        }
        return true;
    }
    function compare_set(left, right) {
        if (left.size !== right.size)
            return false;
        return compare_iterator(left.values(), right.values());
    }
    function compare_map(left, right) {
        if (left.size !== right.size)
            return false;
        return compare_iterator(left.keys(), right.keys())
            && compare_iterator(left.values(), right.values());
    }
    function compare_pojo(left, right) {
        const left_keys = Object.getOwnPropertyNames(left);
        const right_keys = Object.getOwnPropertyNames(right);
        if (!compare_array(left_keys, right_keys))
            return false;
        for (let key of left_keys) {
            if (!$mol_compare_deep(left[key], right[key]))
                return false;
        }
        const left_syms = Object.getOwnPropertySymbols(left);
        const right_syms = Object.getOwnPropertySymbols(right);
        if (!compare_array(left_syms, right_syms))
            return false;
        for (let key of left_syms) {
            if (!$mol_compare_deep(left[key], right[key]))
                return false;
        }
        return true;
    }
    function compare_primitive(left, right) {
        return Object.is(left[Symbol.toPrimitive]('default'), right[Symbol.toPrimitive]('default'));
    }
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Log begin of collapsed group only when some logged inside, returns func to close group */
    function $mol_log3_area_lazy(event) {
        const self = this.$;
        const stack = self.$mol_log3_stack;
        const deep = stack.length;
        let logged = false;
        stack.push(() => {
            logged = true;
            self.$mol_log3_area.call(self, event);
        });
        return () => {
            if (logged)
                self.console.groupEnd();
            if (stack.length > deep)
                stack.length = deep;
        };
    }
    $.$mol_log3_area_lazy = $mol_log3_area_lazy;
    $.$mol_log3_stack = [];
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    function $mol_log3_web_make(level, color) {
        return function $mol_log3_logger(event) {
            const pending = this.$mol_log3_stack.pop();
            if (pending)
                pending();
            let tpl = '%c';
            const chunks = Object.entries(event);
            for (let i = 0; i < chunks.length; ++i) {
                tpl += (typeof chunks[i][1] === 'string') ? '%s: %s\n' : '%s: %o\n';
            }
            const style = `color:${color};font-weight:bolder`;
            this.console[level](tpl.trim(), style, ...[].concat(...chunks));
            const self = this;
            return () => self.console.groupEnd();
        };
    }
    $.$mol_log3_web_make = $mol_log3_web_make;
    $.$mol_log3_come = $mol_log3_web_make('info', 'royalblue');
    $.$mol_log3_done = $mol_log3_web_make('info', 'forestgreen');
    $.$mol_log3_fail = $mol_log3_web_make('error', 'orangered');
    $.$mol_log3_warn = $mol_log3_web_make('warn', 'goldenrod');
    $.$mol_log3_rise = $mol_log3_web_make('log', 'magenta');
    $.$mol_log3_area = $mol_log3_web_make('group', 'cyan');
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** One-shot fiber */
    class $mol_wire_task extends $mol_wire_fiber {
        static getter(task) {
            return function $mol_wire_task_get(host, args) {
                const sub = $mol_wire_auto();
                const existen = sub?.track_next();
                let cause = '';
                reuse: if (existen) {
                    if (!existen.temp)
                        break reuse;
                    if (existen.host !== host) {
                        cause = 'host';
                        break reuse;
                    }
                    if (existen.task !== task) {
                        cause = 'task';
                        break reuse;
                    }
                    if (!$mol_compare_deep(existen.args, args)) {
                        cause = 'args';
                        break reuse;
                    }
                    return existen;
                }
                const key = (host?.[Symbol.toStringTag] ?? host) + ('.' + task.name + '<#>');
                const next = new $mol_wire_task(key, task, host, args);
                // Disabled because non-idempotency is required for try-catch
                if (existen?.temp) {
                    $$.$mol_log3_warn({
                        place: '$mol_wire_task',
                        message: `Different ${cause} on restart`,
                        sub,
                        prev: existen,
                        next,
                        hint: 'Maybe required additional memoization',
                    });
                }
                return next;
            };
        }
        get temp() {
            return true;
        }
        complete() {
            if ($mol_promise_like(this.cache))
                return;
            this.destructor();
        }
        put(next) {
            const prev = this.cache;
            this.cache = next;
            if ($mol_promise_like(next)) {
                this.cursor = $mol_wire_cursor.fresh;
                if (next !== prev)
                    this.emit();
                if ($mol_owning_catch(this, next)) {
                    try {
                        next[Symbol.toStringTag] = this[Symbol.toStringTag];
                    }
                    catch { // Promises throw in strict mode
                        Object.defineProperty(next, Symbol.toStringTag, { value: this[Symbol.toStringTag] });
                    }
                }
                return next;
            }
            this.cursor = $mol_wire_cursor.final;
            if (this.sub_empty)
                this.destructor();
            else if (next !== prev)
                this.emit();
            return next;
        }
        destructor() {
            super.destructor();
            this.cursor = $mol_wire_cursor.final;
        }
    }
    $.$mol_wire_task = $mol_wire_task;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Decorates method to fiber to ensure it is executed only once inside other fiber.
     */
    function $mol_wire_method(host, field, descr) {
        if (!descr)
            descr = Reflect.getOwnPropertyDescriptor(host, field);
        const orig = descr?.value ?? host[field];
        const sup = Reflect.getPrototypeOf(host);
        if (typeof sup[field] === 'function') {
            Object.defineProperty(orig, 'name', { value: sup[field].name });
        }
        const temp = $mol_wire_task.getter(orig);
        const value = function (...args) {
            const fiber = temp(this ?? null, args);
            return fiber.sync();
        };
        Object.defineProperty(value, 'name', { value: orig.name + ' ' });
        Object.assign(value, { orig });
        const descr2 = { ...descr, value };
        Reflect.defineProperty(host, field, descr2);
        return descr2;
    }
    $.$mol_wire_method = $mol_wire_method;
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    const catched = new WeakSet();
    function $mol_fail_catch(error) {
        if (typeof error !== 'object')
            return false;
        if ($mol_promise_like(error))
            $mol_fail_hidden(error);
        if (catched.has(error))
            return false;
        catched.add(error);
        return true;
    }
    $.$mol_fail_catch = $mol_fail_catch;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_try(handler) {
        try {
            return handler();
        }
        catch (error) {
            console.error(error);
            return error;
        }
    }
    $.$mol_try = $mol_try;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    let error;
    let result;
    let handler;
    /// Debugger will stop at exceptions but exception will be returned normally
    function $mol_try_web(handler2) {
        handler = handler2;
        error = undefined;
        result = undefined;
        self.dispatchEvent(new Event('$mol_try'));
        const error2 = error;
        const result2 = result;
        error = undefined;
        result = undefined;
        return error2 || result2;
    }
    $.$mol_try_web = $mol_try_web;
    $.$mol_try = $mol_try_web;
    self.addEventListener('$mol_try', (event) => {
        result = handler();
    }, true);
    self.addEventListener('error', (event) => {
        error = event.error;
    }, true);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_fail_log(error) {
        if ($mol_promise_like(error))
            return false;
        if (!$mol_fail_catch(error))
            return false;
        $mol_try(() => { $mol_fail_hidden(error); });
        return true;
    }
    $.$mol_fail_log = $mol_fail_log;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Long-living fiber. */
    class $mol_wire_atom extends $mol_wire_fiber {
        static solo(host, task) {
            const field = task.name + '()';
            const existen = Object.getOwnPropertyDescriptor(host ?? task, field)?.value;
            if (existen)
                return existen;
            const prefix = host?.[Symbol.toStringTag] ?? (host instanceof Function ? $$.$mol_func_name(host) : host);
            const key = prefix + ('.' + task.name + '<>');
            const fiber = new $mol_wire_atom(key, task, host, []);
            (host ?? task)[field] = fiber;
            return fiber;
        }
        static plex(host, task, key) {
            const field = task.name + '()';
            let dict = Object.getOwnPropertyDescriptor(host ?? task, field)?.value;
            const prefix = host?.[Symbol.toStringTag] ?? (host instanceof Function ? $$.$mol_func_name(host) : host);
            const key_str = $mol_key(key);
            if (dict) {
                const existen = dict.get(key_str);
                if (existen)
                    return existen;
            }
            else {
                dict = (host ?? task)[field] = new Map();
            }
            const id = prefix + ('.' + task.name) + ('<' + key_str.replace(/^"|"$/g, "'") + '>');
            const fiber = new $mol_wire_atom(id, task, host, [key]);
            dict.set(key_str, fiber);
            return fiber;
        }
        static watching = new Set();
        static watcher = null;
        static watch() {
            $mol_wire_atom.watcher = new $mol_after_frame($mol_wire_atom.watch);
            for (const atom of $mol_wire_atom.watching) {
                if (atom.cursor === $mol_wire_cursor.final) {
                    $mol_wire_atom.watching.delete(atom);
                }
                else {
                    atom.cursor = $mol_wire_cursor.stale;
                    atom.fresh();
                }
            }
        }
        watch() {
            if (!$mol_wire_atom.watcher) {
                $mol_wire_atom.watcher = new $mol_after_frame($mol_wire_atom.watch);
            }
            $mol_wire_atom.watching.add(this);
        }
        /**
         * Update atom value through another temp fiber.
         */
        resync(args) {
            // enforce pulling tasks abort
            for (let cursor = this.pub_from; cursor < this.sub_from; cursor += 2) {
                const pub = this.data[cursor];
                if (pub && pub instanceof $mol_wire_task) {
                    pub.destructor();
                }
            }
            return this.put(this.task.call(this.host, ...args));
        }
        once() {
            return this.sync();
        }
        channel() {
            return Object.assign((next) => {
                if (next !== undefined)
                    return this.resync([...this.args, next]);
                if (!$mol_wire_fiber.warm)
                    return this.result();
                if ($mol_wire_auto()?.temp) {
                    return this.once();
                }
                else {
                    return this.sync();
                }
            }, { atom: this });
        }
        destructor() {
            super.destructor();
            if (this.pub_from === 0) {
                ;
                (this.host ?? this.task)[this.field()] = null;
            }
            else {
                const key = $mol_key(this.args[0]);
                const map = (this.host ?? this.task)[this.field()];
                if (!map.has(key))
                    this.$.$mol_log3_warn({
                        place: this,
                        message: 'Absent key on destruction',
                        hint: 'Check for $mol_key(key) is not changed',
                    });
                map.delete(key);
            }
        }
        put(next) {
            const prev = this.cache;
            update: if (next !== prev) {
                try {
                    if ($mol_compare_deep(prev, next))
                        break update;
                }
                catch (error) {
                    $mol_fail_log(error);
                }
                if ($mol_owning_check(this, prev)) {
                    prev.destructor();
                }
                if ($mol_owning_catch(this, next)) {
                    try {
                        next[Symbol.toStringTag] = this[Symbol.toStringTag];
                    }
                    catch { // Promises throw in strict mode
                        Object.defineProperty(next, Symbol.toStringTag, { value: this[Symbol.toStringTag] });
                    }
                }
                if (!this.sub_empty)
                    this.emit();
            }
            this.cache = next;
            this.cursor = $mol_wire_cursor.fresh;
            if ($mol_promise_like(next))
                return next;
            this.complete_pubs();
            return next;
        }
    }
    __decorate([
        $mol_wire_method
    ], $mol_wire_atom.prototype, "resync", null);
    __decorate([
        $mol_wire_method
    ], $mol_wire_atom.prototype, "once", null);
    $.$mol_wire_atom = $mol_wire_atom;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Decorates solo object channel to [mol_wire_atom](../atom/atom.ts). */
    function $mol_wire_solo(host, field, descr) {
        if (!descr)
            descr = Reflect.getOwnPropertyDescriptor(host, field);
        const orig = descr?.value ?? host[field];
        const sup = Reflect.getPrototypeOf(host);
        if (typeof sup[field] === 'function') {
            Object.defineProperty(orig, 'name', { value: sup[field].name });
        }
        const descr2 = {
            ...descr,
            value: function (...args) {
                let atom = $mol_wire_atom.solo(this, orig);
                if ((args.length === 0) || (args[0] === undefined)) {
                    if (!$mol_wire_fiber.warm)
                        return atom.result();
                    if ($mol_wire_auto()?.temp) {
                        return atom.once();
                    }
                    else {
                        return atom.sync();
                    }
                }
                return atom.resync(args);
            }
        };
        Reflect.defineProperty(descr2.value, 'name', { value: orig.name + ' ' });
        Reflect.defineProperty(descr2.value, 'length', { value: orig.length });
        Object.assign(descr2.value, { orig });
        Reflect.defineProperty(host, field, descr2);
        return descr2;
    }
    $.$mol_wire_solo = $mol_wire_solo;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Reactive memoizing multiplexed property decorator. */
    function $mol_wire_plex(host, field, descr) {
        if (!descr)
            descr = Reflect.getOwnPropertyDescriptor(host, field);
        const orig = descr?.value ?? host[field];
        const sup = Reflect.getPrototypeOf(host);
        if (typeof sup[field] === 'function') {
            Object.defineProperty(orig, 'name', { value: sup[field].name });
        }
        const descr2 = {
            ...descr,
            value: function (...args) {
                let atom = $mol_wire_atom.plex(this, orig, args[0]);
                if ((args.length === 1) || (args[1] === undefined)) {
                    if (!$mol_wire_fiber.warm)
                        return atom.result();
                    if ($mol_wire_auto()?.temp) {
                        return atom.once();
                    }
                    else {
                        return atom.sync();
                    }
                }
                return atom.resync(args);
            }
        };
        Reflect.defineProperty(descr2.value, 'name', { value: orig.name + ' ' });
        Reflect.defineProperty(descr2.value, 'length', { value: orig.length });
        Object.assign(descr2.value, { orig });
        Reflect.defineProperty(host, field, descr2);
        return descr2;
    }
    $.$mol_wire_plex = $mol_wire_plex;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Reactive memoizing solo property decorator from [mol_wire](../wire/README.md)
     * @example
     * '@' $mol_mem
     * name(next?: string) {
     * 	return next ?? 'default'
     * }
     * @see https://mol.hyoo.ru/#!section=docs/=qxmh6t_sinbmb
     */
    $.$mol_mem = $mol_wire_solo;
    /**
     * Reactive memoizing multiplexed property decorator [mol_wire](../wire/README.md)
     * @example
     * '@' $mol_mem_key
     * name(id: number, next?: string) {
     *  return next ?? 'default'
     * }
     * @see https://mol.hyoo.ru/#!section=docs/=qxmh6t_sinbmb
     */
    $.$mol_mem_key = $mol_wire_plex;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_window extends $mol_object {
        static size() {
            this.resizes();
            return {
                width: self.innerWidth,
                height: self.innerHeight,
            };
        }
        static resizes(next) { return next; }
    }
    __decorate([
        $mol_mem
    ], $mol_window, "size", null);
    __decorate([
        $mol_mem
    ], $mol_window, "resizes", null);
    $.$mol_window = $mol_window;
    self.addEventListener('resize', event => $mol_window.resizes(event));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_guard_defined(value) {
        return value !== null && value !== undefined;
    }
    $.$mol_guard_defined = $mol_guard_defined;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_view_selection extends $mol_object {
        static focused(next, notify) {
            const parents = [];
            let element = next?.[0] ?? $mol_dom.document.activeElement;
            while (element?.shadowRoot) {
                element = element.shadowRoot.activeElement;
            }
            while (element) {
                parents.push(element);
                const parent = element.parentNode;
                if (parent instanceof $mol_dom.ShadowRoot)
                    element = parent.host;
                else
                    element = parent;
            }
            if (!next || notify)
                return parents;
            new $mol_after_tick(() => {
                const element = this.focused()[0];
                if (element)
                    element.focus();
                else
                    $mol_dom.blur();
            });
            return parents;
        }
    }
    __decorate([
        $mol_mem
    ], $mol_view_selection, "focused", null);
    $.$mol_view_selection = $mol_view_selection;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_maybe(value) {
        return (value == null) ? [] : [value];
    }
    $.$mol_maybe = $mol_maybe;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
    * Key names code for hotkey
    * @see [mol_hotkey](../../hotkey/hotkey.view.ts)
    */
    let $mol_keyboard_code;
    (function ($mol_keyboard_code) {
        $mol_keyboard_code[$mol_keyboard_code["backspace"] = 8] = "backspace";
        $mol_keyboard_code[$mol_keyboard_code["tab"] = 9] = "tab";
        $mol_keyboard_code[$mol_keyboard_code["enter"] = 13] = "enter";
        $mol_keyboard_code[$mol_keyboard_code["shift"] = 16] = "shift";
        $mol_keyboard_code[$mol_keyboard_code["ctrl"] = 17] = "ctrl";
        $mol_keyboard_code[$mol_keyboard_code["alt"] = 18] = "alt";
        $mol_keyboard_code[$mol_keyboard_code["pause"] = 19] = "pause";
        $mol_keyboard_code[$mol_keyboard_code["capsLock"] = 20] = "capsLock";
        $mol_keyboard_code[$mol_keyboard_code["escape"] = 27] = "escape";
        $mol_keyboard_code[$mol_keyboard_code["space"] = 32] = "space";
        $mol_keyboard_code[$mol_keyboard_code["pageUp"] = 33] = "pageUp";
        $mol_keyboard_code[$mol_keyboard_code["pageDown"] = 34] = "pageDown";
        $mol_keyboard_code[$mol_keyboard_code["end"] = 35] = "end";
        $mol_keyboard_code[$mol_keyboard_code["home"] = 36] = "home";
        $mol_keyboard_code[$mol_keyboard_code["left"] = 37] = "left";
        $mol_keyboard_code[$mol_keyboard_code["up"] = 38] = "up";
        $mol_keyboard_code[$mol_keyboard_code["right"] = 39] = "right";
        $mol_keyboard_code[$mol_keyboard_code["down"] = 40] = "down";
        $mol_keyboard_code[$mol_keyboard_code["insert"] = 45] = "insert";
        $mol_keyboard_code[$mol_keyboard_code["delete"] = 46] = "delete";
        $mol_keyboard_code[$mol_keyboard_code["key0"] = 48] = "key0";
        $mol_keyboard_code[$mol_keyboard_code["key1"] = 49] = "key1";
        $mol_keyboard_code[$mol_keyboard_code["key2"] = 50] = "key2";
        $mol_keyboard_code[$mol_keyboard_code["key3"] = 51] = "key3";
        $mol_keyboard_code[$mol_keyboard_code["key4"] = 52] = "key4";
        $mol_keyboard_code[$mol_keyboard_code["key5"] = 53] = "key5";
        $mol_keyboard_code[$mol_keyboard_code["key6"] = 54] = "key6";
        $mol_keyboard_code[$mol_keyboard_code["key7"] = 55] = "key7";
        $mol_keyboard_code[$mol_keyboard_code["key8"] = 56] = "key8";
        $mol_keyboard_code[$mol_keyboard_code["key9"] = 57] = "key9";
        $mol_keyboard_code[$mol_keyboard_code["A"] = 65] = "A";
        $mol_keyboard_code[$mol_keyboard_code["B"] = 66] = "B";
        $mol_keyboard_code[$mol_keyboard_code["C"] = 67] = "C";
        $mol_keyboard_code[$mol_keyboard_code["D"] = 68] = "D";
        $mol_keyboard_code[$mol_keyboard_code["E"] = 69] = "E";
        $mol_keyboard_code[$mol_keyboard_code["F"] = 70] = "F";
        $mol_keyboard_code[$mol_keyboard_code["G"] = 71] = "G";
        $mol_keyboard_code[$mol_keyboard_code["H"] = 72] = "H";
        $mol_keyboard_code[$mol_keyboard_code["I"] = 73] = "I";
        $mol_keyboard_code[$mol_keyboard_code["J"] = 74] = "J";
        $mol_keyboard_code[$mol_keyboard_code["K"] = 75] = "K";
        $mol_keyboard_code[$mol_keyboard_code["L"] = 76] = "L";
        $mol_keyboard_code[$mol_keyboard_code["M"] = 77] = "M";
        $mol_keyboard_code[$mol_keyboard_code["N"] = 78] = "N";
        $mol_keyboard_code[$mol_keyboard_code["O"] = 79] = "O";
        $mol_keyboard_code[$mol_keyboard_code["P"] = 80] = "P";
        $mol_keyboard_code[$mol_keyboard_code["Q"] = 81] = "Q";
        $mol_keyboard_code[$mol_keyboard_code["R"] = 82] = "R";
        $mol_keyboard_code[$mol_keyboard_code["S"] = 83] = "S";
        $mol_keyboard_code[$mol_keyboard_code["T"] = 84] = "T";
        $mol_keyboard_code[$mol_keyboard_code["U"] = 85] = "U";
        $mol_keyboard_code[$mol_keyboard_code["V"] = 86] = "V";
        $mol_keyboard_code[$mol_keyboard_code["W"] = 87] = "W";
        $mol_keyboard_code[$mol_keyboard_code["X"] = 88] = "X";
        $mol_keyboard_code[$mol_keyboard_code["Y"] = 89] = "Y";
        $mol_keyboard_code[$mol_keyboard_code["Z"] = 90] = "Z";
        $mol_keyboard_code[$mol_keyboard_code["metaLeft"] = 91] = "metaLeft";
        $mol_keyboard_code[$mol_keyboard_code["metaRight"] = 92] = "metaRight";
        $mol_keyboard_code[$mol_keyboard_code["select"] = 93] = "select";
        $mol_keyboard_code[$mol_keyboard_code["numpad0"] = 96] = "numpad0";
        $mol_keyboard_code[$mol_keyboard_code["numpad1"] = 97] = "numpad1";
        $mol_keyboard_code[$mol_keyboard_code["numpad2"] = 98] = "numpad2";
        $mol_keyboard_code[$mol_keyboard_code["numpad3"] = 99] = "numpad3";
        $mol_keyboard_code[$mol_keyboard_code["numpad4"] = 100] = "numpad4";
        $mol_keyboard_code[$mol_keyboard_code["numpad5"] = 101] = "numpad5";
        $mol_keyboard_code[$mol_keyboard_code["numpad6"] = 102] = "numpad6";
        $mol_keyboard_code[$mol_keyboard_code["numpad7"] = 103] = "numpad7";
        $mol_keyboard_code[$mol_keyboard_code["numpad8"] = 104] = "numpad8";
        $mol_keyboard_code[$mol_keyboard_code["numpad9"] = 105] = "numpad9";
        $mol_keyboard_code[$mol_keyboard_code["multiply"] = 106] = "multiply";
        $mol_keyboard_code[$mol_keyboard_code["add"] = 107] = "add";
        $mol_keyboard_code[$mol_keyboard_code["subtract"] = 109] = "subtract";
        $mol_keyboard_code[$mol_keyboard_code["decimal"] = 110] = "decimal";
        $mol_keyboard_code[$mol_keyboard_code["divide"] = 111] = "divide";
        $mol_keyboard_code[$mol_keyboard_code["F1"] = 112] = "F1";
        $mol_keyboard_code[$mol_keyboard_code["F2"] = 113] = "F2";
        $mol_keyboard_code[$mol_keyboard_code["F3"] = 114] = "F3";
        $mol_keyboard_code[$mol_keyboard_code["F4"] = 115] = "F4";
        $mol_keyboard_code[$mol_keyboard_code["F5"] = 116] = "F5";
        $mol_keyboard_code[$mol_keyboard_code["F6"] = 117] = "F6";
        $mol_keyboard_code[$mol_keyboard_code["F7"] = 118] = "F7";
        $mol_keyboard_code[$mol_keyboard_code["F8"] = 119] = "F8";
        $mol_keyboard_code[$mol_keyboard_code["F9"] = 120] = "F9";
        $mol_keyboard_code[$mol_keyboard_code["F10"] = 121] = "F10";
        $mol_keyboard_code[$mol_keyboard_code["F11"] = 122] = "F11";
        $mol_keyboard_code[$mol_keyboard_code["F12"] = 123] = "F12";
        $mol_keyboard_code[$mol_keyboard_code["numLock"] = 144] = "numLock";
        $mol_keyboard_code[$mol_keyboard_code["scrollLock"] = 145] = "scrollLock";
        $mol_keyboard_code[$mol_keyboard_code["semicolon"] = 186] = "semicolon";
        $mol_keyboard_code[$mol_keyboard_code["equals"] = 187] = "equals";
        $mol_keyboard_code[$mol_keyboard_code["comma"] = 188] = "comma";
        $mol_keyboard_code[$mol_keyboard_code["dash"] = 189] = "dash";
        $mol_keyboard_code[$mol_keyboard_code["period"] = 190] = "period";
        $mol_keyboard_code[$mol_keyboard_code["forwardSlash"] = 191] = "forwardSlash";
        $mol_keyboard_code[$mol_keyboard_code["graveAccent"] = 192] = "graveAccent";
        $mol_keyboard_code[$mol_keyboard_code["bracketOpen"] = 219] = "bracketOpen";
        $mol_keyboard_code[$mol_keyboard_code["slashBack"] = 220] = "slashBack";
        $mol_keyboard_code[$mol_keyboard_code["slashBackLeft"] = 226] = "slashBackLeft";
        $mol_keyboard_code[$mol_keyboard_code["bracketClose"] = 221] = "bracketClose";
        $mol_keyboard_code[$mol_keyboard_code["quoteSingle"] = 222] = "quoteSingle";
    })($mol_keyboard_code = $.$mol_keyboard_code || ($.$mol_keyboard_code = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    if ($mol_dom_context.document) {
        function focus(event) {
            const target = event.target;
            if (target?.shadowRoot)
                watch(target.shadowRoot);
            $mol_view_selection.focused($mol_maybe(target), 'notify');
        }
        function watch(root) {
            root.removeEventListener('focus', focus, true);
            root.addEventListener('focus', focus, true);
        }
        watch($mol_dom_context.document);
        $mol_dom.document.addEventListener('keydown', event => {
            if (!event.altKey)
                return;
            const self = $mol_view_selection.focused()[0];
            if (!self)
                return;
            switch (event.keyCode) {
                case $mol_keyboard_code.down:
                    var vert = 1, hor = 0;
                    break;
                case $mol_keyboard_code.up:
                    var vert = -1, hor = 0;
                    break;
                case $mol_keyboard_code.left:
                    var hor = -1, vert = 0;
                    break;
                case $mol_keyboard_code.right:
                    var hor = 1, vert = 0;
                    break;
                default: return;
            }
            event.preventDefault();
            const self_rect = self.getBoundingClientRect();
            const center_hor = (self_rect.left + self_rect.right) / 2;
            const center_vert = (self_rect.top + self_rect.bottom) / 2;
            const all = [...$mol_dom.document.querySelectorAll(':where( [role="button"], [role="checkbox"], input, button, a ):not([disabled])')]
                .map(el => {
                const rect = el.getBoundingClientRect();
                const dist = (Math.max(0, center_hor - rect.right) + Math.max(0, rect.left - center_hor)) * vert * vert
                    + (Math.max(0, center_vert - rect.bottom) + Math.max(0, rect.top - center_vert)) * hor * hor;
                return [el, rect, dist];
            })
                .filter(([el, rect]) => {
                if (el === self)
                    return false;
                if (vert > 0 && rect.top < self_rect.bottom)
                    return false;
                if (vert < 0 && rect.bottom > self_rect.top)
                    return false;
                if (hor > 0 && rect.left < self_rect.right)
                    return false;
                if (hor < 0 && rect.right > self_rect.left)
                    return false;
                return true;
            })
                .sort(([, one, dist1], [, two, dist2]) => {
                return (dist1 - dist2) || ((one.top - two.top) * vert + (one.left - two.left) * hor);
            });
            const target = all[0]?.[0];
            target?.focus();
        });
    }
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_wrapper extends $mol_object2 {
        static wrap;
        static run(task) {
            return this.func(task)();
        }
        static func(func) {
            return this.wrap(func);
        }
        static get class() {
            return (Class) => {
                const construct = (target, args) => new Class(...args);
                const handler = {
                    construct: this.func(construct)
                };
                handler[Symbol.toStringTag] = Class.name + '#';
                return new Proxy(Class, handler);
            };
        }
        static get method() {
            return (obj, name, descr = Reflect.getOwnPropertyDescriptor(obj, name)) => {
                descr.value = this.func(descr.value);
                return descr;
            };
        }
        static get field() {
            return (obj, name, descr = Reflect.getOwnPropertyDescriptor(obj, name)) => {
                descr.get = descr.set = this.func(descr.get);
                return descr;
            };
        }
    }
    $.$mol_wrapper = $mol_wrapper;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_memo extends $mol_wrapper {
        static wrap(task) {
            const store = new WeakMap();
            const fun = function (next) {
                if (next === undefined && store.has(this ?? fun))
                    return store.get(this ?? fun);
                const val = task.call(this, next) ?? next;
                store.set(this ?? fun, val);
                return val;
            };
            Reflect.defineProperty(fun, 'name', { value: task.name + ' ' });
            return fun;
        }
    }
    $.$mol_memo = $mol_memo;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_qname(name) {
        return name.replace(/\W/g, '').replace(/^(?=\d+)/, '_');
    }
    $.$mol_dom_qname = $mol_dom_qname;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Run code without state changes */
    function $mol_wire_probe(task, def) {
        const warm = $mol_wire_fiber.warm;
        try {
            $mol_wire_fiber.warm = false;
            const res = task();
            if (res === undefined)
                return def;
            return res;
        }
        finally {
            $mol_wire_fiber.warm = warm;
        }
    }
    $.$mol_wire_probe = $mol_wire_probe;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Real-time refresh current atom.
     * Don't use if possible. May reduce performance.
     */
    function $mol_wire_watch() {
        const atom = $mol_wire_auto();
        if (atom instanceof $mol_wire_atom) {
            atom.watch();
        }
        else {
            $mol_fail(new Error('Atom is required for watching'));
        }
    }
    $.$mol_wire_watch = $mol_wire_watch;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Returns closure that returns constant value.
     * @example
     * const rnd = $mol_const( Math.random() )
     */
    function $mol_const(value) {
        const getter = (() => value);
        getter['()'] = value;
        getter[Symbol.toStringTag] = value;
        getter[$mol_dev_format_head] = () => $mol_dev_format_span({}, '()=> ', $mol_dev_format_auto(value));
        return getter;
    }
    $.$mol_const = $mol_const;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_render_attributes(el, attrs) {
        for (let name in attrs) {
            let val = attrs[name];
            if (val === undefined) {
                continue;
            }
            else if (val === null || val === false) {
                if (!el.hasAttribute(name))
                    continue;
                el.removeAttribute(name);
            }
            else {
                const str = String(val);
                if (el.getAttribute(name) === str)
                    continue;
                el.setAttribute(name, str);
            }
        }
    }
    $.$mol_dom_render_attributes = $mol_dom_render_attributes;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_render_events(el, events, passive = false) {
        for (let name in events) {
            el.addEventListener(name, events[name], { passive });
        }
    }
    $.$mol_dom_render_events = $mol_dom_render_events;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_error_message(error) {
        return String((error instanceof Error ? error.message : null) || error) || 'Unknown';
    }
    $.$mol_error_message = $mol_error_message;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_render_styles(el, styles) {
        for (let name in styles) {
            let val = styles[name];
            const style = el.style;
            const kebab = (name) => name.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());
            if (typeof val === 'number') {
                style.setProperty(kebab(name), `${val}px`);
            }
            else {
                style.setProperty(kebab(name), val);
            }
        }
    }
    $.$mol_dom_render_styles = $mol_dom_render_styles;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_render_fields(el, fields) {
        for (let key in fields) {
            const val = fields[key];
            if (val === undefined)
                continue;
            if (val === el[key])
                continue;
            el[key] = val;
        }
    }
    $.$mol_dom_render_fields = $mol_dom_render_fields;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Convert a pseudo-synchronous (Suspense API) API to an explicit asynchronous one (for integrating with external systems). */
    function $mol_wire_async(obj) {
        let fiber;
        const temp = $mol_wire_task.getter(obj);
        return new Proxy(obj, {
            get(obj, field) {
                const val = obj[field];
                if (typeof val !== 'function')
                    return val;
                let fiber;
                const temp = $mol_wire_task.getter(val);
                return function $mol_wire_async(...args) {
                    fiber?.destructor();
                    fiber = temp(obj, args);
                    return fiber.async();
                };
            },
            apply(obj, self, args) {
                fiber?.destructor();
                fiber = temp(self, args);
                return fiber.async();
            },
        });
    }
    $.$mol_wire_async = $mol_wire_async;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_after_timeout extends $mol_object2 {
        delay;
        task;
        id;
        constructor(delay, task) {
            super();
            this.delay = delay;
            this.task = task;
            this.id = setTimeout(task, delay);
        }
        destructor() {
            clearTimeout(this.id);
        }
    }
    $.$mol_after_timeout = $mol_after_timeout;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/view/view/view.css", "@view-transition {\n\tnavigation: auto;\n}\n\n[mol_view] {\n\ttransition-property: height, width, min-height, min-width, max-width, max-height, transform, scale, translate, rotate;\n\ttransition-duration: .2s;\n\ttransition-timing-function: ease-out;\n\t-webkit-appearance: none;\n\tbox-sizing: border-box;\n\tdisplay: flex;\n\tflex-shrink: 0;\n\tcontain: style;\n\tscrollbar-color: var(--mol_theme_line) transparent;\n\tscrollbar-width: thin;\n\t/* text-wrap-style: pretty; dont work in textarea */\n\tunicode-bidi: plaintext;\n}\n\n[mol_view]::selection {\n\tbackground: var(--mol_theme_line);\n}\t\n\n[mol_view]::-webkit-scrollbar {\n\twidth: .25rem;\n\theight: .25rem;\n}\n\n[mol_view]::-webkit-scrollbar-corner {\n\tbackground-color: var(--mol_theme_line);\n}\n\n[mol_view]::-webkit-scrollbar-track {\n\tbackground-color: transparent;\n}\n\n[mol_view]::-webkit-scrollbar-thumb {\n\tbackground-color: var(--mol_theme_line);\n\tborder-radius: var(--mol_gap_round);\n}\n\n[mol_view] > * {\n\tword-break: inherit;\n\tunicode-bidi: inherit;\n}\n\n[mol_view_root] {\n\tmargin: 0;\n\tpadding: 0;\n\twidth: 100%;\n\theight: 100%;\n\tbox-sizing: border-box;\n\tfont-family: system-ui, 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n\tfont-size: 1rem;\n\tline-height: 1.5rem;\n\t/* background: var(--mol_theme_back);\n\tcolor: var(--mol_theme_text); */\n\tcontain: unset; /** Fixes bg ignoring when applied to body on Chrome */\n\ttab-size: 4;\n\t/*overscroll-behavior: contain; /** Disable navigation gestures **/\n}\n\n@media print {\n\t[mol_view_root] {\n\t\theight: auto;\n\t}\n}\n[mol_view][mol_view_error]:not([mol_view_error=\"Promise\"], [mol_view_error=\"$mol_promise_blocker\"]) {\n\tbackground-image: repeating-linear-gradient(\n\t\t-45deg,\n\t\t#f92323,\n\t\t#f92323 .5rem,\n\t\t#ff3d3d .5rem,\n\t\t#ff3d3d 1.5rem\n\t);\n\tcolor: black;\n\talign-items: center;\n\tjustify-content: center;\n}\n\n@keyframes mol_view_wait {\n\tfrom {\n\t\topacity: .25;\n\t}\n\t20% {\n\t\topacity: .75;\n\t}\n\tto {\n\t\topacity: .25;\n\t}\n}\n\n:where([mol_view][mol_view_error=\"$mol_promise_blocker\"]),\n:where([mol_view][mol_view_error=\"Promise\"]) {\n\tbackground: var(--mol_theme_hover);\n}\n\n[mol_view][mol_view_error=\"Promise\"] {\n\tanimation: mol_view_wait 1s steps(20,end) infinite;\n}\n");
})($ || ($ = {}));

;
"use strict";
/** @jsx $mol_jsx */
var $;
(function ($) {
    function $mol_view_visible_width() {
        return $mol_window.size().width;
    }
    $.$mol_view_visible_width = $mol_view_visible_width;
    function $mol_view_visible_height() {
        return $mol_window.size().height;
    }
    $.$mol_view_visible_height = $mol_view_visible_height;
    function $mol_view_state_key(suffix) {
        return suffix;
    }
    $.$mol_view_state_key = $mol_view_state_key;
    /**
     * The base class for all visual components. It provides the infrastructure for reactive lazy rendering, handling exceptions.
     * @see https://mol.hyoo.ru/#!section=docs/=vv2nig_s5zr0f
     */
    /// Reactive statefull lazy ViewModel
    class $mol_view extends $mol_object {
        static Root(id) {
            return new this;
        }
        static roots() {
            return [...$mol_dom.document.querySelectorAll('[mol_view_root]:not([mol_view_root=""])')].map((node, index) => {
                const name = node.getAttribute('mol_view_root');
                const View = this.$[name];
                if (!View) {
                    $mol_fail_log(new Error(`Autobind unknown view class`, { cause: { name } }));
                    return null;
                }
                const view = View.Root(index);
                view.dom_node(node);
                return view;
            }).filter($mol_guard_defined);
        }
        static auto() {
            const roots = this.roots();
            if (!roots.length)
                return;
            for (const root of roots) {
                try {
                    root.dom_tree();
                }
                catch (error) {
                    $mol_fail_log(error);
                }
            }
            try {
                document.title = roots[0].title();
            }
            catch (error) {
                $mol_fail_log(error);
            }
            descr: try {
                const descr = roots[0].hint();
                if (!descr)
                    break descr;
                const head = $mol_dom.document.head;
                let node = head.querySelector('meta[name="description"]');
                if (node)
                    node.content = descr;
                else
                    head.append($mol_jsx("meta", { name: "description", content: descr }));
            }
            catch (error) {
                $mol_fail_log(error);
            }
        }
        title() {
            return this.toString().match(/.*\.(\w+)/)?.[1] ?? this.toString();
        }
        hint() {
            return '';
        }
        focused(next) {
            let node = this.dom_node();
            const value = $mol_view_selection.focused(next === undefined ? undefined : (next ? [node] : []));
            return value.indexOf(node) !== -1;
        }
        state_key(suffix = '') {
            return this.$.$mol_view_state_key(suffix);
        }
        /// Name of element that created when element not found in DOM
        dom_name() {
            return $mol_dom_qname(this.constructor.toString()) || 'div';
        }
        /// NameSpace of element that created when element not found in DOM
        dom_name_space() { return 'http://www.w3.org/1999/xhtml'; }
        /// Raw child views
        sub() {
            return [];
        }
        /// Visible sub views with defined ambient context
        /// Render all by default
        sub_visible() {
            return this.sub();
        }
        /// Minimal width that used for lazy rendering
        minimal_width() {
            let min = 0;
            try {
                const sub = this.sub();
                if (!sub)
                    return 0;
                sub.forEach(view => {
                    if (view instanceof $mol_view) {
                        min = Math.max(min, view.minimal_width());
                    }
                });
            }
            catch (error) {
                $mol_fail_log(error);
                return 24;
            }
            return min;
        }
        maximal_width() {
            return this.minimal_width();
        }
        /// Minimal height that used for lazy rendering
        minimal_height() {
            let min = 0;
            try {
                for (const view of this.sub() ?? []) {
                    if (view instanceof $mol_view) {
                        min = Math.max(min, view.minimal_height());
                    }
                }
            }
            catch (error) {
                $mol_fail_log(error);
                return 24;
            }
            return min;
        }
        static watchers = new Set();
        view_rect() {
            if ($mol_wire_probe(() => this.view_rect()) === undefined) {
                $mol_wire_watch();
                return null; // don't touch DOM to prevent instant reflow
            }
            else {
                const { width, height, left, right, top, bottom } = this.dom_node().getBoundingClientRect();
                return { width, height, left, right, top, bottom }; // pick to optimize compare
            }
        }
        dom_id() {
            return this.toString().replace(/</g, '(').replace(/>/g, ')').replaceAll(/"/g, "'");
        }
        dom_node_external(next) {
            const node = next ?? $mol_dom_context.document.createElementNS(this.dom_name_space(), this.dom_name());
            const id = this.dom_id();
            node.setAttribute('id', id);
            node.toString = $mol_const('<#' + id + '>');
            return node;
        }
        dom_node(next) {
            // $mol_wire_solid()
            const node = this.dom_node_external(next);
            $mol_dom_render_attributes(node, this.attr_static());
            const events = this.event_async();
            $mol_dom_render_events(node, events);
            return node;
        }
        dom_final() {
            this.render();
            const sub = this.sub_visible();
            if (!sub)
                return;
            for (const el of sub) {
                if (el && typeof el === 'object' && 'dom_final' in el) {
                    el['dom_final']();
                }
            }
            return this.dom_node();
        }
        dom_tree(next) {
            const node = this.dom_node(next);
            render: try {
                $mol_dom_render_attributes(node, { mol_view_error: null });
                try {
                    this.render();
                }
                finally {
                    for (let plugin of this.plugins()) {
                        if (plugin instanceof $mol_plugin) {
                            plugin.dom_tree();
                        }
                    }
                }
            }
            catch (error) {
                $mol_fail_log(error);
                const mol_view_error = $mol_promise_like(error)
                    ? error.constructor[Symbol.toStringTag] ?? 'Promise'
                    : error.name || error.constructor.name;
                $mol_dom_render_attributes(node, { mol_view_error });
                if ($mol_promise_like(error))
                    break render;
                try {
                    ;
                    node.innerText = this.$.$mol_error_message(error).replace(/^|$/mg, '\xA0\xA0');
                }
                catch { }
            }
            try {
                this.auto();
            }
            catch (error) {
                $mol_fail_log(error);
            }
            return node;
        }
        dom_node_actual() {
            const node = this.dom_node();
            const attr = this.attr();
            const style = this.style();
            $mol_dom_render_attributes(node, attr);
            $mol_dom_render_styles(node, style);
            return node;
        }
        auto() {
            return [];
        }
        render() {
            const node = this.dom_node_actual();
            const sub = this.sub_visible();
            if (!sub)
                return;
            const nodes = sub.map(child => {
                if (child == null)
                    return null;
                return (child instanceof $mol_view)
                    ? child.dom_node()
                    : child instanceof $mol_dom_context.Node
                        ? child
                        : String(child);
            });
            $mol_dom_render_children(node, nodes);
            for (const el of sub)
                if (el && typeof el === 'object' && 'dom_tree' in el)
                    el['dom_tree']();
            $mol_dom_render_fields(node, this.field());
        }
        static view_classes() {
            const proto = this.prototype;
            let current = proto;
            const classes = [];
            while (current) {
                if (current.constructor.name !== classes.at(-1)?.name) {
                    classes.push(current.constructor);
                }
                if (!(current instanceof $mol_view))
                    break;
                current = Object.getPrototypeOf(current);
            }
            return classes;
        }
        static _view_names;
        static view_names(suffix) {
            let cache = Reflect.getOwnPropertyDescriptor(this, '_view_names')?.value;
            if (!cache)
                cache = this._view_names = new Map;
            const cached = cache.get(suffix);
            if (cached)
                return cached;
            const names = [];
            const suffix2 = '_' + suffix[0].toLowerCase() + suffix.substring(1);
            for (const Class of this.view_classes()) {
                if (suffix in Class.prototype)
                    names.push(this.$.$mol_func_name(Class) + suffix2);
                else
                    break;
            }
            cache.set(suffix, names);
            return names;
        }
        view_names_owned() {
            const names = [];
            let owner = $mol_owning_get(this);
            if (!(owner?.host instanceof $mol_view))
                return names;
            const suffix = owner.task.name.trim();
            const suffix2 = '_' + suffix[0].toLowerCase() + suffix.substring(1);
            names.push(...owner.host.constructor.view_names(suffix));
            for (let prefix of owner.host.view_names_owned()) {
                names.push(prefix + suffix2);
            }
            return names;
        }
        view_names() {
            const names = new Set();
            for (let name of this.view_names_owned())
                names.add(name);
            for (let Class of this.constructor.view_classes()) {
                const name = this.$.$mol_func_name(Class);
                if (name)
                    names.add(name);
            }
            return names;
        }
        theme(next) {
            return next;
        }
        attr_static() {
            let attrs = {};
            for (let name of this.view_names())
                attrs[name.replace(/\$/g, '').replace(/^(?=\d)/, '_').toLowerCase()] = '';
            return attrs;
        }
        attr() {
            return {
                mol_theme: this.theme(),
            };
        }
        style() {
            return {};
        }
        field() {
            return {};
        }
        event() {
            return {};
        }
        event_async() {
            return { ...$mol_wire_async(this.event()) };
        }
        plugins() {
            return [];
        }
        [$mol_dev_format_head]() {
            return $mol_dev_format_span({}, $mol_dev_format_native(this));
        }
        /** Deep search view by predicate. */
        *view_find(check, path = []) {
            if (path.length === 0 && check(this))
                return yield [this];
            try {
                const checked = new Set();
                const sub = this.sub();
                for (const item of sub) {
                    if (!(item instanceof $mol_view))
                        continue;
                    if (!check(item))
                        continue;
                    checked.add(item);
                    yield [...path, this, item];
                }
                for (const item of sub) {
                    if (!(item instanceof $mol_view))
                        continue;
                    if (checked.has(item))
                        continue;
                    yield* item.view_find(check, [...path, this]);
                }
            }
            catch (error) {
                if ($mol_promise_like(error))
                    $mol_fail_hidden(error);
                $mol_fail_log(error);
            }
        }
        /** Renders path of views to DOM. */
        force_render(path) {
            const kids = this.sub();
            const index = kids.findIndex(item => {
                if (item instanceof $mol_view) {
                    return path.has(item);
                }
                else {
                    return false;
                }
            });
            if (index >= 0) {
                kids[index].force_render(path);
            }
        }
        /** Renders view to DOM and scroll to it. */
        ensure_visible(view, align = "start") {
            const path = this.view_find(v => v === view).next().value;
            this.force_render(new Set(path));
            try {
                this.dom_final();
            }
            finally {
                view.dom_node().scrollIntoView({ block: align });
            }
        }
        bring() {
            const win = this.$.$mol_dom_context;
            if (win.parent !== win.self && !win.document.hasFocus())
                return;
            // new this.$.$mol_after_frame( ()=> {
            // 	this.dom_node().scrollIntoView({ block: 'start', inline: 'nearest' })
            // } )
            new this.$.$mol_after_timeout(0, () => {
                this.focused(true);
            });
        }
        destructor() {
            const node = $mol_wire_probe(() => this.dom_node());
            if (!node)
                return;
            const events = $mol_wire_probe(() => this.event_async());
            if (!events)
                return;
            for (let event_name in events) {
                node.removeEventListener(event_name, events[event_name]);
            }
        }
    }
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "title", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "focused", null);
    __decorate([
        $mol_memo.method
    ], $mol_view.prototype, "dom_name", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "minimal_width", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "minimal_height", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "view_rect", null);
    __decorate([
        $mol_memo.method
    ], $mol_view.prototype, "dom_id", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "dom_node", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "dom_final", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "dom_tree", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "dom_node_actual", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "render", null);
    __decorate([
        $mol_memo.method
    ], $mol_view.prototype, "view_names_owned", null);
    __decorate([
        $mol_memo.method
    ], $mol_view.prototype, "view_names", null);
    __decorate([
        $mol_mem
    ], $mol_view.prototype, "event_async", null);
    __decorate([
        $mol_mem_key
    ], $mol_view, "Root", null);
    __decorate([
        $mol_mem
    ], $mol_view, "roots", null);
    __decorate([
        $mol_mem
    ], $mol_view, "auto", null);
    __decorate([
        $mol_memo.method
    ], $mol_view, "view_classes", null);
    $.$mol_view = $mol_view;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_dom_context.document?.addEventListener('DOMContentLoaded', () => $mol_view.auto(), { once: true });
})($ || ($ = {}));

;
	($.$mol_scroll) = class $mol_scroll extends ($.$mol_view) {
		tabindex(){
			return -1;
		}
		event_scroll(next){
			if(next !== undefined) return next;
			return null;
		}
		scroll_top(next){
			if(next !== undefined) return next;
			return 0;
		}
		scroll_left(next){
			if(next !== undefined) return next;
			return 0;
		}
		attr(){
			return {...(super.attr()), "tabindex": (this.tabindex())};
		}
		event(){
			return {...(super.event()), "scroll": (next) => (this.event_scroll(next))};
		}
	};
	($mol_mem(($.$mol_scroll.prototype), "event_scroll"));
	($mol_mem(($.$mol_scroll.prototype), "scroll_top"));
	($mol_mem(($.$mol_scroll.prototype), "scroll_left"));


;
"use strict";
var $;
(function ($) {
    class $mol_dom_listener extends $mol_object {
        _node;
        _event;
        _handler;
        _config;
        constructor(_node, _event, _handler, _config = { passive: true }) {
            super();
            this._node = _node;
            this._event = _event;
            this._handler = _handler;
            this._config = _config;
            this._node.addEventListener(this._event, this._handler, this._config);
        }
        destructor() {
            this._node.removeEventListener(this._event, this._handler, this._config);
            super.destructor();
        }
    }
    $.$mol_dom_listener = $mol_dom_listener;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_print extends $mol_object {
        static before() {
            return new $mol_dom_listener(this.$.$mol_dom_context, 'beforeprint', () => {
                this.active(true);
            });
        }
        static after() {
            return new $mol_dom_listener(this.$.$mol_dom_context, 'afterprint', () => {
                this.active(false);
            });
        }
        static active(next) {
            this.before();
            this.after();
            return next || false;
        }
    }
    __decorate([
        $mol_mem
    ], $mol_print, "before", null);
    __decorate([
        $mol_mem
    ], $mol_print, "after", null);
    __decorate([
        $mol_mem
    ], $mol_print, "active", null);
    $.$mol_print = $mol_print;
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    function $mol_style_sheet(Component, config0) {
        let rules = [];
        const block = $mol_dom_qname($mol_ambient({}).$mol_func_name(Component));
        const kebab = (name) => name.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());
        const make_class = (prefix, path, config) => {
            const props = [];
            const selector = (prefix, path) => {
                if (path.length === 0)
                    return prefix || `[${block}]`;
                let res = `[${block}_${path.join('_')}]`;
                if (prefix)
                    res = prefix + ' :where(' + res + ')';
                return res;
            };
            for (const key of Object.keys(config).reverse()) {
                if (/^(--)?[a-z]/.test(key)) {
                    const addProp = (keys, val) => {
                        if (Array.isArray(val)) {
                            if (val[0] && [Array, Object].includes(val[0].constructor)) {
                                val = val.map(v => {
                                    return Object.entries(v).map(([n, a]) => {
                                        if (a === true)
                                            return kebab(n);
                                        if (a === false)
                                            return null;
                                        return String(a);
                                    }).filter(Boolean).join(' ');
                                }).join(',');
                            }
                            else {
                                val = val.join(' ');
                            }
                            props.push(`\t${keys.join('-')}: ${val};\n`);
                        }
                        else if (val.constructor === Object) {
                            for (let suffix of Object.keys(val).reverse()) {
                                addProp([...keys, kebab(suffix)], val[suffix]);
                            }
                        }
                        else {
                            props.push(`\t${keys.join('-')}: ${val};\n`);
                        }
                    };
                    addProp([kebab(key)], config[key]);
                }
                else if (/^[A-Z]/.test(key)) {
                    make_class(prefix, [...path, key.toLowerCase()], config[key]);
                }
                else if (key[0] === '$') {
                    make_class(selector(prefix, path) + ' :where([' + $mol_dom_qname(key) + '])', [], config[key]);
                }
                else if (key === '>') {
                    const types = config[key];
                    for (let type of Object.keys(types).reverse()) {
                        make_class(selector(prefix, path) + ' > :where([' + $mol_dom_qname(type) + '])', [], types[type]);
                    }
                }
                else if (key === '@') {
                    const attrs = config[key];
                    for (let name of Object.keys(attrs).reverse()) {
                        for (let val in attrs[name]) {
                            make_class(selector(prefix, path) + ':where([' + name + '=' + JSON.stringify(val) + '])', [], attrs[name][val]);
                        }
                    }
                }
                else if (key === '@media' || key === '@container' || key === '@supports') {
                    const media = config[key];
                    for (let query of Object.keys(media).reverse()) {
                        rules.push('}\n');
                        make_class(prefix, path, media[query]);
                        rules.push(`${key} ${query} {\n`);
                    }
                }
                else if (key === '@starting-style') {
                    const styles = config[key];
                    rules.push('}\n');
                    make_class(prefix, path, styles);
                    rules.push(`${key} {\n`);
                }
                else if (key[0] === '[' && key[key.length - 1] === ']') {
                    const attr = key.slice(1, -1);
                    const vals = config[key];
                    for (let val of Object.keys(vals).reverse()) {
                        make_class(selector(prefix, path) + ':where([' + attr + '=' + JSON.stringify(val) + '])', [], vals[val]);
                    }
                }
                else {
                    make_class(selector(prefix, path) + key, [], config[key]);
                }
            }
            if (props.length) {
                rules.push(`${selector(prefix, path)} {\n${props.reverse().join('')}}\n`);
            }
        };
        make_class('', [], config0);
        return rules.reverse().join('');
    }
    $.$mol_style_sheet = $mol_style_sheet;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * CSS in TS.
     * Statically typed CSS style sheets. Following samples show which CSS code are generated from TS code.
     * @see https://mol.hyoo.ru/#!section=docs/=xwq9q5_f966fg
     */
    function $mol_style_define(Component, config) {
        return $mol_style_attach(Component.name, $mol_style_sheet(Component, config));
    }
    $.$mol_style_define = $mol_style_define;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Scrolling pane.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_scroll_demo
         */
        class $mol_scroll extends $.$mol_scroll {
            scroll_top(next, cache) {
                const el = this.dom_node();
                if (next !== undefined && !cache)
                    el.scrollTop = next;
                return el.scrollTop;
            }
            scroll_left(next, cache) {
                const el = this.dom_node();
                if (next !== undefined && !cache)
                    el.scrollLeft = next;
                return el.scrollLeft;
            }
            event_scroll(next) {
                const el = this.dom_node();
                this.scroll_left(el.scrollLeft, 'cache');
                this.scroll_top(el.scrollTop, 'cache');
            }
            minimal_height() {
                return this.$.$mol_print.active() ? null : 0;
            }
            minimal_width() {
                return this.$.$mol_print.active() ? null : 0;
            }
        }
        __decorate([
            $mol_mem
        ], $mol_scroll.prototype, "scroll_top", null);
        __decorate([
            $mol_mem
        ], $mol_scroll.prototype, "scroll_left", null);
        $$.$mol_scroll = $mol_scroll;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { per, rem, px } = $mol_style_unit;
        $mol_style_define($mol_scroll, {
            display: 'grid',
            overflow: 'auto',
            flex: {
                direction: 'column',
                grow: 1,
                shrink: 1,
                // basis: 0,
            },
            outline: 'none',
            align: {
                self: 'stretch',
                items: 'flex-start',
            },
            boxSizing: 'border-box',
            willChange: 'scroll-position',
            scroll: {
                padding: ['2.5rem', 0],
            },
            maxHeight: per(100),
            maxWidth: per(100),
            webkitOverflowScrolling: 'touch',
            contain: 'content',
            '>': {
                $mol_view: {
                    // transform: 'translateZ(0)', // enforce gpu scroll in all agents
                    gridArea: '1/1',
                },
            },
            '::before': {
                display: 'none',
            },
            '::after': {
                display: 'none',
            },
            '::-webkit-scrollbar': {
                width: rem(.25),
                height: rem(.25),
            },
            '@media': {
                'print': {
                    overflow: 'hidden',
                    contain: 'none',
                    maxHeight: 'unset',
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";

;
	($.$mol_page) = class $mol_page extends ($.$mol_view) {
		tabindex(){
			return -1;
		}
		Logo(){
			return null;
		}
		title_content(){
			return [(this.Logo()), (this.title())];
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("h1");
			(obj.sub) = () => ((this.title_content()));
			return obj;
		}
		tools(){
			return [];
		}
		Tools(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.tools()));
			return obj;
		}
		head(){
			return [(this.Title()), (this.Tools())];
		}
		Head(){
			const obj = new this.$.$mol_view();
			(obj.minimal_height) = () => (64);
			(obj.dom_name) = () => ("header");
			(obj.sub) = () => ((this.head()));
			return obj;
		}
		body_scroll_top(next){
			return (this.Body().scroll_top(next));
		}
		body(){
			return [];
		}
		Body_content(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.body()));
			return obj;
		}
		body_content(){
			return [(this.Body_content())];
		}
		Body(){
			const obj = new this.$.$mol_scroll();
			(obj.sub) = () => ((this.body_content()));
			return obj;
		}
		foot(){
			return [];
		}
		Foot(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("footer");
			(obj.sub) = () => ((this.foot()));
			return obj;
		}
		dom_name(){
			return "article";
		}
		attr(){
			return {...(super.attr()), "tabIndex": (this.tabindex())};
		}
		sub(){
			return [
				(this.Head()), 
				(this.Body()), 
				(this.Foot())
			];
		}
	};
	($mol_mem(($.$mol_page.prototype), "Title"));
	($mol_mem(($.$mol_page.prototype), "Tools"));
	($mol_mem(($.$mol_page.prototype), "Head"));
	($mol_mem(($.$mol_page.prototype), "Body_content"));
	($mol_mem(($.$mol_page.prototype), "Body"));
	($mol_mem(($.$mol_page.prototype), "Foot"));


;
"use strict";
var $;
(function ($) {
    /** Plugin is component without its own DOM element, but instead uses the owner DOM element */
    class $mol_plugin extends $mol_view {
        dom_node_external(next) {
            return next ?? $mol_owning_get(this).host.dom_node();
        }
        render() {
            this.dom_node_actual();
        }
    }
    $.$mol_plugin = $mol_plugin;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { per, rem } = $mol_style_unit;
        const { hsla, blur } = $mol_style_func;
        $mol_style_define($mol_page, {
            display: 'flex',
            flex: {
                basis: 'auto',
                direction: 'column',
            },
            alignSelf: 'stretch',
            maxWidth: per(100),
            maxHeight: per(100),
            boxSizing: 'border-box',
            color: $mol_theme.text,
            ':focus': {
                outline: 'none',
            },
            Head: {
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'flex-end',
                flex: 'none',
                margin: 0,
                minHeight: rem(4),
                padding: $mol_gap.block,
                background: {
                    color: $mol_theme.card,
                },
                border: {
                    radius: $mol_gap.round,
                },
                box: {
                    shadow: [
                        [0, `-0.5rem`, `0.5rem`, `-0.5rem`, hsla(0, 0, 0, .25)],
                        [0, `0.5rem`, `0.5rem`, `-0.5rem`, hsla(0, 0, 0, .25)],
                    ],
                },
                '@media': {
                    'print': {
                        box: {
                            shadow: [[0, `1px`, 0, 0, hsla(0, 0, 0, .25)]],
                        },
                    },
                },
            },
            Title: {
                minHeight: rem(2),
                margin: 0,
                padding: $mol_gap.text,
                gap: $mol_gap.text,
                wordBreak: 'normal',
                textShadow: '0 0',
                font: {
                    size: 'inherit',
                    weight: 'normal',
                },
                flex: {
                    grow: 1,
                    shrink: 1,
                    basis: 'auto',
                },
            },
            Tools: {
                flex: {
                    basis: 'auto',
                    grow: 0,
                    shrink: 1,
                },
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                '@media': {
                    'print': {
                        display: 'none',
                    },
                },
            },
            Body: {
                flex: {
                    grow: 1000,
                    shrink: 1,
                    basis: per(100),
                },
            },
            Body_content: {
                padding: $mol_gap.block,
                minHeight: 0,
                minWidth: 0,
                flex: {
                    direction: 'column',
                    shrink: 1,
                    grow: 1,
                },
                justify: {
                    self: 'stretch',
                },
            },
            Foot: {
                display: 'flex',
                justifyContent: 'space-between',
                flex: 'none',
                margin: 0,
                background: {
                    color: $mol_theme.card,
                },
                border: {
                    radius: $mol_gap.round,
                },
                box: {
                    shadow: [
                        [0, `-0.5rem`, `0.5rem`, `-0.5rem`, hsla(0, 0, 0, .25)],
                        [0, `0.5rem`, `0.5rem`, `-0.5rem`, hsla(0, 0, 0, .25)],
                    ],
                },
                padding: $mol_gap.block,
                ':empty': {
                    display: 'none',
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_page) = class $eve_page extends ($.$mol_page) {};


;
	($.$eve_surface) = class $eve_surface extends ($.$mol_view) {
		colors(next){
			if(next !== undefined) return next;
			return null;
		}
		variant(next){
			if(next !== undefined) return next;
			return "solid";
		}
		interactive(next){
			if(next !== undefined) return next;
			return null;
		}
		size(next){
			if(next !== undefined) return next;
			return null;
		}
		state(next){
			if(next !== undefined) return next;
			return null;
		}
	};
	($mol_mem(($.$eve_surface.prototype), "colors"));
	($mol_mem(($.$eve_surface.prototype), "variant"));
	($mol_mem(($.$eve_surface.prototype), "interactive"));
	($mol_mem(($.$eve_surface.prototype), "size"));
	($mol_mem(($.$eve_surface.prototype), "state"));


;
"use strict";
var $;
(function ($) {
    /**
     * Цветовая математика палитры Eve.
     *
     * Все цвета живут в OKLCH и только при выводе в CSS приводятся к охвату sRGB.
     * Хрома никогда не задаётся руками: она берётся как доля от максимально
     * возможной для данного тона и светлоты, поэтому цвета остаются насыщенными
     * и перцептивно равномерными во всём круге тонов.
     */
    /** Белые чернила для контента поверх цветных заливок */
    $.$eve_palette_ink_light = { l: 1, c: 0, h: 0 };
    /** Почти чёрные чернила для контента поверх светлых заливок */
    $.$eve_palette_ink_dark = { l: 0.15, c: 0.012, h: 285 };
    /** Нейтральный серый токен состояния disabled */
    $.$eve_palette_neutral = { l: 0.55, c: 0, h: 0 };
    const deg = Math.PI / 180;
    const rad = 180 / Math.PI;
    function to_linear(val) {
        return val <= 0.04045 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
    }
    function from_linear(val) {
        return val <= 0.0031308 ? val * 12.92 : 1.055 * Math.pow(val, 1 / 2.4) - 0.055;
    }
    function $eve_palette_round(val, digits = 3) {
        const pow = Math.pow(10, digits);
        return Math.round(val * pow) / pow;
    }
    $.$eve_palette_round = $eve_palette_round;
    /** OKLCH -> sRGB (каналы 0..1, альфа 1) */
    function $eve_palette_oklch_rgb(col) {
        const h = col.h * deg;
        const a = col.c * Math.cos(h);
        const b = col.c * Math.sin(h);
        const l_ = col.l + 0.3963377774 * a + 0.2158037573 * b;
        const m_ = col.l - 0.1055613458 * a - 0.0638541728 * b;
        const s_ = col.l - 0.0894841775 * a - 1.2914855480 * b;
        const l = l_ * l_ * l_;
        const m = m_ * m_ * m_;
        const s = s_ * s_ * s_;
        const r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
        const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
        const bb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
        return {
            r: from_linear(r),
            g: from_linear(g),
            b: from_linear(bb),
            a: 1,
        };
    }
    $.$eve_palette_oklch_rgb = $eve_palette_oklch_rgb;
    /** sRGB (0..1) -> OKLCH */
    function $eve_palette_rgb_oklch(col) {
        const r = to_linear(col.r);
        const g = to_linear(col.g);
        const b = to_linear(col.b);
        const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
        const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
        const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
        const l_ = Math.cbrt(l);
        const m_ = Math.cbrt(m);
        const s_ = Math.cbrt(s);
        const L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
        const A = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
        const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;
        return {
            l: L,
            c: Math.sqrt(A * A + B * B),
            h: (Math.atan2(B, A) * rad + 360) % 360,
        };
    }
    $.$eve_palette_rgb_oklch = $eve_palette_rgb_oklch;
    /** Цвет помещается в охват sRGB */
    function $eve_palette_in_gamut(col) {
        const eps = 1e-4;
        return col.r >= -eps && col.r <= 1 + eps
            && col.g >= -eps && col.g <= 1 + eps
            && col.b >= -eps && col.b <= 1 + eps;
    }
    $.$eve_palette_in_gamut = $eve_palette_in_gamut;
    /**
     * Приведение к охвату sRGB снижением хромы: тон и светлота сохраняются,
     * поэтому ряд тонов остаётся ровным и ничего не «выгорает» в серый.
     */
    function $eve_palette_clip(col) {
        if (col.l <= 0)
            return { l: 0, c: 0, h: col.h };
        if (col.l >= 1)
            return { l: 1, c: 0, h: col.h };
        if ($eve_palette_in_gamut($eve_palette_oklch_rgb(col)))
            return col;
        let low = 0;
        let high = col.c;
        for (let i = 0; i < 24; ++i) {
            const mid = (low + high) / 2;
            if ($eve_palette_in_gamut($eve_palette_oklch_rgb({ l: col.l, c: mid, h: col.h }))) {
                low = mid;
            }
            else {
                high = mid;
            }
        }
        return { l: col.l, c: low, h: col.h };
    }
    $.$eve_palette_clip = $eve_palette_clip;
    /** Максимальная хрома для заданных светлоты и тона внутри охвата sRGB */
    function $eve_palette_chroma_max(col) {
        if (col.l <= 0 || col.l >= 1)
            return 0;
        const hi_test = { l: col.l, c: 0.6, h: col.h };
        if ($eve_palette_in_gamut($eve_palette_oklch_rgb(hi_test)))
            return 0.6;
        let low = 0;
        let high = 0.6;
        for (let i = 0; i < 24; ++i) {
            const mid = (low + high) / 2;
            if ($eve_palette_in_gamut($eve_palette_oklch_rgb({ l: col.l, c: mid, h: col.h }))) {
                low = mid;
            }
            else {
                high = mid;
            }
        }
        return low;
    }
    $.$eve_palette_chroma_max = $eve_palette_chroma_max;
    /**
     * Тон палитры: светлота + доля от максимально возможной хромы.
     * sat = 1 даёт самый насыщенный доступный цвет, sat = 0.3 приглушённый.
     */
    function $eve_palette_tone(h, l, sat) {
        const chroma = $eve_palette_chroma_max({ l: l, c: 0, h: h }) * sat;
        return $eve_palette_clip({ l: l, c: chroma, h: h });
    }
    $.$eve_palette_tone = $eve_palette_tone;
    /** Нормализация тона в диапазон 0..360 */
    function $eve_palette_hue_norm(h) {
        return (h % 360 + 360) % 360;
    }
    $.$eve_palette_hue_norm = $eve_palette_hue_norm;
    /** Запись цвета в CSS: oklch(L% C Hdeg) или с альфой */
    function $eve_palette_css(col, alpha = 1) {
        const l = $eve_palette_round(col.l * 100, 2);
        const c = $eve_palette_round(col.c, 4);
        const h = $eve_palette_round($eve_palette_hue_norm(col.h), 2);
        const a = $eve_palette_round(alpha, 3);
        const base = `oklch(${l}% ${c} ${h}deg)`;
        return a >= 1 ? base : `oklch(${l}% ${c} ${h}deg / ${a})`;
    }
    $.$eve_palette_css = $eve_palette_css;
    /** Наложение цвета с альфой поверх подложки (как это делает браузер) */
    function $eve_palette_over(fore, back) {
        const a = fore.a;
        return {
            r: fore.r * a + back.r * (1 - a),
            g: fore.g * a + back.g * (1 - a),
            b: fore.b * a + back.b * (1 - a),
            a: 1,
        };
    }
    $.$eve_palette_over = $eve_palette_over;
    /** Относительная светимость WCAG */
    function $eve_palette_luma(col) {
        return 0.2126 * to_linear(col.r)
            + 0.7152 * to_linear(col.g)
            + 0.0722 * to_linear(col.b);
    }
    $.$eve_palette_luma = $eve_palette_luma;
    /** Контраст WCAG: 1..21 */
    function $eve_palette_contrast(a, b) {
        const la = $eve_palette_luma(a);
        const lb = $eve_palette_luma(b);
        const hi = Math.max(la, lb) + 0.05;
        const low = Math.min(la, lb) + 0.05;
        return hi / low;
    }
    $.$eve_palette_contrast = $eve_palette_contrast;
    /**
     * Выбор чернил для контента поверх заливки: берутся белые или почти чёрные
     * в зависимости от того, что даёт больший контраст.
     */
    function $eve_palette_readable_on(bg) {
        const light = $eve_palette_contrast($eve_palette_oklch_rgb($.$eve_palette_ink_light), bg);
        const dark = $eve_palette_contrast($eve_palette_oklch_rgb($.$eve_palette_ink_dark), bg);
        return light >= dark ? $.$eve_palette_ink_light : $.$eve_palette_ink_dark;
    }
    $.$eve_palette_readable_on = $eve_palette_readable_on;
    function $eve_palette_rgb_css(col) {
        const r = $eve_palette_round(col.r * 255);
        const g = $eve_palette_round(col.g * 255);
        const b = $eve_palette_round(col.b * 255);
        return `rgb(${r} ${g} ${b})`;
    }
    $.$eve_palette_rgb_css = $eve_palette_rgb_css;
    /** Порядок ступеней растяжки */
    $.$eve_palette_step_names = [
        '050', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950',
    ];
    /** Шкала растяжки: имя ступени -> светлота */
    $.$eve_palette_steps = {
        '050': 0.97,
        '100': 0.93,
        '200': 0.86,
        '300': 0.77,
        '400': 0.68,
        '500': 0.58,
        '600': 0.49,
        '700': 0.40,
        '800': 0.31,
        '900': 0.22,
        '950': 0.15,
    };
    /**
     * Полная растяжка тона: светлота идёт по шагам шкалы, а хрома следует
     * куполообразной кривой с пиком в середине, как у естественных палитр.
     */
    function $eve_palette_ramp(h, sat, peak_l = 0.58) {
        const ramp = {};
        for (const key of $.$eve_palette_step_names) {
            const l = $.$eve_palette_steps[key];
            const dist = (l - peak_l) / 0.5;
            const curve = Math.max(0.15, 1 - 0.6 * dist * dist);
            ramp[key] = $eve_palette_tone(h, l, sat * curve);
        }
        return ramp;
    }
    $.$eve_palette_ramp = $eve_palette_ramp;
    /**
     * Генератор токенов темы Eve.
     *
     * Все значения токенов поверхностей считаются математикой палитры,
     * а не перечисляются руками. Грамматика имён токенов живёт здесь же,
     * поэтому генератор и потребители не могут разойтись.
     */
    // ===============================
    // Грамматика осей
    // ===============================
    $.$eve_palette_colors = [
        'primary',
        'secondary',
        'tertiary',
        'danger',
        'warning',
        'success',
        'info',
        'lowest',
        'low',
        'medium',
        'high',
        'highest',
    ];
    $.$eve_palette_levels = [
        'lowest', 'low', 'medium', 'high', 'highest',
    ];
    $.$eve_palette_variants = [
        'solid', 'outline', 'soft', 'ghost', 'text',
    ];
    $.$eve_palette_parts = [
        'bg', 'text', 'border',
    ];
    $.$eve_palette_states = [
        'enabled', 'hovered', 'pressed', 'selected', 'disabled', 'loading',
    ];
    // ===============================
    // Грамматика имён токенов
    // ===============================
    /** --eve_surface_{color}_{variant}_{part}_{state} */
    function $eve_palette_token(color, variant, part, state = 'enabled') {
        return `--eve_surface_${color}_${variant}_${part}_${state}`;
    }
    $.$eve_palette_token = $eve_palette_token;
    function $eve_palette_token_hue(color) {
        return `--eve_surface_${color}_hue`;
    }
    $.$eve_palette_token_hue = $eve_palette_token_hue;
    function $eve_palette_token_size(size, property) {
        return `--eve_surface_size_${size}_${property}`;
    }
    $.$eve_palette_token_size = $eve_palette_token_size;
    function $eve_palette_token_radius(size) {
        return `--eve_surface_radius_${size}`;
    }
    $.$eve_palette_token_radius = $eve_palette_token_radius;
    function $eve_palette_token_border(size) {
        return size
            ? $eve_palette_token_size(size, 'border')
            : '--eve_surface_border_width';
    }
    $.$eve_palette_token_border = $eve_palette_token_border;
    function $eve_palette_token_property(property) {
        return `--eve_surface_${property}`;
    }
    $.$eve_palette_token_property = $eve_palette_token_property;
    // ===============================
    // Пресеты тем
    // ===============================
    /** Классическая тема мол: прохладный сине-серый фон, синие контролы */
    $.$eve_palette_theme_dark = {
        name: 'mol_dark',
        title: '$mol dark',
        names: ['$mol_theme_dark', '$eve_theme_mol_dark'],
        root: true,
        mode: 'dark',
        hue: 281,
        spread: 70,
        sat: 1,
        neutral_hue: 282,
        neutral_sat: 0.30,
        back_l: 0.20,
        radius_ratio: 4,
    };
    $.$eve_palette_theme_light = {
        name: 'mol_light',
        title: '$mol light',
        names: ['$mol_theme_light', '$eve_theme_mol_light'],
        mode: 'light',
        hue: 281,
        spread: 70,
        sat: 1,
        neutral_hue: 282,
        neutral_sat: 0.10,
        back_l: 0.95,
        radius_ratio: 4,
    };
    /** Vercel Geist: почти чистые нейтрали, холодный акцент */
    $.$eve_palette_theme_geist_dark = {
        name: 'geist_dark',
        title: 'Vercel Geist dark',
        names: ['$eve_theme_geist_dark'],
        mode: 'dark',
        hue: 258,
        spread: 55,
        sat: 1,
        neutral_hue: 260,
        neutral_sat: 0.04,
        back_l: 0.02,
        radius_ratio: 6,
    };
    $.$eve_palette_theme_geist_light = {
        name: 'geist_light',
        title: 'Vercel Geist light',
        names: ['$eve_theme_geist_light'],
        mode: 'light',
        hue: 258,
        spread: 55,
        sat: 1,
        neutral_hue: 260,
        neutral_sat: 0.04,
        back_l: 1,
        radius_ratio: 6,
    };
    /** Gruvbox: тёплые приглушённые цвета ретро-терминала */
    $.$eve_palette_theme_gruvbox_dark = {
        name: 'gruvbox_dark',
        title: 'Gruvbox dark',
        names: ['$eve_theme_gruvbox_dark'],
        mode: 'dark',
        hue: 46,
        spread: 45,
        sat: 0.8,
        neutral_hue: 90,
        neutral_sat: 0.12,
        back_l: 0.277,
        radius_ratio: 4,
    };
    $.$eve_palette_theme_gruvbox_light = {
        name: 'gruvbox_light',
        title: 'Gruvbox light',
        names: ['$eve_theme_gruvbox_light'],
        mode: 'light',
        hue: 46,
        spread: 45,
        sat: 0.8,
        neutral_hue: 90,
        neutral_sat: 0.35,
        back_l: 0.94,
        radius_ratio: 4,
    };
    /** Wildberries (Default): фиолетовый бренд #a73afd (H 304.6) + оранжевый secondary #ff8533 (H 50.1), нейтраль MO #18181b/#242429 */
    $.$eve_palette_theme_wb_dark = {
        name: 'wb_dark',
        title: 'Wildberries dark',
        names: ['$eve_theme_wb_dark'],
        mode: 'dark',
        hue: 304.6,
        spread: 105.4,
        sat: 0.9,
        neutral_hue: 286,
        neutral_sat: 0.055,
        back_l: 0.21,
        radius_ratio: 5,
    };
    /** Wildberries (Default): фиолетовый бренд #a73afd (H 304.6) + оранжевый secondary #ff8533 (H 50.1), нейтраль MO #ffffff/#f6f6f9 */
    $.$eve_palette_theme_wb_light = {
        name: 'wb_light',
        title: 'Wildberries light',
        names: ['$eve_theme_wb_light'],
        mode: 'light',
        hue: 304.6,
        spread: 105.4,
        sat: 1,
        neutral_hue: 286,
        neutral_sat: 0.35,
        back_l: 1,
        radius_ratio: 5,
    };
    /** VK: синий акцент, нейтральный фон */
    $.$eve_palette_theme_vk_dark = {
        name: 'vk_dark',
        title: 'VK dark',
        names: ['$eve_theme_vk_dark'],
        mode: 'dark',
        hue: 258,
        spread: 60,
        sat: 1,
        neutral_hue: 260,
        neutral_sat: 0.05,
        back_l: 0.214,
        radius_ratio: 5,
    };
    $.$eve_palette_theme_vk_light = {
        name: 'vk_light',
        title: 'VK light',
        names: ['$eve_theme_vk_light'],
        mode: 'light',
        hue: 258,
        spread: 60,
        sat: 1,
        neutral_hue: 260,
        neutral_sat: 0.05,
        back_l: 0.946,
        radius_ratio: 5,
    };
    /** Все пресеты в порядке применения: корневая тема первой */
    $.$eve_palette_theme_presets = [
        $.$eve_palette_theme_dark,
        $.$eve_palette_theme_light,
        $.$eve_palette_theme_geist_dark,
        $.$eve_palette_theme_geist_light,
        $.$eve_palette_theme_gruvbox_dark,
        $.$eve_palette_theme_gruvbox_light,
        $.$eve_palette_theme_wb_dark,
        $.$eve_palette_theme_wb_light,
        $.$eve_palette_theme_vk_dark,
        $.$eve_palette_theme_vk_light,
    ];
    const sizes = {
        xs: { padding: '0.5rem', height: '1.75rem', font: '0.75rem', border: '1px' },
        s: { padding: '0.75rem', height: '2rem', font: '0.875rem', border: '1px' },
        m: { padding: '1rem', height: '2.5rem', font: '1rem', border: '1px' },
        l: { padding: '1.25rem', height: '3rem', font: '1.125rem', border: '1px' },
        xl: { padding: '1.5rem', height: '3.5rem', font: '1.25rem', border: '1px' },
    };
    const animations = {
        'slide': ['0.3s', 'ease-out'],
        'fade': ['0.3s', 'ease-out'],
        'scale': ['0.3s', 'ease-out'],
    };
    /** Селекторы применения темы: атрибут на узле и его наследование */
    function theme_selectors(theme) {
        const parts = [];
        if (theme.root)
            parts.push(':root');
        for (const name of theme.names) {
            parts.push(`[mol_theme="${name}"]`);
            parts.push(`:where( [mol_theme="${name}"] ) [mol_theme]`);
        }
        return parts.join(', ');
    }
    // ===============================
    // Формулы значений
    // ===============================
    function hue(theme, color) {
        switch (color) {
            case 'primary': return theme.hue;
            case 'secondary': return theme.hue + theme.spread;
            case 'tertiary': return theme.hue - theme.spread;
            case 'danger': return 27;
            case 'warning': return 80;
            case 'success': return 152;
            case 'info': return 245;
            default: return theme.hue;
        }
    }
    function is_level(color) {
        return $.$eve_palette_levels.indexOf(color) >= 0;
    }
    /**
     * Все токены темы. Значения вычисляются по небольшому числу формул:
     * заливки, отмывки и чернила выводятся из тонов палитры и правил
     * прозрачности, поэтому настройка одного параметра перекрашивает всё.
     */
    function $eve_palette_theme_vars(theme) {
        const dark = theme.mode === 'dark';
        const vars = {};
        // Фон страницы и его тонированный нейтральный
        const back_l = theme.back_l;
        const back = $eve_palette_tone(theme.neutral_hue, back_l, theme.neutral_sat);
        // Уровни поверхности — лестница вокруг фона
        const level_shift = dark
            ? { lowest: -0.03, low: 0.02, medium: 0.06, high: 0.11, highest: 0.15 }
            : { lowest: 0.02, low: -0.02, medium: -0.06, high: -0.10, highest: -0.14 };
        const level_l = {};
        let level_name;
        for (level_name in level_shift) {
            level_l[level_name] = Math.min(1, Math.max(0, back_l + level_shift[level_name]));
        }
        // Правила прозрачности: отмывки состояний вместо дискретных серых.
        // Выбранность — устойчивое состояние: её отмывки постоянные и сильнее
        // наведения, но мягче нажатия.
        const wash = dark
            ? {
                hover: 0.10, press: 0.25,
                selected: 0.16, selected_soft: 0.08,
                soft: 0.18, soft_hover: 0.28, soft_selected: 0.34, soft_press: 0.40,
            }
            : {
                hover: 0.08, press: 0.18,
                selected: 0.12, selected_soft: 0.06,
                soft: 0.12, soft_hover: 0.18, soft_selected: 0.24, soft_press: 0.28,
            };
        // Подложка страницы в RGB — база для расчёта контраста отмывок
        const back_rgb = $eve_palette_oklch_rgb(back);
        // Предпочтительные светлоты контента по состояниям
        const prefer = {
            enabled: dark ? 0.82 : 0.30,
            hovered: dark ? 0.88 : 0.25,
            pressed: dark ? 0.76 : 0.36,
            selected: dark ? 0.79 : 0.33,
            disabled: dark ? 0.55 : 0.62,
            loading: dark ? 0.82 : 0.30,
        };
        // Контентный тон: светлота шагает в сторону от подложки, пока
        // контраст не достигнет целевого значения. Так темы с разным фоном
        // (включая светлый Gruvbox и чёрный Geist) гарантированно читаемы.
        const content_tone = (h, sat_ratio, bg, state) => {
            const sat = sat_ratio * theme.sat;
            const bg_l = $eve_palette_rgb_oklch({ ...bg, a: 1 }).l;
            const step = prefer[state] >= bg_l ? 0.01 : -0.01;
            let l = prefer[state];
            for (let i = 0; i < 24; ++i) {
                const col = $eve_palette_tone(h, l, sat);
                if ($eve_palette_contrast($eve_palette_oklch_rgb(col), bg) >= 4.6)
                    return col;
                l += step;
            }
            return $eve_palette_tone(h, l, sat);
        };
        // Приглушённый контент состояния disabled
        const muted = (h) => $eve_palette_tone(h, dark ? 0.55 : 0.62, 0.12 * theme.sat);
        // Наложение тона с альфой поверх фона страницы
        const over_back = (col, alpha) => alpha
            ? $eve_palette_over({ ...$eve_palette_oklch_rgb(col), a: alpha }, back_rgb)
            : back_rgb;
        const set = (color, variant, part, state, value) => {
            vars[$eve_palette_token(color, variant, part, state)] = value;
        };
        const transparent = 'transparent';
        // Гарантия AA: заливка сдвигается по светлоте, пока пара чернил
        // к ней не даст контраст 4.5 и выше
        const safe_bg = (bg, state) => {
            let best = bg;
            if (state === 'disabled')
                return best;
            for (let i = 0; i < 16; ++i) {
                const ink = $eve_palette_readable_on($eve_palette_oklch_rgb(best));
                const ratio = $eve_palette_contrast($eve_palette_oklch_rgb(ink), $eve_palette_oklch_rgb(best));
                if (ratio >= 4.5)
                    return best;
                best = { ...best, l: best.l + (dark ? -0.01 : 0.01) };
            }
            return best;
        };
        const solid_bg_of = (h, l, sat, state) => {
            const sat_final = sat * theme.sat;
            switch (state) {
                case 'hovered': return safe_bg($eve_palette_tone(h, l + (dark ? 0.04 : -0.04), sat_final), state);
                case 'pressed': return safe_bg($eve_palette_tone(h, l + (dark ? -0.06 : -0.09), sat_final), state);
                case 'selected': return safe_bg($eve_palette_tone(h, l + (dark ? -0.03 : -0.05), sat_final), state);
                case 'disabled': return $eve_palette_tone(h, dark ? 0.32 : 0.86, sat_final * 0.25);
                default: return safe_bg($eve_palette_tone(h, l, sat_final), state);
            }
        };
        const ink_on = (bg, state) => {
            if (state === 'disabled')
                return $.$eve_palette_neutral;
            return $eve_palette_readable_on($eve_palette_oklch_rgb(bg));
        };
        for (const color of $.$eve_palette_colors) {
            const level = is_level(color) ? color : null;
            const h = level ? theme.neutral_hue : hue(theme, color);
            // Светлота и насыщенность роли
            const main_l = level
                ? level_l[level]
                : (dark ? 0.57 : 0.52);
            const main_sat = level ? theme.neutral_sat : 1;
            // ===============================
            // solid: плотная заливка, контрастные чернила
            // ===============================
            const solid_bg = {
                enabled: solid_bg_of(h, main_l, main_sat, 'enabled'),
                hovered: solid_bg_of(h, main_l, main_sat, 'hovered'),
                pressed: solid_bg_of(h, main_l, main_sat, 'pressed'),
                selected: solid_bg_of(h, main_l, main_sat, 'selected'),
                disabled: solid_bg_of(h, main_l, main_sat, 'disabled'),
                loading: solid_bg_of(h, main_l, main_sat, 'loading'),
            };
            for (const state of $.$eve_palette_states) {
                set(color, 'solid', 'bg', state, $eve_palette_css(solid_bg[state]));
                set(color, 'solid', 'text', state, $eve_palette_css(ink_on(solid_bg[state], state)));
                set(color, 'solid', 'border', state, transparent);
            }
            // ===============================
            // soft: тонированная отмывка и цветной текст
            // ===============================
            const soft_alpha = {
                enabled: wash.soft,
                hovered: wash.soft_hover,
                pressed: wash.soft_press,
                selected: wash.soft_selected,
                disabled: wash.soft * 0.35,
                loading: wash.soft,
            };
            // Текст подбирается против самого плотного состояния отмывки
            const main = $eve_palette_tone(h, main_l, main_sat * theme.sat);
            const soft_text = content_tone(h, level ? 0.35 : 0.85, over_back(main, wash.soft_press), 'enabled');
            for (const state of $.$eve_palette_states) {
                const text = state === 'disabled'
                    ? muted(h)
                    : soft_text;
                set(color, 'soft', 'bg', state, $eve_palette_css(main, soft_alpha[state]));
                set(color, 'soft', 'text', state, $eve_palette_css(text));
                set(color, 'soft', 'border', state, transparent);
            }
            // ===============================
            // outline: прозрачно, обводка и текст цветом роли
            // ===============================
            for (const state of $.$eve_palette_states) {
                const bg_alpha = state === 'hovered'
                    ? wash.hover
                    : state === 'pressed' ? wash.press
                        : state === 'selected' ? wash.selected_soft : 0;
                const text = state === 'disabled'
                    ? muted(h)
                    : content_tone(h, level ? 0.35 : 0.9, over_back(main, bg_alpha), state);
                // У выбранности обводка усиливается: чистый плотный тон роли
                // вместо смягчённого контентного, плюс мягкая подложка сверху прозрачного
                const border = state === 'selected' ? main : text;
                set(color, 'outline', 'bg', state, bg_alpha ? $eve_palette_css(main, bg_alpha) : transparent);
                set(color, 'outline', 'text', state, $eve_palette_css(text));
                set(color, 'outline', 'border', state, $eve_palette_css(border));
            }
            // ===============================
            // ghost: отмывки состояний, как у контентных элементов
            // ===============================
            for (const state of $.$eve_palette_states) {
                const bg_alpha = state === 'hovered'
                    ? wash.hover
                    : state === 'pressed' ? wash.press
                        : state === 'selected' ? wash.selected : 0;
                const text = state === 'disabled'
                    ? muted(h)
                    : content_tone(h, level ? 0.35 : 0.9, over_back(main, bg_alpha), state);
                // Выбранность ghost — заметная устойчивая отмывка
                set(color, 'ghost', 'bg', state, bg_alpha ? $eve_palette_css(main, bg_alpha) : transparent);
                set(color, 'ghost', 'text', state, $eve_palette_css(text));
                set(color, 'ghost', 'border', state, transparent);
            }
            // ===============================
            // text: только контент, фон прозрачен всегда
            // ===============================
            for (const state of $.$eve_palette_states) {
                const text = state === 'disabled'
                    ? muted(h)
                    // Выбранность текстового варианта живёт только контентом: хрома полнее
                    : content_tone(h, level ? (state === 'selected' ? 0.45 : 0.35) : (state === 'selected' ? 1 : 0.9), back_rgb, state);
                set(color, 'text', 'bg', state, transparent);
                set(color, 'text', 'text', state, $eve_palette_css(text));
                set(color, 'text', 'border', state, transparent);
            }
            vars[$eve_palette_token_hue(color)] = `${$eve_palette_round($eve_palette_hue_norm(h), 2)}deg`;
        }
        // ===============================
        // Общие токены
        // ===============================
        vars['--eve_theme_hue'] = `${$eve_palette_round($eve_palette_hue_norm(theme.hue), 2)}deg`;
        vars['--eve_surface_accent_hue'] = `${$eve_palette_round($eve_palette_hue_norm(theme.hue + 180), 2)}deg`;
        vars['--eve_surface_back'] = $eve_palette_css(back);
        vars[$eve_palette_token_property('border_width')] = '1px';
        vars[$eve_palette_token_property('transition_duration')] = '0.3s';
        vars[$eve_palette_token_property('transition_easing')] = 'ease-out';
        let size;
        for (size in sizes) {
            const preset = sizes[size];
            vars[$eve_palette_token_size(size, 'padding')] = preset.padding;
            vars[$eve_palette_token_size(size, 'height')] = preset.height;
            vars[$eve_palette_token_size(size, 'font')] = preset.font;
            vars[$eve_palette_token_size(size, 'border')] = preset.border;
            vars[$eve_palette_token_radius(size)] = `calc(var(${$eve_palette_token_size(size, 'height')}) / ${theme.radius_ratio ?? 4})`;
        }
        let anim;
        for (anim in animations) {
            const [duration, easing] = animations[anim];
            vars[`--eve_a_${anim}_duration`] = duration;
            vars[`--eve_a_${anim}_timing_func`] = easing;
        }
        return vars;
    }
    $.$eve_palette_theme_vars = $eve_palette_theme_vars;
    /** Текст CSS со всеми темами. Корневая тема идёт первой и работает по умолчанию */
    function $eve_palette_theme_css(themes = $.$eve_palette_theme_presets) {
        return themes.map(theme => {
            const vars = $eve_palette_theme_vars(theme);
            const names = Object.keys(vars).sort();
            const body = names.map(name => `\t${name}: ${vars[name]};`).join('\n');
            return `${theme_selectors(theme)} {\n${body}\n}`;
        }).join('\n\n');
    }
    $.$eve_palette_theme_css = $eve_palette_theme_css;
    $mol_style_attach('eve/palette/theme.css', $eve_palette_theme_css());
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $$.$eve_selection_attr = "[eve_selected]";
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_surface extends $.$eve_surface {
            /**
             * Foundations: basic state modifiers
             */
            static STATE_MODIFIERS = [
                'enabled',
                'hovered',
                'pressed',
                'selected',
                'disabled',
                'loading'
            ];
            // ===============================
            // Foundations: colors palette
            // ===============================
            /**
             * Foundations: brand colors
             */
            static COLORS_BRAND = [
                'primary',
                'secondary',
                'tertiary',
                'danger',
                'warning',
                'success',
                'info',
            ];
            /**
             * Foundations: surface levels
             */
            static COLORS_SURFACE_LEVELS = [
                'lowest',
                'low',
                'medium',
                'high',
                'highest'
            ];
            /**
             * Foundations: all colors
             */
            static COLORS = [
                ...$eve_surface.COLORS_BRAND,
                ...$eve_surface.COLORS_SURFACE_LEVELS
            ];
            // ===============================
            /**
             * Foundations: sizes presets
             */
            static SIZES = [
                'xs',
                's',
                'm',
                'l',
                'xl'
            ];
            /**
             * Foundations: appearances palette
             */
            static VARIANTS = [
                'solid',
                'outline',
                'soft', // antd 'filled' аналог. soft - куда более понятно. Мягкий background, немного прозрачная поверхность
                'ghost', // transparent enabled, но при hover и pressed что-то вроде soft
                'text' // всегда прозрачный фон, только цветной текст (как antd text button)
            ];
            // ===============================
            // Возможно в выгрузке тогда и мапки с дефолтами надо будет делать
            attr() {
                const fqnPrefix = 'eve_surface_';
                const attrs = {
                    ...super.attr(),
                    [`${fqnPrefix}color`]: this.colors(),
                    [`${fqnPrefix}interactive`]: this.interactive(),
                    [`${fqnPrefix}size`]: this.size(),
                    [`${fqnPrefix}variant`]: this.variant(),
                    [`${fqnPrefix}state`]: this.state(),
                };
                return attrs;
            }
            state(next) {
                return next;
            }
            colors(next) {
                return next;
            }
            variant(next) {
                return next ?? 'solid';
            }
            /**
             * Whether the surface is interactive. If true, the surface will be visually clickable and will have a hover & pressed states.
             */
            interactive(next) {
                return next;
            }
            // Возможно это будет лучше вынести в какой-нибудь компонент Controls,
            // но пока не видно нужды в его выделении. 
            size(next) {
                return next;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_surface.prototype, "state", null);
        __decorate([
            $mol_mem
        ], $eve_surface.prototype, "colors", null);
        __decorate([
            $mol_mem
        ], $eve_surface.prototype, "variant", null);
        __decorate([
            $mol_mem
        ], $eve_surface.prototype, "interactive", null);
        __decorate([
            $mol_mem
        ], $eve_surface.prototype, "size", null);
        $$.$eve_surface = $eve_surface;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        /**
         * Surface styling system using CSS custom properties from theme.css
         *
         * Theme variables follow the pattern:
         * --eve_surface_{color}_{variant}_{part}_{modifier}
         *
         * Examples:
         * - --eve_surface_primary_solid_bg_enabled
         * - --eve_surface_primary_solid_bg_hovered
         * - --eve_surface_primary_solid_text_disabled
         */
        /** Design system token prefix */
        const TOKEN_PREFIX = '--eve_';
        /**
         * Generate token name for any design system component
         * @param component - Component namespace (e.g., 'surface', 'button')
         * @param color - Color name (e.g., 'primary', 'danger')
         * @param variant - Variant name (e.g., 'solid', 'outline')
         * @param part - Part name (e.g., 'bg', 'text', 'border')
         * @param modifier - State modifier (e.g., 'enabled', 'hovered', 'pressed', 'disabled')
         * @returns Token name string
         */
        function get_token(component, color, variant, part, modifier = 'enabled') {
            return `${TOKEN_PREFIX}${component}_${color}_${variant}_${part}_${modifier}`;
        }
        $$.get_token = get_token;
        /**
         * Generate surface token name (shorthand for getToken with component='surface')
         * @param color - Color name (e.g., 'primary', 'danger')
         * @param variant - Variant name (e.g., 'solid', 'outline')
         * @param part - Part name (e.g., 'bg', 'text')
         * @param modifier - State modifier (default: 'enabled')
         * @returns Surface token name string
         */
        function $eve_surface_get_token_surface(color, variant, part, modifier = 'enabled') {
            return $eve_palette_token(color, variant, part, modifier);
        }
        $$.$eve_surface_get_token_surface = $eve_surface_get_token_surface;
        /**
         * Generate surface level token name with variant support
         * Now supports all variants: solid, soft, outline, ghost
         * @param level - Level name (e.g., 'lowest', 'low', 'medium')
         * @param variant - Variant name (default: 'solid')
         * @param part - Part name (default: 'bg')
         * @param modifier - State modifier (default: 'enabled')
         * @returns Surface level token name string
         */
        function $eve_surface_get_token_surface_level(level, variant = 'solid', part = 'bg', modifier = 'enabled') {
            return $eve_surface_get_token_surface(level, variant, part, modifier);
        }
        $$.$eve_surface_get_token_surface_level = $eve_surface_get_token_surface_level;
        /**
         * Generate var(...) wrapped surface level token
         * @param level - Level name (e.g., 'lowest', 'low', 'medium')
         * @param variant - Variant name (default: 'solid')
         * @param part - Part name (default: 'bg')
         * @param modifier - State modifier (default: 'enabled')
         * @returns var(...) wrapped token
         */
        function $eve_surface_get_token_surface_level_var(level, variant = 'solid', part = 'bg', modifier = 'enabled') {
            return var_token($eve_surface_get_token_surface_level(level, variant, part, modifier));
        }
        $$.$eve_surface_get_token_surface_level_var = $eve_surface_get_token_surface_level_var;
        /**
         * Generate size token name
         * @param size - Size name (e.g., 'xs', 's', 'm', 'l', 'xl')
         * @param property - Property name (e.g., 'height', 'padding', 'font')
         */
        function get_token_size(size, property) {
            return $eve_palette_token_size(size, property);
        }
        $$.get_token_size = get_token_size;
        /**
         * Generate radius token name
         * @param size - Size name (e.g., 'xs', 'sm', 'md')
         */
        function get_token_radius(size) {
            return $eve_palette_token_radius(size);
        }
        $$.get_token_radius = get_token_radius;
        /**
         * Generate border-width token name for specific size
         * Falls back to generic border_width if size not provided
         * @param size - Size name (e.g., 'xs', 'sm', 'md')
         */
        function get_token_border(size) {
            return $eve_palette_token_border(size);
        }
        $$.get_token_border = get_token_border;
        /**
         * Generate generic surface token (for border, transition, etc.)
         * @param property - Property name (e.g., 'border_width', 'transition_duration')
         */
        function get_token_surface_property(property) {
            return $eve_palette_token_property(property);
        }
        $$.get_token_surface_property = get_token_surface_property;
        /**
         * Wrap token in CSS var() with optional fallback
         */
        function var_token(token, fallback) {
            return fallback ? `var(${token}, ${fallback})` : `var(${token})`;
        }
        $$.var_token = var_token;
        // Состояние selected устойчиво живёт на атрибуте выбора, как в selection
        const selected_marker = ':is(' + $eve_selection_attr + ')';
        // Выключенный вид: нативный флаг и атрибут доступности стилизуются одинаково
        const off_marker = ':is(:disabled, [aria-disabled="true"])';
        // Helper to generate color + variant + state styles
        function generate_surface_styles() {
            const colors = $eve_surface.COLORS;
            const variants = $eve_surface.VARIANTS;
            const states = $eve_surface.STATE_MODIFIERS;
            const colorStyles = {};
            for (const color of colors) {
                // All colors (brand + surface levels) now support all variants!
                const variant_styles = {};
                for (const variant of variants) {
                    const state_styles = {};
                    for (const state of states) {
                        if (state === 'enabled') {
                            // Enabled is the base state, handled outside
                            continue;
                        }
                        const bg_token = $eve_surface_get_token_surface(color, variant, 'bg', state);
                        const text_token = $eve_surface_get_token_surface(color, variant, 'text', state);
                        const base_bg_token = $eve_surface_get_token_surface(color, variant, 'bg', 'enabled');
                        const base_text_token = $eve_surface_get_token_surface(color, variant, 'text', 'enabled');
                        const style = {
                            background: {
                                color: var_token(bg_token, var_token(base_bg_token)),
                            },
                            color: var_token(text_token, var_token(base_text_token)),
                        };
                        // Only outline variant gets border color change in states
                        if (variant === 'outline') {
                            // Border uses solid variant bg color (base color)
                            const border_token = $eve_surface_get_token_surface(color, 'solid', 'bg', state);
                            const base_border_token = $eve_surface_get_token_surface(color, 'solid', 'bg', 'enabled');
                            style.border = {
                                color: var_token(border_token, var_token(base_border_token)),
                            };
                        }
                        // Note: other variants inherit border: none from base styles
                        state_styles[state] = style;
                    }
                    const bg_token = $eve_surface_get_token_surface(color, variant, 'bg', 'enabled');
                    const text_token = $eve_surface_get_token_surface(color, variant, 'text', 'enabled');
                    const base_styles = {
                        background: {
                            color: var_token(bg_token),
                        },
                        color: var_token(text_token),
                    };
                    // Only outline variant gets border, others have none
                    if (variant === 'outline') {
                        // Border uses solid variant bg color (base color)
                        const border_token = $eve_surface_get_token_surface(color, 'solid', 'bg', 'enabled');
                        base_styles.border = {
                            width: var_token(get_token_border()), // Will be overridden by size-specific border
                            style: 'solid',
                            color: var_token(border_token),
                        };
                    }
                    else {
                        // Explicitly set border to none for other variants
                        base_styles.border = 'none';
                    }
                    const selected_style = state_styles['selected'] || {};
                    const disabled_style = state_styles['disabled'] || {};
                    // У outline выбранность усиливает обводку: чистый тон роли
                    // и удвоенный вес штриха тенью, чтобы не сдвигать геометрию
                    const border_selected_token = $eve_surface_get_token_surface(color, 'outline', 'border', 'selected');
                    const selected_extra = variant === 'outline' ? {
                        border: {
                            color: var_token(border_selected_token),
                        },
                        boxShadow: `inset 0 0 0 ${var_token(get_token_border())} ${var_token(border_selected_token)}`,
                    } : {};
                    // Облик выбранности держится и под наведением
                    const selected_look = {
                        ...selected_style,
                        ...selected_extra,
                    };
                    variant_styles[variant] = {
                        ...base_styles,
                        transition: `all ${var_token(get_token_surface_property('transition_duration'))} ${var_token(get_token_surface_property('transition_easing'))}`,
                        '@': {
                            // Native CSS pseudo-classes for interactive elements
                            eve_surface_interactive: {
                                true: {
                                    ':hover': state_styles['hovered'] || {},
                                    ':active': state_styles['pressed'] || {},
                                    [off_marker]: disabled_style,
                                    [':is(:hover, :active)' + off_marker]: disabled_style,
                                },
                            },
                            // Programmatic states via attributes
                            eve_surface_state: state_styles,
                        },
                        // Выбор: устойчивое состояние на атрибуте выбора. Нажатие
                        // сильнее выбора, выключение приглушает и выбор тоже,
                        // комбинации селекторов держат приоритет своей специфичностью
                        // и не зависят от порядка правил в стиле
                        [selected_marker]: {
                            ...selected_look,
                            ':hover': selected_look,
                            ':active': state_styles['pressed'] || {},
                            ':hover:active': state_styles['pressed'] || {},
                            [off_marker]: disabled_style,
                            [':hover' + off_marker]: disabled_style,
                            [':active' + off_marker]: disabled_style,
                            [':hover:active' + off_marker]: disabled_style,
                        },
                    };
                }
                colorStyles[color] = {
                    '@': {
                        eve_surface_variant: variant_styles,
                    },
                };
            }
            return colorStyles;
        }
        $mol_style_define($eve_surface, {
            boxSizing: 'border-box',
            outline: 'none',
            '@': {
                // Interactive surfaces get pointer cursor
                eve_surface_interactive: {
                    true: {
                        cursor: 'pointer',
                        userSelect: 'none',
                    },
                },
                // Color + Variant combinations
                eve_surface_color: generate_surface_styles(),
                // Size presets
                eve_surface_size: {
                    xs: {
                        minHeight: var_token(get_token_size('xs', 'height')),
                        padding: [0, var_token(get_token_size('xs', 'padding'))],
                        borderRadius: var_token(get_token_radius('xs')),
                        borderWidth: var_token(get_token_border('xs')),
                        fontSize: var_token(get_token_size('xs', 'font')),
                        gap: $mol_gap.text,
                    },
                    s: {
                        minHeight: var_token(get_token_size('s', 'height')),
                        padding: [0, var_token(get_token_size('s', 'padding'))],
                        borderRadius: var_token(get_token_radius('s')),
                        borderWidth: var_token(get_token_border('s')),
                        fontSize: var_token(get_token_size('s', 'font')),
                        gap: $mol_gap.text,
                    },
                    m: {
                        minHeight: var_token(get_token_size('m', 'height')),
                        padding: [0, var_token(get_token_size('m', 'padding'))],
                        borderRadius: var_token(get_token_radius('m')),
                        borderWidth: var_token(get_token_border('m')),
                        fontSize: var_token(get_token_size('m', 'font')),
                        gap: $mol_gap.space,
                    },
                    l: {
                        minHeight: var_token(get_token_size('l', 'height')),
                        padding: [0, var_token(get_token_size('l', 'padding'))],
                        borderRadius: var_token(get_token_radius('l')),
                        borderWidth: var_token(get_token_border('l')),
                        fontSize: var_token(get_token_size('l', 'font')),
                        gap: $mol_gap.space,
                    },
                    xl: {
                        minHeight: var_token(get_token_size('xl', 'height')),
                        padding: [0, var_token(get_token_size('xl', 'padding'))],
                        borderRadius: var_token(get_token_radius('xl')),
                        borderWidth: var_token(get_token_border('xl')),
                        fontSize: var_token(get_token_size('xl', 'font')),
                        gap: $mol_gap.block,
                    },
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($eve_page, {
            background: {
                color: $eve_surface_get_token_surface_level_var('low'),
            },
            boxShadow: 'none',
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_theme_auto) = class $mol_theme_auto extends ($.$mol_plugin) {
		dark(){
			return "$mol_theme_dark";
		}
		theme(){
			return (this.dark());
		}
		light(){
			return "$mol_theme_light";
		}
		attr(){
			return {"mol_theme": (this.theme())};
		}
	};


;
"use strict";
var $;
(function ($) {
    class $mol_media extends $mol_object2 {
        static match(query, next) {
            if (next !== undefined)
                return next;
            const res = this.$.$mol_dom_context.matchMedia?.(query) ?? {};
            res.onchange = () => this.match(query, res.matches);
            return res.matches;
        }
    }
    __decorate([
        $mol_mem_key
    ], $mol_media, "match", null);
    $.$mol_media = $mol_media;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    /**
     * Decorates method to fiber to ensure it is executed only once inside other fiber from [mol_wire](../wire/README.md)
     * @see https://mol.hyoo.ru/#!section=docs/=1fcpsq_1wh0h2
     */
    $.$mol_action = $mol_wire_method;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** State of arguments like `#foo=bar/xxx` or `?foo=bar&xxx` */
    class $mol_state_arg extends $mol_object {
        prefix;
        static href(next) {
            if (next === undefined) {
                next = $mol_dom.location.href;
            }
            else if (!/^about:srcdoc/.test(next)) {
                new $mol_after_frame(() => {
                    const next = this.href();
                    const prev = $mol_dom.location.href;
                    if (next === prev)
                        return;
                    const history = $mol_dom.history;
                    history.replaceState(history.state, $mol_dom.document.title, next);
                });
            }
            if ($mol_dom.parent && ($mol_dom.parent !== $mol_dom.self)) {
                $mol_dom.parent.postMessage(['hashchange', next], '*');
            }
            return next;
        }
        static href_normal() {
            return this.link({});
        }
        static href_absolute() {
            return new URL(this.href(), $mol_dom.location.href).toString();
        }
        static dict(next) {
            var href = this.href(next && this.make_link(next)).split(/#!?/)[1] || '';
            var chunks = href.split(this.separator);
            var params = {};
            chunks.forEach(chunk => {
                if (!chunk)
                    return;
                var vals = chunk.split('=').map(decodeURIComponent);
                params[vals.shift()] = vals.join('=');
            });
            return params;
        }
        static dict_cut(except) {
            const dict = this.dict();
            const cut = {};
            for (const key in dict) {
                if (except.indexOf(key) >= 0)
                    break;
                cut[key] = dict[key];
            }
            return cut;
        }
        static value(key, next) {
            const nextDict = (next === void 0) ? void 0 : { ...this.dict(), [key]: next };
            const next2 = this.dict(nextDict)[key];
            return (next2 == null) ? null : next2;
        }
        static link(next) {
            return this.make_link({
                ...this.dict_cut(Object.keys(next)),
                ...next,
            });
        }
        static prolog = '!';
        static separator = '/';
        static make_link(next) {
            const chunks = [];
            for (let key in next) {
                if (null == next[key])
                    continue;
                const val = next[key];
                chunks.push([key].concat(val ? [val] : []).map(this.encode).join('='));
            }
            return new URL('#' + this.prolog + chunks.join(this.separator), this.href_absolute()).toString();
        }
        static commit() {
            $mol_dom.history.pushState($mol_dom.history.state, $mol_dom.document.title, this.href());
        }
        static go(next) {
            $mol_dom.location.href = this.link(next);
        }
        static encode(str) {
            return encodeURIComponent(str).replace(/\(/g, '%28').replace(/\)/g, '%29');
        }
        constructor(prefix = '') {
            super();
            this.prefix = prefix;
        }
        value(key, next) {
            return this.constructor.value(this.prefix + key, next);
        }
        sub(postfix) {
            return new this.constructor(this.prefix + postfix + '.');
        }
        link(next) {
            var prefix = this.prefix;
            var dict = {};
            for (var key in next) {
                dict[prefix + key] = next[key];
            }
            return this.constructor.link(dict);
        }
    }
    __decorate([
        $mol_mem
    ], $mol_state_arg, "href", null);
    __decorate([
        $mol_mem
    ], $mol_state_arg, "href_normal", null);
    __decorate([
        $mol_mem
    ], $mol_state_arg, "href_absolute", null);
    __decorate([
        $mol_mem
    ], $mol_state_arg, "dict", null);
    __decorate([
        $mol_mem_key
    ], $mol_state_arg, "dict_cut", null);
    __decorate([
        $mol_mem_key
    ], $mol_state_arg, "value", null);
    __decorate([
        $mol_mem_key
    ], $mol_state_arg, "make_link", null);
    __decorate([
        $mol_action
    ], $mol_state_arg, "commit", null);
    __decorate([
        $mol_action
    ], $mol_state_arg, "go", null);
    $.$mol_state_arg = $mol_state_arg;
    function $mol_state_arg_change() {
        $mol_state_arg.href($mol_dom.location.href);
    }
    self.addEventListener('hashchange', $mol_state_arg_change);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_storage extends $mol_object2 {
        /** Is storage a long term. */
        static persisted(next) {
            return false;
        }
        /** Total storage quota in bytes. */
        static total() {
            return 0;
        }
        /** Total storage usage in bytes. */
        static used() {
            return 0;
        }
        /** Minimum available free space in bytes. */
        static free() {
            return this.total() - this.used();
        }
        /** Fulfillness of storage. */
        static portion() {
            const total = this.total();
            if (!total)
                return 1;
            return this.used() / total;
        }
        /**
         * Fulfillness logarithmic level.
         * `0` - empty
         * `1` - half free
         * `2` - quart free
         * `Infinity` - fulfilled
         */
        static level() {
            return Math.floor(-Math.log2(1 - this.portion()));
        }
    }
    $.$mol_storage = $mol_storage;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Disable reaping of current subscriber
     */
    function $mol_wire_solid() {
        let current = $mol_wire_auto();
        if (current.temp)
            current = current.host;
        if (current.reap !== nothing) {
            current?.sub_on(sub, sub.data.length);
        }
        current.reap = nothing;
    }
    $.$mol_wire_solid = $mol_wire_solid;
    const nothing = () => { };
    const sub = new $mol_wire_pub_sub;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_mem_persist = $mol_wire_solid;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_mem_cached = $mol_wire_probe;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const factories = new WeakMap();
    function factory(val) {
        let make = factories.get(val);
        if (make)
            return make;
        make = $mol_func_name_from((...args) => new val(...args), val);
        factories.set(val, make);
        return make;
    }
    const getters = new WeakMap();
    function get_prop(host, field) {
        let props = getters.get(host);
        let get_val = props?.[field];
        if (get_val)
            return get_val;
        get_val = (next) => {
            if (next !== undefined)
                host[field] = next;
            return host[field];
        };
        Object.defineProperty(get_val, 'name', { value: field });
        if (!props) {
            props = {};
            getters.set(host, props);
        }
        props[field] = get_val;
        return get_val;
    }
    /**
     * Convert asynchronous (promise-based) API to synchronous by wrapping function and method calls in a fiber.
     * @see https://mol.hyoo.ru/#!section=docs/=1fcpsq_1wh0h2
     */
    function $mol_wire_sync(obj) {
        return new Proxy(obj, {
            get(obj, field) {
                let val = obj[field];
                const temp = $mol_wire_task.getter(typeof val === 'function' ? val : get_prop(obj, field));
                if (typeof val !== 'function')
                    return temp(obj, []).sync();
                return function $mol_wire_sync(...args) {
                    const fiber = temp(obj, args);
                    return fiber.sync();
                };
            },
            set(obj, field, next) {
                const temp = $mol_wire_task.getter(get_prop(obj, field));
                temp(obj, [next]).sync();
                return true;
            },
            construct(obj, args) {
                const temp = $mol_wire_task.getter(factory(obj));
                return temp(obj, args).sync();
            },
            apply(obj, self, args) {
                const temp = $mol_wire_task.getter(obj);
                return temp(self, args).sync();
            },
        });
    }
    $.$mol_wire_sync = $mol_wire_sync;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_wait_user_async() {
        return new Promise(done => $mol_dom.addEventListener('click', function onclick() {
            $mol_dom.removeEventListener('click', onclick);
            done(null);
        }));
    }
    $.$mol_wait_user_async = $mol_wait_user_async;
    function $mol_wait_user() {
        return this.$mol_wire_sync(this).$mol_wait_user_async();
    }
    $.$mol_wait_user = $mol_wait_user;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_storage_web extends $mol_storage {
        static native() {
            return this.$.$mol_dom_context.navigator.storage ?? {
                persisted: async () => false,
                persist: async () => false,
                estimate: async () => ({}),
                getDirectory: async () => null,
            };
        }
        static persisted(next, cache) {
            $mol_mem_persist();
            if (cache)
                return Boolean(next);
            const native = this.native();
            if (next && !$mol_mem_cached(() => this.persisted())) {
                this.$.$mol_wait_user_async()
                    .then(() => native.persist())
                    .then(actual => {
                    setTimeout(() => this.persisted(actual, 'cache'), 5000);
                    if (actual)
                        this.$.$mol_log3_done({ place: `$mol_storage`, message: `Persist: Yes` });
                    else
                        this.$.$mol_log3_fail({ place: `$mol_storage`, message: `Persist: No` });
                });
            }
            return next ?? $mol_wire_sync(native).persisted();
        }
        static estimate(next) {
            $mol_mem_persist();
            const res = $mol_wire_sync(this.native() ?? {}).estimate();
            new this.$.$mol_after_timeout(1000, $mol_wire_async(() => this.estimate(null)));
            return res;
        }
        static total() {
            return this.estimate().quota ?? 0;
        }
        static used() {
            return this.estimate().usage ?? 0;
        }
        static free() {
            const { usage = 0, quota = 0 } = this.estimate();
            return quota - usage;
        }
        static portion() {
            const { usage = 0, quota = 0 } = this.estimate();
            if (!quota)
                return 1;
            return usage / quota;
        }
        static dir() {
            return $mol_wire_sync(this.native()).getDirectory();
        }
    }
    __decorate([
        $mol_mem
    ], $mol_storage_web, "native", null);
    __decorate([
        $mol_mem
    ], $mol_storage_web, "persisted", null);
    __decorate([
        $mol_mem
    ], $mol_storage_web, "estimate", null);
    $.$mol_storage_web = $mol_storage_web;
    $.$mol_storage = $.$mol_storage_web;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_state_local extends $mol_object {
        static 'native()';
        static native() {
            if (this['native()'])
                return this['native()'];
            check: try {
                const native = $mol_dom_context.localStorage;
                if (!native)
                    break check;
                native.setItem('', '');
                native.removeItem('');
                return this['native()'] = native;
            }
            catch (error) {
                console.warn(error);
            }
            return this['native()'] = {
                getItem(key) {
                    return this[':' + key];
                },
                setItem(key, value) {
                    this[':' + key] = value;
                },
                removeItem(key) {
                    this[':' + key] = void 0;
                }
            };
        }
        static changes(next) { return next; }
        static value(key, next) {
            this.changes();
            if (next === void 0)
                return JSON.parse(this.native().getItem(key) || 'null');
            if (next === null) {
                this.native().removeItem(key);
            }
            else {
                this.native().setItem(key, JSON.stringify(next));
                this.$.$mol_storage.persisted(true);
            }
            return next;
        }
        prefix() { return ''; }
        value(key, next) {
            return $mol_state_local.value(this.prefix() + '.' + key, next);
        }
    }
    __decorate([
        $mol_mem
    ], $mol_state_local, "changes", null);
    __decorate([
        $mol_mem_key
    ], $mol_state_local, "value", null);
    $.$mol_state_local = $mol_state_local;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    self.addEventListener('storage', event => $.$mol_state_local.changes(event));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function parse(theme) {
        if (theme === 'true')
            return true;
        if (theme === 'false')
            return false;
        return null;
    }
    // Get once because chrome switches to light on print
    const base = $.$mol_media.match('(prefers-color-scheme: light)');
    /**
     * Switcher between light/dark themes (usually for `mol_theme_auto` plugin).
     * @see https://mol.hyoo.ru/#!section=demos/demo=mol_lights_demo
     */
    function $mol_lights(next) {
        const arg = parse(this.$mol_state_arg.value('mol_lights'));
        if (next === undefined) {
            return arg ?? this.$mol_state_local.value('$mol_lights') ?? base;
        }
        else {
            if (arg === null) {
                this.$mol_state_local.value('$mol_lights', next === base ? null : next);
            }
            else {
                this.$mol_state_arg.value('mol_lights', String(next));
            }
            return next;
        }
    }
    $.$mol_lights = $mol_lights;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * The [plugin](../../plugin/readme.md) which defines theme based on [mol_lights](../../lights/readme.md).
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_lights_demo
         */
        class $mol_theme_auto extends $.$mol_theme_auto {
            theme() {
                return this.$.$mol_lights() ? this.light() : this.dark();
            }
        }
        $$.$mol_theme_auto = $mol_theme_auto;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_theme_auto) = class $eve_theme_auto extends ($.$mol_theme_auto) {
		preset(next){
			if(next !== undefined) return next;
			return "";
		}
	};
	($mol_mem(($.$eve_theme_auto.prototype), "preset"));


;
"use strict";
var $;
(function ($) {
    // ============================================================
    // Контракт идентики бренда (design language contract)
    // ============================================================
    //
    // Идентика = Theme (цвет, радиусы по ratio, отступы, motion)
    //          + Typography map (роль → текстовый стиль бренда)
    //          + Surface registry (ключ → рецептура поверхности)
    //          + Component bindings (часть компонента → рецептура + текст)
    //
    // Переиспользуемый сток работает только с семантическими РОЛЯМИ и
    // КЛЮЧАМИ этого файла. Бренд-пак описывает их через $eve_identity_define
    // строго: роль может указывать только на СУЩЕСТВУЮЩИЙ стиль бренда либо
    // на null («бренд этой ролью не пользуется»). Если роль используется
    // компонентом, а пак дал null — падение, а не молчаливый фолбэк.
    /** Семантические текстовые роли. Бюджет контракта: не расширять без нужды ≥2 брендов. */
    $.$eve_identity_text_roles = [
        'heading',
        'subheading',
        'body',
        'caption',
        'button_label',
        'link_text',
        'field_label',
        'field_hint',
        'field_error',
        'input_text',
        'chip_label',
        'badge_text',
        'tab_label',
        'menu_item',
        'option_text',
    ];
    /**
     * Компонентные слоты: агрегаты, у которых есть собственное «мнение»
     * о том, как выглядят их части. У брендов без таких агрегатов —
     * переопределение одного слота целиком (строго все части).
     */
    $.$eve_identity_component_parts = {
        segmented: ['substrate', 'option', 'plate'],
    };
    /**
     * Мнение unstyled-ядра по умолчанию (на языке контракта палитры).
     * Бренд без собственных агрегатов наследует его как есть,
     * бренд с агрегатами перекрывает целиком в components.
     */
    $.$eve_identity_part_defaults = {
        segmented: {
            substrate: { surface: { color: 'low', variant: 'solid' }, text: null },
            option: { surface: { color: 'primary', variant: 'ghost' }, text: 'option_text' },
            plate: { surface: { color: 'primary', variant: 'solid' }, text: null },
        },
    };
    // ============================================================
    // Конструктор пака со строгой проверкой на типах
    // ============================================================
    /**
     * Единственный способ описать бренд-пак. Типы гарантируют:
     * 1) text_roles покрывает КАЖДУЮ роль контракта (Record) — роль либо
     *    указывает на СУЩЕСТВУЮЩИЙ стиль из text_styles этого пака, либо null
     *    («бренд этой ролью не пользуется; использующий её компонент упадёт»);
     * 2) surface в привязках — либо СУЩЕСТВУЮЩИЙ ключ реестра поверхностей
     *    бренда, либо инлайн-рецептура из словаря палитры;
     * 3) переопределение компонента — строго ВСЕ его части разом
     *    (нельзя перекрыть plate и забыть option, как и «нет таких наборов» —
     *    тогда components вообще не передаётся и действует мнение ядра).
     */
    function $eve_identity_define(pack) {
        return pack;
    }
    $.$eve_identity_define = $eve_identity_define;
    // ============================================================
    // Сессия идентики: строгие резолверы
    // ============================================================
    //
    // Одна сессия рендера живёт СТРОГО в одной идентике. Первый резолвер
    // закрепляет («локает») её; попытка любого селектора переключиться на
    // другую идентику после этого — падение, а не тихое смешение брендов.
    // Переключение идентики = новая сессия (пребилд/перезагрузка).
    class $eve_identity_failure extends Error {
        name = '$eve_identity_failure';
    }
    $.$eve_identity_failure = $eve_identity_failure;
    let session_pack = null;
    let session_locked = false;
    let default_pack = null;
    /**
     * Идентика по умолчанию (точка входа приложения или тестовый харнес):
     * сессия стартует в ней, пока её явно не закрепила другая.
     */
    function $eve_identity_default(pack) {
        default_pack = pack;
    }
    $.$eve_identity_default = $eve_identity_default;
    /** Имя идентики сессии (без закрепления) — для селекторов и отладки. */
    function $eve_identity_session_name() {
        return session_pack?.name ?? null;
    }
    $.$eve_identity_session_name = $eve_identity_session_name;
    /** Захват идентики сессией (явная активация при старте приложения). */
    function $eve_identity_ensure(pack) {
        if (!session_pack) {
            session_pack = pack;
            return;
        }
        if (session_pack.name === pack.name)
            return;
        if (session_locked) {
            throw new $eve_identity_failure(`Идентика «${session_pack.name}» закреплена рендером: переключение на «${pack.name}» в этой сессии запрещено. Переключение идентики — только новой сессией: перезагрузка с адресом «#!identity=${pack.name}» (или «?identity=${pack.name}»).`);
        }
        session_pack = pack;
    }
    $.$eve_identity_ensure = $eve_identity_ensure;
    /** Активная идентика сессии. Первый вызов закрепляет её. */
    function $eve_identity_active() {
        if (!session_pack && default_pack)
            session_pack = default_pack;
        if (!session_pack) {
            throw new $eve_identity_failure('Идентика сессии не выбрана: $eve_identity_ensure( $eve_identity_mol | ... )');
        }
        session_locked = true;
        return session_pack;
    }
    $.$eve_identity_active = $eve_identity_active;
    /** Снятие закрепления (тесты, пересборка сессии). */
    function $eve_identity_reset() {
        session_pack = null;
        session_locked = false;
    }
    $.$eve_identity_reset = $eve_identity_reset;
    // ============================================================
    // Резолверы: все — fail-fast, никаких молчаливых фолбэков
    // ============================================================
    /** Роль → имя стиля бренда. Роль не покрыта паком — падение. */
    function $eve_identity_text_style(role) {
        const pack = $eve_identity_active();
        const name = pack.text_roles[role];
        if (!name) {
            throw new $eve_identity_failure(`Роль «${role}» не покрыта идентикой «${pack.name}»: используйте роль, определённую брендом, либо определите её в паке (строго, без фолбэков).`);
        }
        const style = pack.text_styles[name];
        if (!style) {
            throw new $eve_identity_failure(`Стиль «${name}» роли «${role}» отсутствует в идентике «${pack.name}».`);
        }
        return { name, style };
    }
    $.$eve_identity_text_style = $eve_identity_text_style;
    /**
     * Прямое имя стиля (escape hatch для демо витрины) — строго в рамках
     * активной идентики: чужое или несуществующее имя — падение.
     */
    function $eve_identity_text_style_by_name(name) {
        const pack = $eve_identity_active();
        const style = pack.text_styles[name];
        if (!style) {
            throw new $eve_identity_failure(`Стиля «${name}» нет в идентике «${pack.name}»: стиль должен существовать в рамках того же бренда (в этой идентике есть: ${Object.keys(pack.text_styles).join(', ')}).`);
        }
        return style;
    }
    $.$eve_identity_text_style_by_name = $eve_identity_text_style_by_name;
    /** Имена тем, разрешённых активной идентикой. */
    function $eve_identity_theme_names() {
        return $eve_identity_active().themes;
    }
    $.$eve_identity_theme_names = $eve_identity_theme_names;
    /** Тема строго своей идентики; чужая тема — падение. */
    function $eve_identity_theme_assert(name) {
        const pack = $eve_identity_active();
        if (!pack.themes.includes(name)) {
            throw new $eve_identity_failure(`Тема «${name}» принадлежит другой идентике. В «${pack.name}» разрешены: ${pack.themes.join(', ')}.`);
        }
    }
    $.$eve_identity_theme_assert = $eve_identity_theme_assert;
    /** Рецептура поверхности: ключ реестра бренда или инлайн-рецептура. */
    function $eve_identity_surface_of(ref) {
        if (typeof ref !== 'string')
            return ref;
        const pack = $eve_identity_active();
        const surface = pack.surfaces[ref];
        if (!surface) {
            throw new $eve_identity_failure(`Поверхность «${ref}» не существует в идентике «${pack.name}» (есть: ${Object.keys(pack.surfaces).join(', ')}).`);
        }
        return surface;
    }
    $.$eve_identity_surface_of = $eve_identity_surface_of;
    /**
     * Привязка части компонента: override идентики поверх мнения ядра.
     * Неполный override отсекается типами при описании пака.
     */
    function $eve_identity_part(component, part) {
        const pack = $eve_identity_active();
        const bound = pack.components?.[component]?.[part]
            ?? $.$eve_identity_part_defaults[component]?.[part];
        if (!bound) {
            throw new $eve_identity_failure(`Часть «${component}.${part}» не описана контрактом идентики.`);
        }
        return {
            surface: $eve_identity_surface_of(bound.surface),
            text: bound.text ?? null,
        };
    }
    $.$eve_identity_part = $eve_identity_part;
    /**
     * Профиль используемых ролей (составляется из фактического потребления
     * компонентами): роль из профиля обязана быть покрыта паком не-null.
     * Вызывается в тестах паков и при старте витрины.
     */
    function $eve_identity_check_roles(pack, roles) {
        for (const role of roles) {
            if (!pack.text_roles[role]) {
                throw new $eve_identity_failure(`Идентика «${pack.name}» не покрывает используемую роль «${role}»: используемое обязано быть определённым (строго).`);
            }
        }
    }
    $.$eve_identity_check_roles = $eve_identity_check_roles;
    /** Роли, которые использует витрина/сток Eve (профиль использования). */
    $.$eve_identity_book_roles = $.$eve_identity_text_roles;
    // ============================================================
    // Styled-слой: генерация css-переменных стилей бренда
    // ============================================================
    //
    // Unstyled-ядро ($eve_text) потребляет фиксированные переменные
    // --eve_text_{size,line,wght,font}; каждый пак препребилдом прикладывает
    // свои правила [eve_text_variant="имя_стиля_бренда"] со значениями.
    // Все паки сидят в бандле статически: имена стилей локальны бренду
    // (bodyMd — $mol, ge_* — Geist, wb_* — Wildberries), поэтому коллизий нет,
    // а переключение идентики меняет только значения атрибутов в DOM.
    function $eve_identity_text_styles_css(styles) {
        const rules = [];
        for (const name in styles) {
            const style = styles[name];
            const vars = [
                `--eve_text_size: ${style.size}rem`,
                `--eve_text_line: ${style.line}`,
                `--eve_text_wght: ${style.weight}`,
                ...(style.font ? [`--eve_text_font: ${style.font}`] : []),
            ];
            rules.push(`[eve_text_variant="${name}"]{${vars.join(';')};}`);
        }
        return rules.join('\n');
    }
    $.$eve_identity_text_styles_css = $eve_identity_text_styles_css;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Идентика $mol: классическая шкала eve bodyXs..heading3xl.
     * Набор стилей = той, что был в стоке до идентик; роли сводятся
     * many-to-one. Агрегатов у «немодного» $mol нет — components не
     * переопределены, действует мнение unstyled-ядра (segmented и т.п.).
     */
    $.$eve_identity_mol = $eve_identity_define({
        name: 'mol',
        title: '$mol classic',
        themes: ['mol_dark', 'mol_light'],
        theme_default: 'mol_light',
        text_styles: {
            heading3xl: { size: 1.875, line: 1.2, weight: 700 },
            heading2xl: { size: 1.5, line: 1.25, weight: 700 },
            headingXl: { size: 1.25, line: 1.3, weight: 700 },
            headingLg: { size: 1.125, line: 1.3, weight: 700 },
            headingMd: { size: 1, line: 1.3, weight: 600 },
            headingSm: { size: 0.875, line: 1.25, weight: 600 },
            headingXs: { size: 0.75, line: 1.25, weight: 600 },
            bodyLg: { size: 1, line: 1.5, weight: 400 },
            bodyMd: { size: 0.875, line: 1.5, weight: 400 },
            bodySm: { size: 0.75, line: 1.45, weight: 400 },
            bodyXs: { size: 0.6875, line: 1.4, weight: 400 },
        },
        text_roles: {
            heading: 'headingXl',
            subheading: 'headingMd',
            body: 'bodyMd',
            caption: 'bodySm',
            button_label: 'bodyMd',
            link_text: 'bodyMd',
            field_label: 'bodyMd',
            field_hint: 'bodySm',
            field_error: 'bodySm',
            input_text: 'bodyMd',
            chip_label: 'bodySm',
            badge_text: 'bodyXs',
            tab_label: 'bodyMd',
            menu_item: 'bodyMd',
            option_text: 'bodyMd',
        },
        surfaces: {
            page: { color: 'low', variant: 'solid' },
            card: { color: 'lowest', variant: 'solid' },
            plate: { color: 'primary', variant: 'solid' },
        },
    });
    $mol_style_attach('eve/identity/mol/text.css', $eve_identity_text_styles_css($.$eve_identity_mol.text_styles));
    // Мол-идентика — идентика по умолчанию бандла: сток живёт без явной
    // активации (юнит-тесты, изолированные демо). Точка входа приложения
    // закрепляет свою через $eve_identity_ensure до первого рендера.
    $eve_identity_default($.$eve_identity_mol);
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Атрибут темы интерфейса: выбранный пресет из палитры,
         * иначе тема подбирается по освещению экрана.
         * Строго: пресет обязан принадлежать активной идентике.
         */
        class $eve_theme_auto extends $.$eve_theme_auto {
            theme() {
                const preset = $eve_palette_theme_presets.find(theme => theme.name === this.preset());
                if (preset) {
                    $eve_identity_theme_assert(preset.name);
                    return preset.names[0];
                }
                // Auto: тема строго из активной идентики, по освещению экрана.
                // Молчаливых замен на темы другой идентики не бывает.
                const mode = this.$.$mol_lights() ? 'light' : 'dark';
                const allowed = $eve_identity_theme_names();
                const found = $eve_palette_theme_presets.find(theme => allowed.includes(theme.name) && theme.mode === mode) ?? $eve_palette_theme_presets.find(theme => allowed.includes(theme.name));
                if (!found) {
                    throw new $eve_identity_failure(`В идентике «${$eve_identity_active().name}» нет темы режима «${mode}».`);
                }
                $eve_identity_theme_assert(found.name);
                return found.names[0];
            }
        }
        $$.$eve_theme_auto = $eve_theme_auto;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_ghost) = class $mol_ghost extends ($.$mol_view) {
		Sub(){
			const obj = new this.$.$mol_view();
			return obj;
		}
	};
	($mol_mem(($.$mol_ghost.prototype), "Sub"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Mixin view logic to DOM node of another component.
         */
        class $mol_ghost extends $.$mol_ghost {
            dom_node_external(next) {
                return this.Sub().dom_node(next);
            }
            dom_node_actual() {
                this.dom_node();
                const node = this.Sub().dom_node_actual();
                const attr = this.attr();
                const style = this.style();
                const fields = this.field();
                $mol_dom_render_attributes(node, attr);
                $mol_dom_render_styles(node, style);
                $mol_dom_render_fields(node, fields);
                return node;
            }
            dom_tree() {
                const Sub = this.Sub();
                const node = Sub.dom_tree();
                try {
                    this.dom_node_actual();
                    this.auto();
                }
                catch (error) {
                    $mol_fail_log(error);
                }
                return node;
            }
            title() {
                return this.Sub().title();
            }
            minimal_width() {
                return this.Sub().minimal_width();
            }
            minimal_height() {
                return this.Sub().minimal_height();
            }
        }
        __decorate([
            $mol_mem
        ], $mol_ghost.prototype, "dom_node_actual", null);
        $$.$mol_ghost = $mol_ghost;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_follower) = class $mol_follower extends ($.$mol_ghost) {
		transform(){
			return "";
		}
		Anchor(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		align(){
			return [-.5, -.5];
		}
		offset(){
			return [0, 0];
		}
		style(){
			return {...(super.style()), "transform": (this.transform())};
		}
	};
	($mol_mem(($.$mol_follower.prototype), "Anchor"));


;
"use strict";
var $;
(function ($) {
    class $mol_lock extends $mol_object {
        promise = null;
        async wait() {
            let next = () => { };
            let destructed = false;
            const task = $mol_wire_auto();
            if (!task)
                return next;
            const destructor = task.destructor.bind(task);
            task.destructor = () => {
                destructor();
                destructed = true;
                next();
            };
            let promise;
            do {
                promise = this.promise;
                await promise;
                if (destructed)
                    return next;
            } while (promise !== this.promise);
            this.promise = new Promise(done => { next = done; });
            return next;
        }
        grab() { return $mol_wire_sync(this).wait(); }
    }
    $.$mol_lock = $mol_lock;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_compare_array(a, b) {
        if (a === b)
            return true;
        if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b))
            return false;
        if (a.length !== b.length)
            return false;
        for (let i = 0; i < a.length; i++)
            if (a[i] !== b[i])
                return false;
        return true;
    }
    $.$mol_compare_array = $mol_compare_array;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    const decoders = {};
    function $mol_charset_decode(buffer, encoding = 'utf8') {
        let decoder = decoders[encoding];
        if (!decoder)
            decoder = decoders[encoding] = new TextDecoder(encoding);
        return decoder.decode(buffer);
    }
    $.$mol_charset_decode = $mol_charset_decode;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    let buf = new Uint8Array(2 ** 12); // 4KB Mem Page
    /** Temporary buffer. Recursive usage isn't supported. */
    function $mol_charset_buffer(size) {
        if (buf.byteLength < size)
            buf = new Uint8Array(size);
        return buf;
    }
    $.$mol_charset_buffer = $mol_charset_buffer;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_charset_encode(str) {
        const buf = $mol_charset_buffer(str.length * 3);
        return buf.slice(0, $mol_charset_encode_to(str, buf));
    }
    $.$mol_charset_encode = $mol_charset_encode;
    function $mol_charset_encode_to(str, buf, from = 0) {
        let pos = from;
        for (let i = 0; i < str.length; i++) {
            let code = str.charCodeAt(i);
            if (code < 0x80) { // ASCII - 1 octet
                buf[pos++] = code;
            }
            else if (code < 0x800) { // 2 octet
                buf[pos++] = 0xc0 | (code >> 6);
                buf[pos++] = 0x80 | (code & 0x3f);
            }
            else if (code < 0xd800 || code >= 0xe000) { // 3 octet
                buf[pos++] = 0xe0 | (code >> 12);
                buf[pos++] = 0x80 | ((code >> 6) & 0x3f);
                buf[pos++] = 0x80 | (code & 0x3f);
            }
            else { // surrogate pair
                const point = ((code - 0xd800) << 10) + str.charCodeAt(++i) + 0x2400;
                buf[pos++] = 0xf0 | (point >> 18);
                buf[pos++] = 0x80 | ((point >> 12) & 0x3f);
                buf[pos++] = 0x80 | ((point >> 6) & 0x3f);
                buf[pos++] = 0x80 | (point & 0x3f);
            }
        }
        return pos - from;
    }
    $.$mol_charset_encode_to = $mol_charset_encode_to;
    function $mol_charset_encode_size(str) {
        let size = 0;
        for (let i = 0; i < str.length; i++) {
            let code = str.charCodeAt(i);
            if (code < 0x80)
                size += 1;
            else if (code < 0x800)
                size += 2;
            else if (code < 0xd800 || code >= 0xe000)
                size += 3;
            else
                size += 4;
        }
        return size;
    }
    $.$mol_charset_encode_size = $mol_charset_encode_size;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_file_transaction extends $mol_object {
        path() { return ''; }
        modes() { return []; }
        write(options) {
            throw new Error('Not implemented');
        }
        read() {
            throw new Error('Not implemented');
        }
        truncate(size) {
            throw new Error('Not implemented');
        }
        flush() {
            throw new Error('Not implemented');
        }
        close() {
            throw new Error('Not implemented');
        }
        destructor() {
            this.close();
        }
    }
    $.$mol_file_transaction = $mol_file_transaction;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_file_base extends $mol_object {
        static absolute(path) {
            return this.make({
                path: $mol_const(path)
            });
        }
        static relative(path) {
            throw new Error('Not implemented yet');
        }
        static base = '';
        path() {
            return '.';
        }
        parent() {
            return this.resolve('..');
        }
        exists_cut() { return this.exists(); }
        root() {
            const path = this.path();
            const base = this.constructor.base;
            // Если путь выше или равен base или если parent такойже как и this - считаем это корнем
            return base.startsWith(path) || this == this.parent();
        }
        stat(next, virt) {
            const path = this.path();
            // Отслеживать проверку наличия родительской папки не стоит до корня диска, только до root
            // a/b
            // rm -rf a; mkdir a # watcher пересоздался, у детей сбросился stat
            // новый вотчер - всегда сброс stat у всех дочерних
            // вотчер меняется, только когда parent пересоздается или восстанавливается после ошибки
            if (!this.root())
                this.parent().watcher();
            if (virt)
                return next ?? null;
            if (next)
                return next;
            return this.info(path);
        }
        static changed = new Map;
        static frame = null;
        static watching = true;
        // type: 'unknown' - надо отресетить path и все его дочерние, т.к. вотчер точно не смог определить
        // path - полный путь к измененной папке, всегда с unix слешами, на конце слеша нет
        static changed_add(type, path) {
            const file = this.relative(path);
            // add (change): добавился файл - у parent надо обновить список sub, если он был заюзан
            // change, unlink (rename): обновился или удалился файл - ресетим
            // addDir (change), добавилась папка, у parent обновляем список директорий в sub
            // дочерние ресетим
            // unlinkDir (rename), удалилась папка, ресетим ее
            // stat у всех дочерних обновится сам, т.к. связан с parent.version()
            let next_type = this.changed.get(file) ?? type;
            // приоритет: change < rename < unknown
            // нельзя затереть тип с высшим приоритетом, если уже был записан в changed
            if (next_type === 'change' && type !== 'change')
                next_type = type;
            if (next_type === 'rename' && type === 'unknown')
                next_type = type;
            this.changed.set(file, next_type);
            if (!this.watching)
                return;
            // Если каждый watch_debounce приходит хотя бы одно сообщение от вотчера,
            // то flush никогда не выполнится, игнорим этот случай
            //
            // Однако, если тут сделать throttle и просто каждый 500 мс флашить - будут лишние рефреши,
            // например, когда большой проект пулится внешней (внутренние вызовы юзают unwatched и в них нет такой проблемы)
            // командой из гита и не консистентен
            // Бандл будет пытаться пересобираться, в браузере будут рефреши и ошибки от сборки
            this.frame?.destructor();
            this.frame = new this.$.$mol_after_timeout(this.watch_debounce(), () => {
                if (!this.watching)
                    return;
                this.watching = false;
                $mol_wire_async(this).flush();
            });
        }
        /**
         * Должно быть больше, чем время между событиями от вотчера при записи внешним процессом.
         * Иначе запуск ресетов паралельно с изменением может привести к неконсистентности.
         */
        static watch_debounce() { return 500; }
        static flush() {
            // Пока flush работает, вотчер сюда не заходит, но может добавлять новые изменения
            // на каждом перезапуске они применятся
            // Пока unwatched выполняется, изменения накапливаются, в конце unwatched вызывается flush
            // Пока применяются изменения, unwatched должен ожидать конца flush
            const parents = new Set();
            for (const [file, type] of this.changed) {
                // если type === unknown, то file - это parent, в котором непонятно что поменялось
                // одного reset недостаточно, надо сбросить stat у всех чилдов,
                // для этого достаточно сбросить parent.watcher(null) от которого зависят childs stat, child version апнется 100%
                if (type === 'unknown') {
                    file.watcher(null);
                    continue;
                }
                file.reset();
                if (type === 'change')
                    continue;
                // type: rename, unknown - создание, удаление, переименование
                const parent = file.parent();
                // если sub не юзается никем, то probe вернет undefined
                if (!$mol_wire_probe(() => parent.sub()))
                    continue;
                // надо parent-у сбросить version (sub сбросится автоматом), watcher останется прежним
                // parent-ы могут повторяться, поэтому пишем в set и ресетим отдельным циклом,
                // также потому, что надо сперва ресетить чилдов, что б sub получил актуальные exists
                parents.add(parent);
            }
            // если файл добавили, а parent.sub где-то вытянули ранее, то parent никак не узнает про этот kid
            // сброс версии сбросит и parent.sub
            for (const parent of parents)
                parent.reset();
            this.changed.clear();
            this.watching = true;
        }
        static lock = new $mol_lock;
        static watch_off(path) {
            this.watching = false;
            // run должен ожидать конца flush
            this.flush();
            this.watching = false;
            /*
            watch запаздывает и событие может прилететь через 3 сек после окончания сайд эффекта
            поэтому добавляем папку, которую меняет side_effect
            Когда дойдет до выполнения flush, он ресетнет ее
            
            Иначе будут лишние срабатывания
            Например, удалили hyoo/board, watch ресетит и exists начинает отдавать false, срабатывает git clone
            Сразу после него событие addDir еще не успело прийти,
            на следующем перезапуске вызывается git pull, т.к.
            с точки зрения реактивной системы hyoo/board еще не существует.
            */
            this.changed.set(this.absolute(path), 'rename');
        }
        // protected static watch_wd = null as null | $mol_after_timeout
        static unwatched(side_effect, affected_dir) {
            // ждем, пока выполнится предыдущий unwatched
            const unlock = this.lock.grab();
            this.watch_off(affected_dir);
            try {
                const result = side_effect();
                this.flush();
                unlock();
                return result;
            }
            catch (e) {
                if (!$mol_promise_like(e)) {
                    this.flush();
                    unlock();
                }
                $mol_fail_hidden(e);
            }
        }
        created() {
            const stat = this.stat();
            if (!stat)
                return null;
            // в linux ctime - change time, типа mtime, только без возможности повлиять со стороны юзера
            // в других фс, где нет btime, юзаем ctime, скорее всего это время создания
            // допускаем, что теряется точность btime
            return new Date(Number(stat.created));
        }
        modified() {
            const stat = this.stat();
            if (!stat)
                return null;
            // допускаем, что теряется точность mtime
            return new Date(Number(stat.modified));
        }
        // version нужен, что б перечитывать buffer у файла, если данные поменялись
        // перечитывать папку, если добавились/удалились файлы в ней (возможен промах, если файл только изменился)
        // reset = null - явно апаем версию, это скорее всего сброс от вотчера в результате rename или change
        version(reset) {
            const prev = $mol_wire_probe(() => this.version());
            const stat = this.stat(reset);
            const next = stat?.modified ? this.version_make(stat.modified) : '';
            // mkdir -p a/b, watcher на a
            // t1 = b.mtime
            // mkdir a/b; rm -r a/b
            // t2 = b.mtime
            // может ли t1 === t2?
            // может, не доверяем mtime (modified), смена содержимого каталога или файла != смена mtime
            // разрешение у mtime: exfat - 10ms, fat32 - 2s, hfs+, ext3 - 1s
            if (!prev)
                return next;
            if (prev < next)
                return next;
            // если mtime не поменялся и мы не ресетим - возвращаем mtime version
            if (reset === undefined && prev == next)
                return next;
            // не допускаем понижения версии
            // если ранее версию меняли через reset: null, то она может быть > mtime,
            // сломаются вычисления, зависящие от version, типа sub
            // т.к. версия может смениться на прежнюю old -> new -> old
            return this.version_make();
        }
        version_make(time = Date.now()) {
            return time.toString(36).toUpperCase();
        }
        reset() {
            try {
                this.version(null);
            }
            catch (error) {
                if ($mol_promise_like(error))
                    $mol_fail_hidden(error);
                $mol_fail_log(error);
            }
        }
        info(path) { return null; }
        ensure() { }
        drop() { }
        copy(to) { }
        read() { return new Uint8Array; }
        write(buffer) { }
        kids() {
            return [];
        }
        readable(opts) {
            return new ReadableStream;
        }
        writable(opts) {
            return new WritableStream;
        }
        // open( ... modes: readonly $mol_file_mode[] ) { return 0 }
        buffer(next) {
            // Если версия пустая - возвращаем пустой буфер
            let readed = new Uint8Array();
            if (next === undefined) {
                // Если меняется версия файла, буфер надо перечитать
                if (this.version())
                    readed = this.read();
            }
            const prev = $mol_mem_cached(() => this.buffer());
            const changed = prev === undefined || !$mol_compare_array(prev, next ?? readed);
            if (prev !== undefined && changed) {
                // Логируем, если повторно читаем/пишем и буфер поменялся
                this.$.$mol_log3_rise({
                    place: `$mol_file_node.buffer()`,
                    message: 'Changed',
                    path: this.relate(),
                });
            }
            if (next === undefined)
                return changed ? readed : prev;
            // Если буфер при записи не поменялся и файл не удаляли перед этим - не записываем новую версию.
            // Если записывать, это приведет к смене mtime и вотчер снова триггернется, даже если содержимое файла не поменялось.
            // В этом алгоритме есть изъян.
            // Если файл записали, потом отключили вотчер, кто-то из вне его поменял, потом включили вотчер, снова записали тот же буфер,
            // то буфер не запишется на диск, т.к. кэш не консистентен с диском.
            if (!changed && this.exists())
                return prev;
            this.parent().exists(true);
            this.stat(this.stat_make(next.length), 'virt');
            this.write(next);
            return next;
        }
        stat_make(size, now = new Date().getTime()) {
            return {
                type: 'file',
                size,
                modified: now,
                created: now,
            };
        }
        clone(to) {
            if (!this.exists())
                return null;
            const target = this.constructor.absolute(to);
            try {
                this.version();
                target.parent().exists(true);
                this.copy(to);
                target.reset();
                return target;
            }
            catch (error) {
                if ($mol_fail_catch(error)) {
                    console.error(error);
                }
            }
            return null;
        }
        watcher(reset) {
            return null;
        }
        exists(next) {
            const exists = Boolean(this.stat());
            // console.log('exists current', exists, 'next', next, this.path())
            if (next === undefined)
                return exists;
            if (next === exists)
                return exists;
            if (next) {
                this.parent().exists(true);
                this.ensure();
            }
            else {
                this.drop();
            }
            this.reset();
            return next;
        }
        type() {
            return this.stat()?.type ?? '';
        }
        name() {
            return this.path().replace(/^.*\//, '');
        }
        ext() {
            const match = /((?:\.\w+)+)$/.exec(this.path());
            return match ? match[1].substring(1) : '';
        }
        text(next, virt) {
            // Если записываем text, и вотчер ресетнул записанный файл,
            // то надо снова его обновить, вызвать логику, которая делала пуш в text.
            // Например файл удалили, потом снова создали, версия поменялась - перезаписываем
            // Если использовать version, то вновь созданный файл, через вотчер запустит свое пересоздание
            if (next !== undefined)
                this.exists();
            return this.text_int(next, virt);
        }
        text_int(next, virt) {
            if (virt) {
                this.stat(this.stat_make(0), 'virt');
                return next;
            }
            if (next === undefined) {
                return $mol_charset_decode(this.buffer());
            }
            else {
                const buffer = $mol_charset_encode(next);
                this.buffer(buffer);
                return next;
            }
        }
        sub() {
            if (!this.exists())
                return [];
            if (this.type() !== 'dir')
                return [];
            // смена version у папки - всегда перечитываем содержимое
            // version меняется при rename событии от parent или rename от дочернего
            // подготовка: mkdir a
            // вытянули a.sub()
            // mkdir a/b
            // a.watcher: rename b -> b.reset -> b.parent.reset
            this.version();
            // удерживаем свой watch, что б перевычислялся sub при добавлении файла
            // было: mkdir -p a/b
            // вытянули a.sub()[0].sub()
            // создали: touch a/b/с
            // b.watcher -> rename c -> c.reset -> c.parent.reset -> b.version changed -> sub
            this.watcher();
            // exists что б частично работало без watcher,
            // пытаемся поддерживать работу и без вотчера, т.к. вотчер запаздывает и вообще может не запустится
            // Если дочерний file удалился (exists станет false), список надо обновить
            return this.kids().filter(file => file.exists());
        }
        resolve(path) {
            throw new Error('implement');
        }
        relate(base = this.constructor.relative('.')) {
            const base_path = base.path();
            const path = this.path();
            return path.startsWith(base_path) ? path.slice(base_path.length) : path;
        }
        find(include, exclude) {
            const found = [];
            const sub = this.sub();
            for (const child of sub) {
                const child_path = child.path();
                if (exclude && child_path.match(exclude))
                    continue;
                if (!include || child_path.match(include))
                    found.push(child);
                if (child.type() === 'dir') {
                    const sub_child = child.find(include, exclude);
                    for (const child of sub_child)
                        found.push(child);
                }
            }
            return found;
        }
        size() {
            switch (this.type()) {
                case 'file': return this.stat()?.size ?? 0;
                default: return 0;
            }
        }
        toJSON() {
            return this.path();
        }
        open(...modes) {
            return this.$.$mol_file_transaction.make({
                path: () => this.path(),
                modes: () => modes
            });
        }
    }
    __decorate([
        $mol_action
    ], $mol_file_base.prototype, "exists_cut", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "stat", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "created", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "modified", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "version", null);
    __decorate([
        $mol_mem_key
    ], $mol_file_base.prototype, "readable", null);
    __decorate([
        $mol_mem_key
    ], $mol_file_base.prototype, "writable", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "buffer", null);
    __decorate([
        $mol_action
    ], $mol_file_base.prototype, "stat_make", null);
    __decorate([
        $mol_mem_key
    ], $mol_file_base.prototype, "clone", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "exists", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "type", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "text_int", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "sub", null);
    __decorate([
        $mol_mem
    ], $mol_file_base.prototype, "size", null);
    __decorate([
        $mol_action
    ], $mol_file_base.prototype, "open", null);
    __decorate([
        $mol_mem_key
    ], $mol_file_base, "absolute", null);
    __decorate([
        $mol_action
    ], $mol_file_base, "flush", null);
    __decorate([
        $mol_action
    ], $mol_file_base, "watch_off", null);
    $.$mol_file_base = $mol_file_base;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_file extends $mol_file_base {
    }
    $.$mol_file = $mol_file;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    let $mol_rest_code;
    (function ($mol_rest_code) {
        $mol_rest_code[$mol_rest_code["Continue"] = 100] = "Continue";
        $mol_rest_code[$mol_rest_code["Switching protocols"] = 101] = "Switching protocols";
        $mol_rest_code[$mol_rest_code["Processing"] = 102] = "Processing";
        $mol_rest_code[$mol_rest_code["OK"] = 200] = "OK";
        $mol_rest_code[$mol_rest_code["Created"] = 201] = "Created";
        $mol_rest_code[$mol_rest_code["Accepted"] = 202] = "Accepted";
        $mol_rest_code[$mol_rest_code["Non-Authoritative Information"] = 203] = "Non-Authoritative Information";
        $mol_rest_code[$mol_rest_code["No Content"] = 204] = "No Content";
        $mol_rest_code[$mol_rest_code["Reset Content"] = 205] = "Reset Content";
        $mol_rest_code[$mol_rest_code["Partial Content"] = 206] = "Partial Content";
        $mol_rest_code[$mol_rest_code["Multi Status"] = 207] = "Multi Status";
        $mol_rest_code[$mol_rest_code["Already Reported"] = 208] = "Already Reported";
        $mol_rest_code[$mol_rest_code["IM Used"] = 226] = "IM Used";
        $mol_rest_code[$mol_rest_code["Multiple Choices"] = 300] = "Multiple Choices";
        $mol_rest_code[$mol_rest_code["Moved Permanently"] = 301] = "Moved Permanently";
        $mol_rest_code[$mol_rest_code["Found"] = 302] = "Found";
        $mol_rest_code[$mol_rest_code["See Other"] = 303] = "See Other";
        $mol_rest_code[$mol_rest_code["Not Modified"] = 304] = "Not Modified";
        $mol_rest_code[$mol_rest_code["Use Proxy"] = 305] = "Use Proxy";
        $mol_rest_code[$mol_rest_code["Temporary Redirect"] = 307] = "Temporary Redirect";
        $mol_rest_code[$mol_rest_code["Bad Request"] = 400] = "Bad Request";
        $mol_rest_code[$mol_rest_code["Unauthorized"] = 401] = "Unauthorized";
        $mol_rest_code[$mol_rest_code["Payment Required"] = 402] = "Payment Required";
        $mol_rest_code[$mol_rest_code["Forbidden"] = 403] = "Forbidden";
        $mol_rest_code[$mol_rest_code["Not Found"] = 404] = "Not Found";
        $mol_rest_code[$mol_rest_code["Method Not Allowed"] = 405] = "Method Not Allowed";
        $mol_rest_code[$mol_rest_code["Not Acceptable"] = 406] = "Not Acceptable";
        $mol_rest_code[$mol_rest_code["Proxy Authentication Required"] = 407] = "Proxy Authentication Required";
        $mol_rest_code[$mol_rest_code["Request Timeout"] = 408] = "Request Timeout";
        $mol_rest_code[$mol_rest_code["Conflict"] = 409] = "Conflict";
        $mol_rest_code[$mol_rest_code["Gone"] = 410] = "Gone";
        $mol_rest_code[$mol_rest_code["Length Required"] = 411] = "Length Required";
        $mol_rest_code[$mol_rest_code["Precondition Failed"] = 412] = "Precondition Failed";
        $mol_rest_code[$mol_rest_code["Request Entity Too Large"] = 413] = "Request Entity Too Large";
        $mol_rest_code[$mol_rest_code["Request URI Too Long"] = 414] = "Request URI Too Long";
        $mol_rest_code[$mol_rest_code["Unsupported Media Type"] = 415] = "Unsupported Media Type";
        $mol_rest_code[$mol_rest_code["Requested Range Not Satisfiable"] = 416] = "Requested Range Not Satisfiable";
        $mol_rest_code[$mol_rest_code["Expectation Failed"] = 417] = "Expectation Failed";
        $mol_rest_code[$mol_rest_code["Teapot"] = 418] = "Teapot";
        $mol_rest_code[$mol_rest_code["Unprocessable Entity"] = 422] = "Unprocessable Entity";
        $mol_rest_code[$mol_rest_code["Locked"] = 423] = "Locked";
        $mol_rest_code[$mol_rest_code["Failed Dependency"] = 424] = "Failed Dependency";
        $mol_rest_code[$mol_rest_code["Upgrade Required"] = 426] = "Upgrade Required";
        $mol_rest_code[$mol_rest_code["Precondition Required"] = 428] = "Precondition Required";
        $mol_rest_code[$mol_rest_code["Too Many Requests"] = 429] = "Too Many Requests";
        $mol_rest_code[$mol_rest_code["Request Header Fields Too Large"] = 431] = "Request Header Fields Too Large";
        $mol_rest_code[$mol_rest_code["Unavailable For Legal Reasons"] = 451] = "Unavailable For Legal Reasons";
        $mol_rest_code[$mol_rest_code["Internal Server Error"] = 500] = "Internal Server Error";
        $mol_rest_code[$mol_rest_code["Not Implemented"] = 501] = "Not Implemented";
        $mol_rest_code[$mol_rest_code["Bad Gateway"] = 502] = "Bad Gateway";
        $mol_rest_code[$mol_rest_code["Service Unavailable"] = 503] = "Service Unavailable";
        $mol_rest_code[$mol_rest_code["Gateway Timeout"] = 504] = "Gateway Timeout";
        $mol_rest_code[$mol_rest_code["HTTP Version Not Supported"] = 505] = "HTTP Version Not Supported";
        $mol_rest_code[$mol_rest_code["Insufficient Storage"] = 507] = "Insufficient Storage";
        $mol_rest_code[$mol_rest_code["Loop Detected"] = 508] = "Loop Detected";
        $mol_rest_code[$mol_rest_code["Not Extended"] = 510] = "Not Extended";
        $mol_rest_code[$mol_rest_code["Network Authentication Required"] = 511] = "Network Authentication Required";
        $mol_rest_code[$mol_rest_code["Network Read Timeout Error"] = 598] = "Network Read Timeout Error";
        $mol_rest_code[$mol_rest_code["Network Connect Timeout Error"] = 599] = "Network Connect Timeout Error";
    })($mol_rest_code = $.$mol_rest_code || ($.$mol_rest_code = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function cause_serialize(cause) {
        return JSON.stringify(cause, null, '  ')
            .replace(/\(/, '<')
            .replace(/\)/, ' >');
    }
    function frame_normalize(frame) {
        return (typeof frame === 'string' ? frame : cause_serialize(frame))
            .trim()
            .replace(/at /gm, '   at ')
            .replace(/^(?!    +at )(.*)/gm, '    at | $1 (#)');
    }
    class $mol_error_mix extends AggregateError {
        cause;
        name = $$.$mol_func_name(this.constructor).replace(/^\$/, '') + '_Error';
        constructor(message, cause = {}, ...errors) {
            super(errors, message, { cause });
            this.cause = cause;
            const desc = Object.getOwnPropertyDescriptor(this, 'stack');
            const stack_get = () => desc?.get?.() ?? super.stack ?? desc?.value ?? this.message;
            Object.defineProperty(this, 'stack', {
                get: () => stack_get() + '\n' + [
                    this.cause ?? 'no cause',
                    ...this.errors.flatMap(e => [
                        String(e.stack),
                        ...e instanceof $mol_error_mix || !e.cause ? [] : [e.cause]
                    ])
                ].map(frame_normalize).join('\n')
            });
            // в nodejs, что б не дублировалось cause в консоли
            Object.defineProperty(this, 'cause', {
                get: () => cause
            });
        }
        static [Symbol.toPrimitive]() {
            return this.toString();
        }
        static toString() {
            return $$.$mol_func_name(this);
        }
        static make(...params) {
            return new this(...params);
        }
    }
    $.$mol_error_mix = $mol_error_mix;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function pass(data) {
        return data;
    }
    function $mol_error_fence(task, fallback, loading = pass) {
        try {
            return task();
        }
        catch (error) {
            let normalized;
            try {
                normalized = $mol_promise_like(error) ? loading(error) : fallback(error);
            }
            catch (sub_error) {
                normalized = $mol_promise_like(sub_error) ? sub_error : new $mol_error_mix(sub_error.message, { error }, sub_error);
            }
            if (normalized instanceof Error || $mol_promise_like(normalized)) {
                $mol_fail_hidden(normalized);
            }
            return normalized;
        }
    }
    $.$mol_error_fence = $mol_error_fence;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_error_enriched(cause, cb) {
        return $mol_error_fence(cb, e => new $mol_error_mix(e.message, cause, e));
    }
    $.$mol_error_enriched = $mol_error_enriched;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_parse(text, type = 'application/xhtml+xml') {
        const parser = new $mol_dom_context.DOMParser();
        const doc = parser.parseFromString(text, type);
        const error = doc.getElementsByTagName('parsererror');
        if (error.length)
            throw new Error(error[0].textContent);
        return doc;
    }
    $.$mol_dom_parse = $mol_dom_parse;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_fetch_response extends $mol_object {
        native;
        request;
        status() {
            const types = ['unknown', 'inform', 'success', 'redirect', 'wrong', 'failed'];
            return types[Math.floor(this.native.status / 100)];
        }
        code() {
            return this.native.status;
        }
        ok() {
            return this.native.ok;
        }
        message() {
            return $mol_rest_code[this.code()] || `HTTP Error ${this.code()}`;
        }
        headers() {
            return this.native.headers;
        }
        mime() {
            return this.headers().get('content-type');
        }
        stream() {
            return this.native.body;
        }
        text() {
            const buffer = this.buffer();
            const mime = this.mime() || '';
            const [, charset] = /charset=(.*)/.exec(mime) || [, 'utf-8'];
            const decoder = new TextDecoder(charset);
            return decoder.decode(buffer);
        }
        json() {
            return $mol_error_enriched(this, () => $mol_wire_sync(this.native).json());
        }
        blob() {
            return $mol_error_enriched(this, () => $mol_wire_sync(this.native).blob());
        }
        buffer() {
            return $mol_error_enriched(this, () => $mol_wire_sync(this.native).arrayBuffer());
        }
        xml() {
            return $mol_dom_parse(this.text(), 'application/xml');
        }
        xhtml() {
            return $mol_dom_parse(this.text(), 'application/xhtml+xml');
        }
        html() {
            return $mol_dom_parse(this.text(), 'text/html');
        }
    }
    __decorate([
        $mol_action
    ], $mol_fetch_response.prototype, "stream", null);
    __decorate([
        $mol_action
    ], $mol_fetch_response.prototype, "text", null);
    __decorate([
        $mol_action
    ], $mol_fetch_response.prototype, "xml", null);
    __decorate([
        $mol_action
    ], $mol_fetch_response.prototype, "xhtml", null);
    __decorate([
        $mol_action
    ], $mol_fetch_response.prototype, "html", null);
    $.$mol_fetch_response = $mol_fetch_response;
    class $mol_fetch_request extends $mol_object {
        native;
        response_async() {
            const controller = new AbortController();
            let done = false;
            const request = new Request(this.native, { signal: controller.signal });
            const promise = fetch(request).finally(() => {
                done = true;
            });
            return Object.assign(promise, {
                destructor: () => {
                    // Abort of done request breaks response parsing
                    if (!done && !controller.signal.aborted)
                        controller.abort();
                },
            });
        }
        response() {
            const native = $mol_error_enriched(this, () => $mol_wire_sync(this).response_async());
            return this.$.$mol_fetch_response.make({
                native,
                request: this
            });
        }
        success() {
            const response = this.response();
            if (response.status() === 'success')
                return response;
            throw new Error(response.message(), { cause: response });
        }
    }
    __decorate([
        $mol_action
    ], $mol_fetch_request.prototype, "response", null);
    $.$mol_fetch_request = $mol_fetch_request;
    class $mol_fetch extends $mol_object {
        static request(input, init) {
            return this.$.$mol_fetch_request.make({
                native: new Request(input, init)
            });
        }
        static response(input, init) {
            return this.request(input, init).response();
        }
        static success(input, init) {
            return this.request(input, init).success();
        }
        static stream(input, init) {
            return this.success(input, init).stream();
        }
        static text(input, init) {
            return this.success(input, init).text();
        }
        static json(input, init) {
            return this.success(input, init).json();
        }
        static blob(input, init) {
            return this.success(input, init).blob();
        }
        static buffer(input, init) {
            return this.success(input, init).buffer();
        }
        static xml(input, init) {
            return this.success(input, init).xml();
        }
        static xhtml(input, init) {
            return this.success(input, init).xhtml();
        }
        static html(input, init) {
            return this.success(input, init).html();
        }
    }
    __decorate([
        $mol_action
    ], $mol_fetch, "request", null);
    $.$mol_fetch = $mol_fetch;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_file_webdav extends $mol_file_base {
        static relative(path) {
            return this.absolute(new URL(path, this.base).toString());
        }
        resolve(path) {
            let res = this.path() + '/' + path;
            while (true) {
                let prev = res;
                // foo/../ -> /
                res = res.replace(/\/[^\/.]+\/\.\.\//, '/');
                if (prev === res)
                    break;
            }
            // http://localhost/.. -> http://localhost
            res = res.replace(/\/\.\.\/?$/, '');
            if (res === this.path())
                return this;
            return this.constructor.absolute(res);
        }
        static headers() { return {}; }
        headers() { return this.constructor.headers(); }
        fetch(init) {
            return this.$.$mol_fetch.success(this.path(), {
                ...init,
                headers: {
                    ...this.headers(),
                    ...init.headers,
                }
            });
        }
        read() {
            try {
                const response = this.fetch({});
                return new Uint8Array(response.buffer());
            }
            catch (error) {
                if (error instanceof Error
                    && error.cause instanceof $mol_fetch_response
                    && error.cause.native.status === 404)
                    return new Uint8Array;
                $mol_fail_hidden(error);
            }
        }
        write(body) { this.fetch({ method: 'PUT', body }); }
        ensure() { this.fetch({ method: 'MKCOL' }); }
        drop() { this.fetch({ method: 'DELETE' }); }
        copy(to) {
            this.fetch({
                method: 'COPY',
                headers: { Destination: to }
            });
        }
        kids() {
            const response = this.fetch({ method: 'PROPFIND' });
            const xml = response.xml();
            const result = [];
            for (const multistatus of xml.childNodes) {
                if (multistatus.nodeName !== 'D:multistatus')
                    continue;
                for (const response of multistatus.childNodes) {
                    let path;
                    if (response.nodeName === 'D:href')
                        path = response.textContent ?? '';
                    if (!path)
                        continue;
                    if (response.nodeName !== 'D:propstat')
                        continue;
                    const stat = this.webdav_stat_make(response);
                    const file = this.resolve(path);
                    file.stat(stat, 'virt');
                    result.push(file);
                }
            }
            return result;
        }
        webdav_stat_make(prop_stat) {
            const stat = this.stat_make(0);
            for (const prop of prop_stat.childNodes) {
                if (prop.nodeName !== 'D:prop')
                    continue;
                for (const value of prop.childNodes) {
                    const name = value.nodeName;
                    const text = value.textContent ?? '';
                    if (name === 'D:getcontenttype') {
                        stat.type = text.endsWith('directory') ? 'dir' : 'file';
                    }
                    if (name === 'D:getcontentlength') {
                        stat.size = Number(value.textContent || '0');
                        if (Number.isNaN(stat.size))
                            stat.size = 0;
                    }
                    if (name === 'D:getlastmodified')
                        stat.modified = new Date(text).getTime();
                    if (name === 'D:creationdate')
                        stat.created = new Date(text).getTime();
                }
            }
            return stat;
        }
        readable(opts) {
            return this.fetch({
                headers: !opts.start ? {} : {
                    'Range': `bytes=${opts.start}-${opts.end ?? ''}`
                }
            }).stream() || $mol_fail(new Error('Not found'));
        }
        info() {
            return this.kids().at(0)?.stat() ?? null;
        }
    }
    __decorate([
        $mol_mem_key
    ], $mol_file_webdav.prototype, "readable", null);
    $.$mol_file_webdav = $mol_file_webdav;
})($ || ($ = {}));

;

var $node = $node || {}
void function( module ) { var exports = module.exports = this; function require( id ) { return $node[ id.replace( /^.\// , "mol/" ) ] }; 
;
module.exports = function (webpackConf) {
  let babelLoader = Object.assign({}, webpackConf.module.loaders[0]);
  babelLoader.exclude = [];
  babelLoader.test = /mokit[\s\S]+\.js$/;
  webpackConf.module.loaders.push(babelLoader);
};
;

$node[ "mol/webpack.config" ] = $node[ "mol/webpack.config.js" ] = module.exports }.call( {} , {} )
;
"use strict";
var $;
(function ($) {
    class $mol_file_web extends $mol_file_webdav {
        static base = new URL('.', $mol_dom_context.document?.currentScript?.['src'] ?? globalThis.location.href).toString();
        // Вотчер выключен, версия всегда будет одна
        // Если пустая строка - будет считаться, что файла нет
        version() { return '1'; }
        // Ворнинги подавляем, иначе в каждом приложении, загружающим локали, будет ворнинг
        // override watcher() { return { destructor() {} }}
        info() {
            // Директории не поддерживаются
            try {
                const response = this.fetch({ method: 'HEAD' });
                const headers = response.headers();
                let size = Number(headers.get('Content-Length'));
                if (Number.isNaN(size))
                    size = 0;
                const last = headers.get('Last-Modified');
                const mtime = last ? new Date(last).getTime() : Date.now();
                return this.stat_make(size, mtime);
            }
            catch (error) {
                if (error instanceof Error
                    && error.cause instanceof $mol_fetch_response
                    && error.cause.native.status === 404)
                    return null;
                $mol_fail_hidden(error);
            }
        }
    }
    $.$mol_file_web = $mol_file_web;
    $.$mol_file = $mol_file_web;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Localisation in $mol framework
     * @see https://mol.hyoo.ru/#!section=docs/=s5aqnb_odub8l
     */
    class $mol_locale extends $mol_object {
        static lang_default() {
            return 'en';
        }
        static lang(next) {
            return this.$.$mol_state_local.value('locale', next) || $mol_dom_context.navigator.language.replace(/-.*/, '') || this.lang_default();
        }
        static langs_rtl() {
            return ['ar', 'he', 'fa', 'ur', 'yi', 'ps', 'ug', 'sd'];
        }
        static direction() {
            const lang = this.lang();
            let direction;
            try {
                direction = new Intl.Locale(lang).getTextInfo().direction;
            }
            catch (e) {
                $mol_fail_log(e);
            }
            return direction ?? (this.langs_rtl().includes(lang) ? 'rtl' : 'ltr');
        }
        static source(lang) {
            return JSON.parse(this.$.$mol_file.relative(`web.locale=${lang}.json`).text().toString());
        }
        static texts(lang, next) {
            if (next)
                return next;
            try {
                return this.source(lang).valueOf();
            }
            catch (error) {
                if ($mol_fail_catch(error)) {
                    const def = this.lang_default();
                    if (lang === def)
                        throw error;
                }
            }
            return {};
        }
        static text(key) {
            const lang = this.lang();
            const target = this.texts(lang)[key];
            if (target)
                return target;
            this.warn(key);
            const en = this.texts('en')[key];
            if (!en)
                return key;
            return en;
        }
        static warn(key) {
            console.warn(`Not translated to "${this.lang()}": ${key}`);
            return null;
        }
    }
    __decorate([
        $mol_mem
    ], $mol_locale, "lang_default", null);
    __decorate([
        $mol_mem
    ], $mol_locale, "lang", null);
    __decorate([
        $mol_mem
    ], $mol_locale, "direction", null);
    __decorate([
        $mol_mem_key
    ], $mol_locale, "source", null);
    __decorate([
        $mol_mem_key
    ], $mol_locale, "texts", null);
    __decorate([
        $mol_mem_key
    ], $mol_locale, "text", null);
    __decorate([
        $mol_mem_key
    ], $mol_locale, "warn", null);
    $.$mol_locale = $mol_locale;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Marker on top of another component with tracking of its position.
         */
        class $mol_follower extends $.$mol_follower {
            pos() {
                const self_rect = this.view_rect();
                const prev = $mol_wire_probe(() => this.pos());
                const anchor_rect = this.Anchor()?.view_rect();
                if (!anchor_rect)
                    return null;
                const size = this.$.$mol_window.size();
                const offset = this.offset();
                const align = this.align();
                const width = self_rect?.width ?? 0;
                const height = self_rect?.height ?? 0;
                let left = Math.floor(+width * align[0]
                    + anchor_rect.left
                    + offset[0] * anchor_rect.width);
                const base_left = (prev?.left ?? 0) - (self_rect?.left ?? 0);
                left = Math.max(0, Math.min(left, size.width - width)) + base_left;
                let top = Math.floor(+height * align[1]
                    + anchor_rect.top
                    + offset[1] * anchor_rect.height);
                const base_top = (prev?.top ?? 0) - (self_rect?.top ?? 0);
                top = Math.max(0, Math.min(top, size.height - height)) + base_top;
                return { left, top };
            }
            locale() { return this.$.$mol_locale; }
            transform() {
                const pos = this.pos();
                if (!pos)
                    return 'scale(0)';
                const { left, top } = pos;
                return `translate( ${left}px, ${top}px )`;
            }
        }
        __decorate([
            $mol_mem
        ], $mol_follower.prototype, "pos", null);
        __decorate([
            $mol_mem
        ], $mol_follower.prototype, "transform", null);
        $$.$mol_follower = $mol_follower;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/follower/follower.view.css", "[mol_follower] {\n\tposition: absolute;\n\ttop: 0;\n\tleft: 0;\n\ttransition: none;\n}\n");
})($ || ($ = {}));

;
	($.$mol_pop) = class $mol_pop extends ($.$mol_view) {
		align(){
			return "bottom_center";
		}
		bubble(){
			return null;
		}
		Anchor(){
			return null;
		}
		bubble_offset(){
			return [0, 1];
		}
		bubble_align(){
			return [0, 0];
		}
		anchor_visible(){
			return false;
		}
		bubble_content(){
			return [];
		}
		height_max(){
			return 9999;
		}
		Bubble(){
			const obj = new this.$.$mol_pop_bubble();
			(obj.visible) = () => ((this.anchor_visible()));
			(obj.content) = () => ((this.bubble_content()));
			(obj.height_max) = () => ((this.height_max()));
			return obj;
		}
		Follower(){
			const obj = new this.$.$mol_follower();
			(obj.offset) = () => ((this.bubble_offset()));
			(obj.align) = () => ((this.bubble_align()));
			(obj.Anchor) = () => ((this.Anchor()));
			(obj.Sub) = () => ((this.Bubble()));
			return obj;
		}
		showed(next){
			if(next !== undefined) return next;
			return false;
		}
		align_vert(){
			return "";
		}
		align_hor(){
			return "";
		}
		direction(){
			return "ltr";
		}
		align_enriched(){
			return (this.align());
		}
		prefer(){
			return "vert";
		}
		auto(){
			return [(this.bubble())];
		}
		sub(){
			return [(this.Anchor())];
		}
		sub_visible(){
			return [(this.Anchor()), (this.Follower())];
		}
	};
	($mol_mem(($.$mol_pop.prototype), "Bubble"));
	($mol_mem(($.$mol_pop.prototype), "Follower"));
	($mol_mem(($.$mol_pop.prototype), "showed"));
	($.$mol_pop_bubble) = class $mol_pop_bubble extends ($.$mol_view) {
		content(){
			return [];
		}
		height_max(){
			return 9999;
		}
		visible(){
			return false;
		}
		sub(){
			return (this.content());
		}
		style(){
			return {...(super.style()), "maxHeight": (this.height_max())};
		}
		attr(){
			return {
				...(super.attr()), 
				"mol_pop_bubble_visible": (this.visible()), 
				"tabindex": 0, 
				"popover": "manual"
			};
		}
	};


;
"use strict";
var $;
(function ($) {
    /**
     * Z-index values for layers
     * https://page.hyoo.ru/#!=xthcpx_wqmiba
     */
    $.$mol_layer = $mol_style_prop('mol_layer', [
        'hover',
        'focus',
        'speck',
        'float',
        'popup',
    ]);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/layer/layer.css", ":root {\n\t--mol_layer_hover: 1;\n\t--mol_layer_focus: 2;\n\t--mol_layer_speck: 3;\n\t--mol_layer_float: 4;\n\t--mol_layer_popup: 5;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * `Bubble` that can be shown anchored to `Anchor` element.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_pop_demo
         */
        class $mol_pop extends $.$mol_pop {
            showed(next = false) {
                this.focused();
                return next;
            }
            anchor_visible() {
                const rect = this.Anchor().view_rect();
                if (!rect)
                    return false;
                const size = this.$.$mol_window.size();
                return rect.top > 0 && rect.left > 0 && rect.bottom <= size.height && rect.right <= size.width;
            }
            sub_visible() {
                return [
                    this.Anchor(),
                    ...this.showed() ? [this.Follower()] : [],
                ];
            }
            height_max() {
                const viewport = this.$.$mol_window.size();
                const rect_bubble = this.view_rect();
                const align = this.align_vert();
                if (align === 'bottom')
                    return (viewport.height - rect_bubble.bottom);
                if (align === 'top')
                    return rect_bubble.top;
                return 0;
            }
            align() {
                switch (this.prefer()) {
                    case 'hor': return `${this.align_hor()}_${this.align_vert()}`;
                    case 'vert': return `${this.align_vert()}_${this.align_hor()}`;
                    default: return this.prefer();
                }
            }
            align_vert() {
                const rect_pop = this.view_rect();
                if (!rect_pop)
                    return 'suspense';
                const viewport = this.$.$mol_window.size();
                return rect_pop.top > viewport.height / 2 ? 'top' : 'bottom';
            }
            align_hor() {
                const rect_pop = this.view_rect();
                if (!rect_pop)
                    return 'suspense';
                const viewport = this.$.$mol_window.size();
                return rect_pop.left > viewport.width / 2 ? 'left' : 'right';
            }
            direction() { return this.$.$mol_locale.direction(); }
            align_enriched() {
                const align = this.align();
                const rtl = this.direction() === 'rtl';
                const start = rtl ? 'right' : 'left';
                const end = rtl ? 'left' : 'right';
                return align.replace('start', start).replace('end', end);
            }
            bubble_offset() {
                const tags = new Set(this.align_enriched().split('_'));
                if (tags.has('suspense'))
                    return [0, 0];
                const hor = tags.has('right') ? 'right' : tags.has('left') ? 'left' : 'center';
                const vert = tags.has('bottom') ? 'bottom' : tags.has('top') ? 'top' : 'center';
                if ([...tags][0] === hor) {
                    return [
                        { left: 0, center: .5, right: 1 }[hor],
                        { top: 1, center: .5, bottom: 0 }[vert],
                    ];
                }
                else {
                    return [
                        { left: 1, center: .5, right: 0 }[hor],
                        { top: 0, center: .5, bottom: 1 }[vert],
                    ];
                }
            }
            bubble_align() {
                const tags = new Set(this.align_enriched().split('_'));
                if (tags.has('suspense'))
                    return [-.5, -.5];
                const hor = tags.has('right') ? 'right' : tags.has('left') ? 'left' : 'center';
                const vert = tags.has('bottom') ? 'bottom' : tags.has('top') ? 'top' : 'center';
                return [
                    { left: -1, center: -.5, right: 0, suspense: -.5 }[hor],
                    { top: -1, center: -.5, bottom: 0, suspense: -.5 }[vert],
                ];
            }
            bubble() {
                if (!this.showed())
                    return;
                this.Bubble().dom_node().showPopover?.();
            }
        }
        __decorate([
            $mol_mem
        ], $mol_pop.prototype, "showed", null);
        __decorate([
            $mol_mem
        ], $mol_pop.prototype, "anchor_visible", null);
        __decorate([
            $mol_mem
        ], $mol_pop.prototype, "sub_visible", null);
        __decorate([
            $mol_mem
        ], $mol_pop.prototype, "height_max", null);
        __decorate([
            $mol_mem
        ], $mol_pop.prototype, "align", null);
        __decorate([
            $mol_mem
        ], $mol_pop.prototype, "align_vert", null);
        __decorate([
            $mol_mem
        ], $mol_pop.prototype, "align_hor", null);
        __decorate([
            $mol_mem
        ], $mol_pop.prototype, "bubble_offset", null);
        __decorate([
            $mol_mem
        ], $mol_pop.prototype, "bubble_align", null);
        __decorate([
            $mol_mem
        ], $mol_pop.prototype, "bubble", null);
        $$.$mol_pop = $mol_pop;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/pop/pop.view.css", "@keyframes mol_pop_show {\n\tfrom {\n\t\topacity: 0;\n\t}\n}\n\n[mol_pop] {\n\tposition: relative;\n\tdisplay: inline-flex;\n}\n\n[mol_pop_bubble] {\n\tborder: none;\n\tpadding: 0;\n\tmargin: 0;\n\tcolor: var(--mol_theme_text);\n\tbox-shadow: 0 0 1rem hsla(0,0%,0%,.5);\n\tborder-radius: var(--mol_gap_round);\n\tposition: fixed;\n\tz-index: var(--mol_layer_popup);\n\tbackground: var(--mol_theme_back);\n\t/* overflow: hidden;\n\toverflow-y: scroll;\n\toverflow-y: overlay; */\n\tword-break: normal;\n\twidth: max-content;\n\t/* height: max-content; */\n\tflex-direction: column;\n\tmax-width: 100vw;\n\tmax-height: 80vw;\n\tcontain: paint;\n\ttransition-property: opacity;\n\t/* Safari ios layer fix, https://t.me/mam_mol/170017 */\n\ttransform: translateZ(0);\n\tanimation: mol_pop_show .1s ease-in;\n}\n\n[mol_pop_bubble]:where(:not([mol_pop_bubble_visible])) {\n\tvisibility: hidden;\n}\n\n:where( [mol_pop_bubble] > * ) {\n\tbackground: var(--mol_theme_card);\n}\n\n[mol_pop_bubble][mol_scroll] {\n\tbackground: var(--mol_theme_back);\n}\n\n[mol_pop_bubble]:focus {\n\toutline: none;\n}\n");
})($ || ($ = {}));

;
	($.$mol_speck) = class $mol_speck extends ($.$mol_view) {
		value(){
			return null;
		}
		theme(){
			return "$mol_theme_accent";
		}
		sub(){
			return [(this.value())];
		}
	};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/speck/speck.view.css", "[mol_speck] {\n\tfont-size: .75rem;\n\tborder-radius: 1rem;\n\tmargin: -0.5rem -0.2rem;\n\talign-self: flex-start;\n\tmin-height: 1em;\n\tmin-width: .75rem;\n\tvertical-align: sub;\n\tpadding: 0 .2rem;\n\tposition: absolute;\n\tz-index: var(--mol_layer_speck);\n\ttext-align: center;\n\tline-height: .9;\n\tdisplay: inline-block;\n\twhite-space: nowrap;\n\ttext-overflow: ellipsis;\n\tuser-select: none;\n\tbox-shadow: 0 0 3px rgba(0,0,0,.5);\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_button) = class $mol_button extends ($.$mol_view) {
		event_activate(next){
			if(next !== undefined) return next;
			return null;
		}
		activate(next){
			return (this.event_activate(next));
		}
		clicks(next){
			if(next !== undefined) return next;
			return null;
		}
		event_key_press(next){
			if(next !== undefined) return next;
			return null;
		}
		key_press(next){
			return (this.event_key_press(next));
		}
		disabled(){
			return false;
		}
		tab_index(){
			return 0;
		}
		hint(){
			return "";
		}
		hint_safe(){
			return (this.hint());
		}
		error(){
			return "";
		}
		enabled(){
			return true;
		}
		click(next){
			if(next !== undefined) return next;
			return null;
		}
		event_click(next){
			if(next !== undefined) return next;
			return null;
		}
		status(next){
			if(next !== undefined) return next;
			return [];
		}
		event(){
			return {
				...(super.event()), 
				"click": (next) => (this.activate(next)), 
				"dblclick": (next) => (this.clicks(next)), 
				"keydown": (next) => (this.key_press(next))
			};
		}
		attr(){
			return {
				...(super.attr()), 
				"disabled": (this.disabled()), 
				"role": "button", 
				"tabindex": (this.tab_index()), 
				"title": (this.hint_safe())
			};
		}
		sub(){
			return [(this.title())];
		}
		Speck(){
			const obj = new this.$.$mol_speck();
			(obj.value) = () => ((this.error()));
			return obj;
		}
	};
	($mol_mem(($.$mol_button.prototype), "event_activate"));
	($mol_mem(($.$mol_button.prototype), "clicks"));
	($mol_mem(($.$mol_button.prototype), "event_key_press"));
	($mol_mem(($.$mol_button.prototype), "click"));
	($mol_mem(($.$mol_button.prototype), "event_click"));
	($mol_mem(($.$mol_button.prototype), "status"));
	($mol_mem(($.$mol_button.prototype), "Speck"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Simple button.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_button_demo
         */
        class $mol_button extends $.$mol_button {
            disabled() {
                return !this.enabled();
            }
            event_activate(next) {
                if (!next)
                    return;
                if (!this.enabled())
                    return;
                try {
                    this.event_click(next);
                    this.click(next);
                    this.status([null]);
                }
                catch (error) {
                    // Calling actions from catch section, if throwing promise breaks idempotency
                    Promise.resolve().then(() => this.status([error]));
                    $mol_fail_hidden(error);
                }
            }
            event_key_press(event) {
                if (event.keyCode === $mol_keyboard_code.enter) {
                    return this.activate(event);
                }
            }
            tab_index() {
                return this.enabled() ? super.tab_index() : -1;
            }
            error() {
                const error = this.status()?.[0];
                if (!error)
                    return '';
                if ($mol_promise_like(error)) {
                    return $mol_fail_hidden(error);
                }
                return this.$.$mol_error_message(error);
            }
            hint_safe() {
                try {
                    return this.hint();
                }
                catch (error) {
                    $mol_fail_log(error);
                    return '';
                }
            }
            sub_visible() {
                return [
                    ...this.error() ? [this.Speck()] : [],
                    ...this.sub(),
                ];
            }
        }
        $$.$mol_button = $mol_button;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/button/button.view.css", "[mol_button] {\n\tborder: none;\n\tfont: inherit;\n\tdisplay: inline-flex;\n\tflex-shrink: 0;\n\ttext-decoration: inherit;\n\tcursor: inherit;\n\tposition: relative;\n\tbox-sizing: border-box;\n\tword-break: normal;\n\tcursor: default;\n\tuser-select: none;\n\t-webkit-user-select: none;\n\tborder-radius: var(--mol_gap_round);\n\tbackground: transparent;\n\tcolor: inherit;\n}\n\n[mol_button]:where(:not(:disabled)):hover {\n\tz-index: var(--mol_layer_hover);\n}\n\n[mol_button]:focus {\n\toutline: none;\n\tz-index: var(--mol_layer_focus);\n}\n");
})($ || ($ = {}));

;
	($.$mol_button_typed) = class $mol_button_typed extends ($.$mol_button) {
		minimal_height(){
			return 40;
		}
		minimal_width(){
			return 40;
		}
	};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/button/typed/typed.view.css", "[mol_button_typed] {\n\talign-content: center;\n\talign-items: center;\n\tpadding: var(--mol_gap_text);\n\tborder-radius: var(--mol_gap_round);\n\tgap: var(--mol_gap_space);\n\tuser-select: none;\n\tcursor: pointer;\n\tmin-width: 2.5rem;\n\tmin-height: 2.5rem;\n}\n\n[mol_button_typed][disabled] {\n\tpointer-events: none;\n}\n\n[mol_button_typed]:hover ,\n[mol_button_typed]:focus-visible {\n\tbox-shadow: inset 0 0 0 100vmax var(--mol_theme_hover);\n}\n\n[mol_button_typed]:active {\n\tcolor: var(--mol_theme_focus);\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_button_minor) = class $mol_button_minor extends ($.$mol_button_typed) {};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/button/minor/minor.view.css", "[mol_button_minor]:where(:not([disabled])) {\n\tcolor: var(--mol_theme_control);\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_check) = class $mol_check extends ($.$mol_button_minor) {
		checked(next){
			if(next !== undefined) return next;
			return false;
		}
		aria_checked(){
			return "false";
		}
		aria_role(){
			return "checkbox";
		}
		Icon(){
			return null;
		}
		title(){
			return "";
		}
		Title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		label(){
			return [(this.Title())];
		}
		attr(){
			return {
				...(super.attr()), 
				"mol_check_checked": (this.checked()), 
				"aria-checked": (this.aria_checked()), 
				"role": (this.aria_role())
			};
		}
		sub(){
			return [(this.Icon()), (this.label())];
		}
	};
	($mol_mem(($.$mol_check.prototype), "checked"));
	($mol_mem(($.$mol_check.prototype), "Title"));


;
"use strict";
var $;
(function ($) {
    class $mol_dom_transfer extends $mol_object {
        native;
        static wrap(native) {
            return new this(native);
        }
        constructor(native) {
            super();
            this.native = native;
        }
        get(type) {
            return this.native.getData(type);
        }
        files() {
            return $mol_wire_sync(this.native.files);
        }
    }
    __decorate([
        $mol_action
    ], $mol_dom_transfer.prototype, "files", null);
    __decorate([
        $mol_action
    ], $mol_dom_transfer, "wrap", null);
    $.$mol_dom_transfer = $mol_dom_transfer;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_dom_event extends $mol_object {
        native;
        static wrap(event) {
            return new this(event);
        }
        constructor(native) {
            super();
            this.native = native;
        }
        prevented(next) {
            if (next)
                this.native.preventDefault();
            return this.native.defaultPrevented;
        }
        transfer() {
            const transfer = this.native instanceof ClipboardEvent ? this.native.clipboardData
                : this.native instanceof DragEvent ? this.native.dataTransfer
                    : null;
            return transfer && $mol_dom_transfer.wrap(transfer);
        }
    }
    __decorate([
        $mol_action
    ], $mol_dom_event.prototype, "prevented", null);
    __decorate([
        $mol_action
    ], $mol_dom_event.prototype, "transfer", null);
    __decorate([
        $mol_action
    ], $mol_dom_event, "wrap", null);
    $.$mol_dom_event = $mol_dom_event;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/check/check.css", "[mol_check] {\n\tflex: 0 0 auto;\n\tjustify-content: flex-start;\n\talign-content: center;\n\t/* align-items: flex-start; */\n\tborder: none;\n\tfont-weight: inherit;\n\tbox-shadow: none;\n\ttext-align: start;\n\tdisplay: inline-flex;\n\tflex-wrap: nowrap;\n}\n\n[mol_check_title] {\n\tflex-shrink: 1;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Checkbox UI component. See Variants for more concrete implementations.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_check_box_demo
         */
        class $mol_check extends $.$mol_check {
            click(next) {
                const event = next ? $mol_dom_event.wrap(next) : null;
                if (event?.prevented())
                    return;
                event?.prevented(true);
                this.checked(!this.checked());
            }
            sub() {
                return [
                    ...$mol_maybe(this.Icon()),
                    ...this.label(),
                ];
            }
            label() {
                return this.title() ? super.label() : [];
            }
            aria_checked() {
                return String(this.checked());
            }
        }
        $$.$mol_check = $mol_check;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_pick) = class $mol_pick extends ($.$mol_pop) {
		keydown(next){
			if(next !== undefined) return next;
			return null;
		}
		trigger_enabled(){
			return true;
		}
		clicks(next){
			if(next !== undefined) return next;
			return null;
		}
		trigger_content(){
			return [(this.title())];
		}
		hint(){
			return "";
		}
		Trigger(){
			const obj = new this.$.$mol_check();
			(obj.minimal_width) = () => (40);
			(obj.minimal_height) = () => (40);
			(obj.enabled) = () => ((this.trigger_enabled()));
			(obj.checked) = (next) => ((this.showed(next)));
			(obj.clicks) = (next) => ((this.clicks(next)));
			(obj.sub) = () => ((this.trigger_content()));
			(obj.hint) = () => ((this.hint()));
			return obj;
		}
		event(){
			return {...(super.event()), "keydown": (next) => (this.keydown(next))};
		}
		Anchor(){
			return (this.Trigger());
		}
	};
	($mol_mem(($.$mol_pick.prototype), "keydown"));
	($mol_mem(($.$mol_pick.prototype), "clicks"));
	($mol_mem(($.$mol_pick.prototype), "Trigger"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Pop-up display and hide by mouse click, also hide by unfocus.
         * Based on [mol_pop](https://mol.hyoo.ru/#!section=demos/demo=mol_pop_demo) component.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_pick_demo
         */
        class $mol_pick extends $.$mol_pick {
            keydown(event) {
                if (!this.trigger_enabled())
                    return;
                if (event.defaultPrevented)
                    return;
                if (event.keyCode === $mol_keyboard_code.escape) {
                    if (!this.showed())
                        return;
                    event.preventDefault();
                    this.showed(false);
                }
            }
        }
        $$.$mol_pick = $mol_pick;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/pick/pick.view.css", "[mol_pick_trigger] {\n\talign-items: center;\n\tflex-grow: 1;\n}\n");
})($ || ($ = {}));

;
	($.$mol_paragraph) = class $mol_paragraph extends ($.$mol_view) {
		line_height(){
			return 24;
		}
		letter_width(){
			return 7;
		}
		width_limit(){
			return +Infinity;
		}
		row_width(){
			return 0;
		}
		sub(){
			return [(this.title())];
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_paragraph extends $.$mol_paragraph {
            maximal_width() {
                let width = 0;
                const letter = this.letter_width();
                for (const kid of this.sub()) {
                    if (!kid)
                        continue;
                    if (kid instanceof $mol_view) {
                        width += kid.maximal_width();
                    }
                    else if (typeof kid !== 'object') {
                        width += String(kid).length * letter;
                    }
                }
                return width;
            }
            width_limit() {
                return this.$.$mol_window.size().width;
            }
            minimal_width() {
                return this.letter_width();
            }
            row_width() {
                return Math.max(Math.min(this.width_limit(), this.maximal_width()), this.letter_width());
            }
            minimal_height() {
                return Math.max(1, Math.ceil(this.maximal_width() / this.row_width())) * this.line_height();
            }
        }
        __decorate([
            $mol_mem
        ], $mol_paragraph.prototype, "maximal_width", null);
        __decorate([
            $mol_mem
        ], $mol_paragraph.prototype, "row_width", null);
        __decorate([
            $mol_mem
        ], $mol_paragraph.prototype, "minimal_height", null);
        $$.$mol_paragraph = $mol_paragraph;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/paragraph/paragraph.view.css", ":where([mol_paragraph]) {\n\tmargin: 0;\n\tmax-width: 100%;\n}\n");
})($ || ($ = {}));

;
	($.$mol_dimmer) = class $mol_dimmer extends ($.$mol_paragraph) {
		parts(){
			return [];
		}
		string(id){
			return "";
		}
		haystack(){
			return "";
		}
		needle(){
			return "";
		}
		sub(){
			return (this.parts());
		}
		Low(id){
			const obj = new this.$.$mol_paragraph();
			(obj.sub) = () => ([(this.string(id))]);
			return obj;
		}
		High(id){
			const obj = new this.$.$mol_paragraph();
			(obj.sub) = () => ([(this.string(id))]);
			return obj;
		}
	};
	($mol_mem_key(($.$mol_dimmer.prototype), "Low"));
	($mol_mem_key(($.$mol_dimmer.prototype), "High"));


;
"use strict";

;
"use strict";

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    let x = /x/[Symbol.matchAll];
    /** Type safe reguar expression builder */
    class $mol_regexp extends RegExp {
        groups;
        /** Prefer to use $mol_regexp.from */
        constructor(source, flags = 'gsu', groups = []) {
            super(source, flags);
            this.groups = groups;
        }
        *[Symbol.matchAll](str) {
            const index = this.lastIndex;
            this.lastIndex = 0;
            try {
                while (this.lastIndex < str.length) {
                    const found = this.exec(str);
                    if (!found)
                        break;
                    yield found;
                }
            }
            finally {
                this.lastIndex = index;
            }
        }
        /** Parses input and returns found capture groups or null */
        [Symbol.match](str) {
            const res = [...this[Symbol.matchAll](str)].filter(r => r.groups).map(r => r[0]);
            if (!res.length)
                return null;
            return res;
        }
        /** Splits string by regexp edges */
        [Symbol.split](str) {
            const res = [];
            let token_last = null;
            for (let token of this[Symbol.matchAll](str)) {
                if (token.groups && (token_last ? token_last.groups : true))
                    res.push('');
                res.push(token[0]);
                token_last = token;
            }
            if (!res.length)
                res.push('');
            return res;
        }
        test(str) {
            return Boolean(str.match(this));
        }
        exec(str) {
            const from = this.lastIndex;
            if (from >= str.length)
                return null;
            const res = super.exec(str);
            if (res === null) {
                this.lastIndex = str.length;
                if (!str)
                    return null;
                return Object.assign([str.slice(from)], {
                    index: from,
                    input: str,
                });
            }
            if (from === this.lastIndex) {
                $mol_fail(new Error('Captured empty substring'));
            }
            const groups = {};
            const skipped = str.slice(from, this.lastIndex - res[0].length);
            if (skipped) {
                this.lastIndex = this.lastIndex - res[0].length;
                return Object.assign([skipped], {
                    index: from,
                    input: res.input,
                });
            }
            for (let i = 0; i < this.groups.length; ++i) {
                const group = this.groups[i];
                groups[group] = groups[group] || res[i + 1] || '';
            }
            return Object.assign(res, { groups });
        }
        generate(params) {
            return null;
        }
        get native() {
            return new RegExp(this.source, this.flags);
        }
        /** Makes regexp that greedy repeats this pattern with delimiter */
        static separated(chunk, sep) {
            return $mol_regexp.from([
                $mol_regexp.repeat_greedy([[chunk], sep], 0),
                chunk,
            ]);
        }
        /** Makes regexp that non-greedy repeats this pattern from min to max count */
        static repeat(source, min = 0, max = Number.POSITIVE_INFINITY) {
            const regexp = $mol_regexp.from(source);
            const upper = Number.isFinite(max) ? max : '';
            const str = `(?:${regexp.source}){${min},${upper}}?`;
            const regexp2 = new $mol_regexp(str, regexp.flags, regexp.groups);
            regexp2.generate = params => {
                const res = regexp.generate(params);
                if (res)
                    return res;
                if (min > 0)
                    return res;
                return '';
            };
            return regexp2;
        }
        /** Makes regexp that greedy repeats this pattern from min to max count */
        static repeat_greedy(source, min = 0, max = Number.POSITIVE_INFINITY) {
            const regexp = $mol_regexp.from(source);
            const upper = Number.isFinite(max) ? max : '';
            const str = `(?:${regexp.source}){${min},${upper}}`;
            const regexp2 = new $mol_regexp(str, regexp.flags, regexp.groups);
            regexp2.generate = params => {
                const res = regexp.generate(params);
                if (res)
                    return res;
                if (min > 0)
                    return res;
                return '';
            };
            return regexp2;
        }
        /** Makes regexp that match any of options */
        static vary(sources, flags = 'gsu') {
            const groups = [];
            const chunks = sources.map(source => {
                const regexp = $mol_regexp.from(source);
                groups.push(...regexp.groups);
                return regexp.source;
            });
            return new $mol_regexp(`(?:${chunks.join('|')})`, flags, groups);
        }
        /** Makes regexp that allow absent of this pattern */
        static optional(source) {
            return $mol_regexp.repeat_greedy(source, 0, 1);
        }
        /** Makes regexp that look ahead for pattern */
        static force_after(source) {
            const regexp = $mol_regexp.from(source);
            return new $mol_regexp(`(?=${regexp.source})`, regexp.flags, regexp.groups);
        }
        /** Makes regexp that look ahead for pattern */
        static forbid_after(source) {
            const regexp = $mol_regexp.from(source);
            return new $mol_regexp(`(?!${regexp.source})`, regexp.flags, regexp.groups);
        }
        /** Converts some js values to regexp */
        static from(source, { ignoreCase, multiline } = {
            ignoreCase: false,
            multiline: false,
        }) {
            let flags = 'gsu';
            if (multiline)
                flags += 'm';
            if (ignoreCase)
                flags += 'i';
            if (typeof source === 'number') {
                const src = `\\u{${source.toString(16)}}`;
                const regexp = new $mol_regexp(src, flags);
                regexp.generate = () => src;
                return regexp;
            }
            if (typeof source === 'string') {
                const src = source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const regexp = new $mol_regexp(src, flags);
                regexp.generate = () => source;
                return regexp;
            }
            else if (source instanceof $mol_regexp) {
                const regexp = new $mol_regexp(source.source, flags, source.groups);
                regexp.generate = params => source.generate(params);
                return regexp;
            }
            if (source instanceof RegExp) {
                const test = new RegExp('|' + source.source);
                const groups = Array.from({ length: test.exec('').length - 1 }, (_, i) => String(i + 1));
                const regexp = new $mol_regexp(source.source, source.flags, groups);
                regexp.generate = () => '';
                return regexp;
            }
            if (Array.isArray(source)) {
                const patterns = source.map(src => Array.isArray(src)
                    ? $mol_regexp.optional(src)
                    : $mol_regexp.from(src));
                const chunks = patterns.map(pattern => pattern.source);
                const groups = [];
                let index = 0;
                for (const pattern of patterns) {
                    for (let group of pattern.groups) {
                        if (Number(group) >= 0) {
                            groups.push(String(index++));
                        }
                        else {
                            groups.push(group);
                        }
                    }
                }
                const regexp = new $mol_regexp(chunks.join(''), flags, groups);
                regexp.generate = params => {
                    let res = '';
                    for (const pattern of patterns) {
                        let sub = pattern.generate(params);
                        if (sub === null)
                            return '';
                        res += sub;
                    }
                    return res;
                };
                return regexp;
            }
            else {
                const groups = [];
                const chunks = Object.keys(source).map(name => {
                    groups.push(name);
                    const regexp = $mol_regexp.from(source[name]);
                    groups.push(...regexp.groups);
                    return `(${regexp.source})`;
                });
                const regexp = new $mol_regexp(`(?:${chunks.join('|')})`, flags, groups);
                const validator = new RegExp('^' + regexp.source + '$', flags);
                regexp.generate = (params) => {
                    for (let option in source) {
                        if (option in params) {
                            if (typeof params[option] === 'boolean') {
                                if (!params[option])
                                    continue;
                            }
                            else {
                                const str = String(params[option]);
                                if (str.match(validator))
                                    return str;
                                $mol_fail(new Error(`Wrong param: ${option}=${str}`));
                            }
                        }
                        else {
                            if (typeof source[option] !== 'object')
                                continue;
                        }
                        const res = $mol_regexp.from(source[option]).generate(params);
                        if (res)
                            return res;
                    }
                    return null;
                };
                return regexp;
            }
        }
        /** Makes regexp which includes only unicode category */
        static unicode_only(...category) {
            return new $mol_regexp(`\\p{${category.join('=')}}`);
        }
        /** Makes regexp which excludes unicode category */
        static unicode_except(...category) {
            return new $mol_regexp(`\\P{${category.join('=')}}`);
        }
        static char_range(from, to) {
            return new $mol_regexp(`${$mol_regexp.from(from).source}-${$mol_regexp.from(to).source}`);
        }
        static char_only(...allowed) {
            const regexp = allowed.map(f => $mol_regexp.from(f).source).join('');
            return new $mol_regexp(`[${regexp}]`);
        }
        static char_except(...forbidden) {
            const regexp = forbidden.map(f => $mol_regexp.from(f).source).join('');
            return new $mol_regexp(`[^${regexp}]`);
        }
        static decimal_only = $mol_regexp.from(/\d/gsu);
        static decimal_except = $mol_regexp.from(/\D/gsu);
        static latin_only = $mol_regexp.from(/\w/gsu);
        static latin_except = $mol_regexp.from(/\W/gsu);
        static space_only = $mol_regexp.from(/\s/gsu);
        static space_except = $mol_regexp.from(/\S/gsu);
        static word_break_only = $mol_regexp.from(/\b/gsu);
        static word_break_except = $mol_regexp.from(/\B/gsu);
        static tab = $mol_regexp.from(/\t/gsu);
        static slash_back = $mol_regexp.from(/\\/gsu);
        static nul = $mol_regexp.from(/\0/gsu);
        static char_any = $mol_regexp.from(/./gsu);
        static begin = $mol_regexp.from(/^/gsu);
        static end = $mol_regexp.from(/$/gsu);
        static or = $mol_regexp.from(/|/gsu);
        static line_end = $mol_regexp.from({
            win_end: [['\r'], '\n'],
            mac_end: '\r',
        });
    }
    $.$mol_regexp = $mol_regexp;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Output text with dimmed mismatched substrings.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_dimmer_demo
         */
        class $mol_dimmer extends $.$mol_dimmer {
            parts() {
                const needle = this.needle();
                if (needle.length < 2)
                    return [this.haystack()];
                let chunks = [];
                let strings = this.strings();
                for (let index = 0; index < strings.length; index++) {
                    if (strings[index] === '')
                        continue;
                    chunks.push((index % 2) ? this.High(index) : this.Low(index));
                }
                return chunks;
            }
            strings() {
                const options = this.needle().split(/\s+/g).filter(Boolean);
                if (!options.length)
                    return [this.haystack()];
                const variants = { ...options };
                const regexp = $mol_regexp.from({ needle: variants }, { ignoreCase: true });
                return this.haystack().split(regexp);
            }
            string(index) {
                return this.strings()[index];
            }
            *view_find(check, path = []) {
                if (check(this, this.haystack())) {
                    yield [...path, this];
                }
            }
        }
        __decorate([
            $mol_mem
        ], $mol_dimmer.prototype, "strings", null);
        $$.$mol_dimmer = $mol_dimmer;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/dimmer/dimmer.view.css", "[mol_dimmer] {\n\tdisplay: block;\n\tmax-width: 100%;\n}\n\n[mol_dimmer_low] {\n\tdisplay: inline;\n\topacity: 0.8;\n}\n\n[mol_dimmer_high] {\n\tdisplay: inline;\n\tcolor: var(--mol_theme_focus);\n\ttext-shadow: 0 0;\n}\n");
})($ || ($ = {}));

;
	($.$mol_nav) = class $mol_nav extends ($.$mol_plugin) {
		event_key(next){
			if(next !== undefined) return next;
			return null;
		}
		cycle(next){
			if(next !== undefined) return next;
			return false;
		}
		mod_ctrl(){
			return false;
		}
		mod_shift(){
			return false;
		}
		mod_alt(){
			return false;
		}
		keys_x(next){
			if(next !== undefined) return next;
			return [];
		}
		keys_y(next){
			if(next !== undefined) return next;
			return [];
		}
		current_x(next){
			if(next !== undefined) return next;
			return null;
		}
		current_y(next){
			if(next !== undefined) return next;
			return null;
		}
		event_up(next){
			if(next !== undefined) return next;
			return null;
		}
		event_down(next){
			if(next !== undefined) return next;
			return null;
		}
		event_left(next){
			if(next !== undefined) return next;
			return null;
		}
		event_right(next){
			if(next !== undefined) return next;
			return null;
		}
		event(){
			return {...(super.event()), "keydown": (next) => (this.event_key(next))};
		}
	};
	($mol_mem(($.$mol_nav.prototype), "event_key"));
	($mol_mem(($.$mol_nav.prototype), "cycle"));
	($mol_mem(($.$mol_nav.prototype), "keys_x"));
	($mol_mem(($.$mol_nav.prototype), "keys_y"));
	($mol_mem(($.$mol_nav.prototype), "current_x"));
	($mol_mem(($.$mol_nav.prototype), "current_y"));
	($mol_mem(($.$mol_nav.prototype), "event_up"));
	($mol_mem(($.$mol_nav.prototype), "event_down"));
	($mol_mem(($.$mol_nav.prototype), "event_left"));
	($mol_mem(($.$mol_nav.prototype), "event_right"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Plugin which can navigate in list of items
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_nav_demo
         */
        class $mol_nav extends $.$mol_nav {
            event_key(event) {
                if (!event)
                    return event;
                if (event.defaultPrevented)
                    return;
                if (this.mod_ctrl() && !event.ctrlKey)
                    return;
                if (this.mod_shift() && !event.shiftKey)
                    return;
                if (this.mod_alt() && !event.altKey)
                    return;
                switch (event.keyCode) {
                    case $mol_keyboard_code.up: return this.event_up(event);
                    case $mol_keyboard_code.down: return this.event_down(event);
                    case $mol_keyboard_code.left: return this.event_left(event);
                    case $mol_keyboard_code.right: return this.event_right(event);
                    case $mol_keyboard_code.pageUp: return this.event_up(event);
                    case $mol_keyboard_code.pageDown: return this.event_down(event);
                }
            }
            event_up(event) {
                if (!event)
                    return event;
                const keys = this.keys_y();
                if (keys.length < 1)
                    return;
                const index_y = this.index_y();
                const index_old = index_y === null ? 0 : index_y;
                const index_new = (index_old + keys.length - 1) % keys.length;
                event.preventDefault();
                if (index_old === 0 && !this.cycle())
                    return;
                this.current_y(this.keys_y()[index_new]);
            }
            event_down(event) {
                if (!event)
                    return event;
                const keys = this.keys_y();
                if (keys.length < 1)
                    return;
                const index_y = this.index_y();
                const index_old = index_y === null ? keys.length - 1 : index_y;
                const index_new = (index_old + 1) % keys.length;
                event.preventDefault();
                if (index_new === 0 && !this.cycle())
                    return;
                this.current_y(this.keys_y()[index_new]);
            }
            event_left(event) {
                if (!event)
                    return event;
                const keys = this.keys_x();
                if (keys.length < 1)
                    return;
                const index_x = this.index_x();
                const index_old = index_x === null ? 0 : index_x;
                const index_new = (index_old + keys.length - 1) % keys.length;
                event.preventDefault();
                if (index_old === 0 && !this.cycle())
                    return;
                this.current_x(this.keys_x()[index_new]);
            }
            event_right(event) {
                if (!event)
                    return event;
                const keys = this.keys_x();
                if (keys.length < 1)
                    return;
                const index_x = this.index_x();
                const index_old = index_x === null ? keys.length - 1 : index_x;
                const index_new = (index_old + 1) % keys.length;
                event.preventDefault();
                if (index_new === 0 && !this.cycle())
                    return;
                this.current_x(this.keys_x()[index_new]);
            }
            index_y() {
                let index = this.keys_y().indexOf(this.current_y());
                if (index < 0)
                    return null;
                return index;
            }
            index_x() {
                let index = this.keys_x().indexOf(this.current_x());
                if (index < 0)
                    return null;
                return index;
            }
        }
        $$.$mol_nav = $mol_nav;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_list) = class $mol_list extends ($.$mol_view) {
		gap_before(){
			return 0;
		}
		Gap_before(){
			const obj = new this.$.$mol_view();
			(obj.style) = () => ({"paddingTop": (this.gap_before())});
			return obj;
		}
		Empty(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		gap_after(){
			return 0;
		}
		Gap_after(){
			const obj = new this.$.$mol_view();
			(obj.style) = () => ({"paddingTop": (this.gap_after())});
			return obj;
		}
		rows(){
			return [
				(this.Gap_before()), 
				(this.Empty()), 
				(this.Gap_after())
			];
		}
		render_visible_only(){
			return true;
		}
		render_over(){
			return 0.1;
		}
		sub(){
			return (this.rows());
		}
		item_height_min(id){
			return 1;
		}
		item_width_min(id){
			return 1;
		}
		view_window_shift(next){
			if(next !== undefined) return next;
			return 0;
		}
		view_window(){
			return [0, 0];
		}
	};
	($mol_mem(($.$mol_list.prototype), "Gap_before"));
	($mol_mem(($.$mol_list.prototype), "Empty"));
	($mol_mem(($.$mol_list.prototype), "Gap_after"));
	($mol_mem(($.$mol_list.prototype), "view_window_shift"));


;
"use strict";
var $;
(function ($) {
    let cache = null;
    function $mol_support_css_overflow_anchor() {
        return cache ?? (cache = this.$mol_dom_context.CSS?.supports('overflow-anchor:auto') ?? false);
    }
    $.$mol_support_css_overflow_anchor = $mol_support_css_overflow_anchor;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * The list of rows with lazy/virtual rendering support based on `minimal_height` of rows.
         * `mol_list` should contain only components that inherits `mol_view`. You should not place raw strings or numbers in list.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_list_demo
         */
        class $mol_list extends $.$mol_list {
            sub() {
                const rows = this.rows();
                const next = (rows.length === 0) ? [this.Empty()] : rows;
                const prev = $mol_mem_cached(() => this.sub());
                const [start, end] = $mol_mem_cached(() => this.view_window()) ?? [0, 0];
                if (prev && $mol_mem_cached(() => prev[start] !== next[start])) {
                    const index = $mol_mem_cached(() => next.indexOf(prev[start])) ?? -1;
                    if (index >= 0)
                        this.view_window_shift(index - start);
                }
                return next;
            }
            render_visible_only() {
                return this.$.$mol_support_css_overflow_anchor();
            }
            _view_window_last = [0, 0];
            view_window(next) {
                const kids = this.sub();
                if (kids.length < 3)
                    return [0, kids.length];
                if (this.$.$mol_print.active())
                    return [0, kids.length];
                const rect = this.view_rect();
                if (next)
                    return next;
                let [min, max] = $mol_mem_cached(() => this.view_window()) ?? this._view_window_last;
                const shift = this.view_window_shift();
                this.view_window_shift(0);
                min += shift;
                max += shift;
                let max2 = max = Math.min(max, kids.length);
                let min2 = min = Math.max(0, Math.min(min, max - 1));
                const anchoring = this.render_visible_only();
                const window_height = this.$.$mol_window.size().height + 40;
                const over = Math.ceil(window_height * this.render_over());
                const limit_top = -over;
                const limit_bottom = window_height + over;
                const gap_before = $mol_mem_cached(() => this.gap_before()) ?? 0;
                const gap_after = $mol_mem_cached(() => this.gap_after()) ?? 0;
                let top = Math.ceil(rect?.top ?? 0) + gap_before;
                let bottom = Math.ceil(rect?.bottom ?? 0) - gap_after;
                // change nothing when already covers all limits
                if (top <= limit_top && bottom >= limit_bottom) {
                    return [min2, max2];
                }
                // jumps when fully over limits
                if (anchoring && ((bottom < limit_top) || (top > limit_bottom))) {
                    min = 0;
                    top = Math.ceil(rect?.top ?? 0);
                    while (min < (kids.length - 1)) {
                        const height = this.item_height_min(min);
                        if (top + height >= limit_top)
                            break;
                        top += height;
                        ++min;
                    }
                    min2 = min;
                    max2 = max = min;
                    bottom = top;
                }
                let top2 = top;
                let bottom2 = bottom;
                // force recalc min when overlapse top limit
                if (anchoring && (top < limit_top) && (bottom < limit_bottom) && (max < kids.length)) {
                    min2 = max;
                    top2 = bottom;
                }
                // force recalc max when overlapse bottom limit
                if ((bottom > limit_bottom) && (top > limit_top) && (min > 0)) {
                    max2 = min;
                    bottom2 = top;
                }
                // extend min to cover top limit
                while (anchoring && ((top2 > limit_top) && (min2 > 0))) {
                    --min2;
                    top2 -= this.item_height_min(min2);
                }
                // extend max to cover bottom limit
                while (bottom2 < limit_bottom && max2 < kids.length) {
                    bottom2 += this.item_height_min(max2);
                    ++max2;
                }
                return [min2, max2];
            }
            item_height_min(index) {
                try {
                    return this.sub()[index]?.minimal_height() ?? 0;
                }
                catch (error) {
                    $mol_fail_log(error);
                    return 0;
                }
            }
            row_width_min(index) {
                try {
                    return this.sub()[index]?.minimal_width() ?? 0;
                }
                catch (error) {
                    $mol_fail_log(error);
                    return 0;
                }
            }
            gap_before() {
                let gap = 0;
                const skipped = this.view_window()[0];
                for (let i = 0; i < skipped; ++i)
                    gap += this.item_height_min(i);
                return gap;
            }
            gap_after() {
                let gap = 0;
                const from = this.view_window()[1];
                const to = this.sub().length;
                for (let i = from; i < to; ++i)
                    gap += this.item_height_min(i);
                return gap;
            }
            sub_visible() {
                return [
                    ...this.gap_before() ? [this.Gap_before()] : [],
                    ...this.sub().slice(...this._view_window_last = this.view_window()),
                    ...this.gap_after() ? [this.Gap_after()] : [],
                ];
            }
            minimal_height() {
                let height = 0;
                const len = this.sub().length;
                for (let i = 0; i < len; ++i)
                    height += this.item_height_min(i);
                return height;
            }
            minimal_width() {
                let width = 0;
                const len = this.sub().length;
                for (let i = 0; i < len; ++i)
                    width = Math.max(width, this.item_width_min(i));
                return width;
            }
            force_render(path) {
                const kids = this.rows();
                const index = kids.findIndex(item => path.has(item));
                if (index >= 0) {
                    const win = this.view_window();
                    if (index < win[0] || index >= win[1]) {
                        this.view_window([this.render_visible_only() ? index : 0, index + 1]);
                    }
                    kids[index].force_render(path);
                }
            }
        }
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "sub", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "view_window", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "gap_before", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "gap_after", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "sub_visible", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "minimal_height", null);
        __decorate([
            $mol_mem
        ], $mol_list.prototype, "minimal_width", null);
        $$.$mol_list = $mol_list;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/list/list.view.css", "[mol_list] {\n\twill-change: contents;\n\tdisplay: flex;\n\tflex-direction: column;\n\tflex-shrink: 0;\n\tmax-width: 100%;\n\t/* display: flex;\n\talign-items: stretch;\n\talign-content: stretch; */\n\ttransition: none;\n\t/* will-change: contents; */\n}\n\n[mol_list]:where([mol_view_error]) {\n\tmin-height: 1.5rem;\n}\n\n[mol_list_gap_before] ,\n[mol_list_gap_after] {\n\tdisplay: block !important;\n\tflex: none;\n\ttransition: none;\n\toverflow-anchor: none;\n}\n");
})($ || ($ = {}));

;
	($.$mol_hotkey2) = class $mol_hotkey2 extends ($.$mol_plugin) {
		keydown(next){
			if(next !== undefined) return next;
			return null;
		}
		event(){
			return {...(super.event()), "keydown": (next) => (this.keydown(next))};
		}
		action(){
			return {};
		}
	};
	($mol_mem(($.$mol_hotkey2.prototype), "keydown"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Plugin which adds handlers for keyboard keys.
         * @see [mol_keyboard_code](../keyboard/code/code.ts)
         */
        class $mol_hotkey2 extends $.$mol_hotkey2 {
            keydown(event) {
                if (!event)
                    return;
                if (event.defaultPrevented)
                    return;
                const key = [...new Set([
                        ...(event.ctrlKey || event.metaKey) ? ['ctrl'] : [],
                        ...event.altKey ? ['alt'] : [],
                        ...event.shiftKey ? ['shift'] : [],
                        $mol_keyboard_code[event.keyCode] ?? '?',
                    ])].join('_');
                this.action()[key]?.(event);
            }
        }
        $$.$mol_hotkey2 = $mol_hotkey2;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_hotkey) = class $mol_hotkey extends ($.$mol_hotkey2) {
		key(){
			return {};
		}
		mod_ctrl(){
			return false;
		}
		mod_alt(){
			return false;
		}
		mod_shift(){
			return false;
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Plugin which adds handlers for keyboard keys.
         * @deprecated Use $mol_hotkey2
         * @see [mol_keyboard_code](../keyboard/code/code.ts)
         */
        class $mol_hotkey extends $.$mol_hotkey {
            action() {
                const prefix = [...new Set([
                        ...this.mod_ctrl() ? ['ctrl_'] : [],
                        ...this.mod_alt() ? ['alt_'] : [],
                        ...this.mod_shift() ? ['shift_'] : [],
                    ])].join('');
                return Object.fromEntries(Object.entries(this.key())
                    .map(([key, val]) => [prefix + key, val]));
            }
        }
        __decorate([
            $mol_mem
        ], $mol_hotkey.prototype, "action", null);
        $$.$mol_hotkey = $mol_hotkey;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_string) = class $mol_string extends ($.$mol_view) {
		selection_watcher(){
			return null;
		}
		error_report(){
			return null;
		}
		disabled(){
			return false;
		}
		value(next){
			if(next !== undefined) return next;
			return "";
		}
		value_changed(next){
			return (this.value(next));
		}
		hint(){
			return "";
		}
		hint_visible(){
			return (this.hint());
		}
		spellcheck(){
			return true;
		}
		autocomplete_native(){
			return "";
		}
		selection_end(){
			return 0;
		}
		selection_start(){
			return 0;
		}
		keyboard(){
			return "text";
		}
		enter(){
			return "go";
		}
		length_max(){
			return +Infinity;
		}
		type(next){
			if(next !== undefined) return next;
			return "text";
		}
		event_change(next){
			if(next !== undefined) return next;
			return null;
		}
		submit_with_ctrl(){
			return false;
		}
		submit(next){
			if(next !== undefined) return next;
			return null;
		}
		Submit(){
			const obj = new this.$.$mol_hotkey();
			(obj.mod_ctrl) = () => ((this.submit_with_ctrl()));
			(obj.key) = () => ({"enter": (next) => (this.submit(next))});
			return obj;
		}
		dom_name(){
			return "input";
		}
		enabled(){
			return true;
		}
		minimal_height(){
			return 40;
		}
		autocomplete(){
			return false;
		}
		selection(next){
			if(next !== undefined) return next;
			return [0, 0];
		}
		auto(){
			return [(this.selection_watcher()), (this.error_report())];
		}
		field(){
			return {
				...(super.field()), 
				"disabled": (this.disabled()), 
				"value": (this.value_changed()), 
				"placeholder": (this.hint_visible()), 
				"spellcheck": (this.spellcheck()), 
				"autocomplete": (this.autocomplete_native()), 
				"selectionEnd": (this.selection_end()), 
				"selectionStart": (this.selection_start()), 
				"inputMode": (this.keyboard()), 
				"enterkeyhint": (this.enter())
			};
		}
		attr(){
			return {
				...(super.attr()), 
				"maxlength": (this.length_max()), 
				"type": (this.type())
			};
		}
		event(){
			return {...(super.event()), "input": (next) => (this.event_change(next))};
		}
		plugins(){
			return [(this.Submit())];
		}
	};
	($mol_mem(($.$mol_string.prototype), "value"));
	($mol_mem(($.$mol_string.prototype), "type"));
	($mol_mem(($.$mol_string.prototype), "event_change"));
	($mol_mem(($.$mol_string.prototype), "submit"));
	($mol_mem(($.$mol_string.prototype), "Submit"));
	($mol_mem(($.$mol_string.prototype), "selection"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * An input field for entering single line text.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_string_demo
         */
        class $mol_string extends $.$mol_string {
            event_change(next) {
                if (!next)
                    return;
                const el = this.dom_node();
                const from = el.selectionStart;
                const to = el.selectionEnd;
                el.value = this.value_changed(el.value);
                if (to === null)
                    return;
                el.selectionEnd = to;
                el.selectionStart = from;
                this.selection_change(next);
            }
            value_changed(next) {
                const el = this.dom_node();
                try {
                    el.setCustomValidity('');
                    return this.value(next);
                }
                catch (error) {
                    $mol_fail_log(error);
                    if (error instanceof Error) {
                        el.setCustomValidity(error.message);
                        el.reportValidity();
                    }
                    return next ?? $mol_mem_cached(() => this.value_changed()) ?? '';
                }
            }
            error_report() {
                try {
                    if (this.focused())
                        this.value();
                }
                catch (error) {
                    const el = this.dom_node();
                    if (error instanceof Error) {
                        el.setCustomValidity(error.message);
                        el.reportValidity();
                    }
                }
            }
            hint_visible() {
                return (this.enabled() ? this.hint() : '') || ' ';
            }
            disabled() {
                return !this.enabled();
            }
            autocomplete_native() {
                return this.autocomplete() ? 'on' : 'off';
            }
            selection_watcher() {
                return new $mol_dom_listener(this.$.$mol_dom_context.document, 'selectionchange', $mol_wire_async(event => this.selection_change(event)));
            }
            selection_change(event) {
                const el = this.dom_node();
                if (el !== this.$.$mol_dom_context.document.activeElement)
                    return;
                const [from, to] = this.selection([
                    el.selectionStart,
                    el.selectionEnd,
                ]);
                el.selectionEnd = to;
                el.selectionStart = from;
                if (to !== from && el.selectionEnd === el.selectionStart) {
                    el.selectionEnd = to;
                }
            }
            selection_start() {
                const el = this.dom_node();
                if (!this.focused())
                    return undefined;
                if (el.selectionStart == null)
                    return undefined;
                return this.selection()[0];
            }
            selection_end() {
                const el = this.dom_node();
                if (!this.focused())
                    return undefined;
                if (el.selectionEnd == null)
                    return undefined;
                return this.selection()[1];
            }
        }
        __decorate([
            $mol_action
        ], $mol_string.prototype, "event_change", null);
        __decorate([
            $mol_mem
        ], $mol_string.prototype, "value_changed", null);
        __decorate([
            $mol_mem
        ], $mol_string.prototype, "error_report", null);
        __decorate([
            $mol_mem
        ], $mol_string.prototype, "selection_watcher", null);
        $$.$mol_string = $mol_string;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/string/string.view.css", "[mol_string] {\n\tbox-sizing: border-box;\n\toutline-offset: 0;\n\tborder: none;\n\tborder-radius: var(--mol_gap_round);\n\twhite-space: pre-line;\n\toverflow: hidden;\n\ttext-overflow: ellipsis;\n\tpadding: var(--mol_gap_text);\n\ttext-align: start;\n\tposition: relative;\n\tfont: inherit;\n\tflex: 1 1 auto;\n\tbackground: transparent;\n\tmin-width: 0;\n\tcolor: inherit;\n\tbackground: var(--mol_theme_field);\n}\n\n[mol_string]:disabled:not(:placeholder-shown) {\n\tbackground-color: transparent;\n\tcolor: var(--mol_theme_text);\n}\n\n[mol_string]:where(:not(:disabled)) {\n\tbox-shadow: inset 0 0 0 1px var(--mol_theme_line);\n}\n\n[mol_string]:where(:not(:disabled)):hover {\n\tbox-shadow: inset 0 0 0 2px var(--mol_theme_line);\n\tz-index: var(--mol_layer_hover);\n}\n\n[mol_string]:focus {\n\toutline: none;\n\tz-index: var(--mol_layer_focus);\n\tcolor: var(--mol_theme_text);\n\tbox-shadow: inset 0 0 0 1px var(--mol_theme_focus);\n}\n\n[mol_string]::placeholder {\n\tcolor: var(--mol_theme_shade);\n}\n\n[mol_string]::-ms-clear {\n\tdisplay: none;\n}\n");
})($ || ($ = {}));

;
	($.$mol_svg) = class $mol_svg extends ($.$mol_view) {
		dom_name(){
			return "svg";
		}
		dom_name_space(){
			return "http://www.w3.org/2000/svg";
		}
		font_size(){
			return 16;
		}
		font_family(){
			return "";
		}
		style_size(){
			return {};
		}
	};


;
"use strict";
var $;
(function ($) {
    /** State of time moment */
    class $mol_state_time extends $mol_object {
        static task(precision, reset) {
            if (precision) {
                return new $mol_after_timeout(precision, () => this.task(precision, null));
            }
            else {
                return new $mol_after_frame(() => this.task(precision, null));
            }
        }
        static now(precision) {
            this.task(precision);
            return Date.now();
        }
    }
    __decorate([
        $mol_mem_key
    ], $mol_state_time, "task", null);
    __decorate([
        $mol_mem_key
    ], $mol_state_time, "now", null);
    $.$mol_state_time = $mol_state_time;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /** Base SVG component to display SVG images or icons. */
        class $mol_svg extends $.$mol_svg {
            computed_style() {
                const win = this.$.$mol_dom_context;
                const style = win.getComputedStyle(this.dom_node());
                if (!style['font-size'])
                    $mol_state_time.now(0);
                return style;
            }
            font_size() {
                return parseInt(this.computed_style()['font-size']) || 16;
            }
            font_family() {
                return this.computed_style()['font-family'];
            }
        }
        __decorate([
            $mol_mem
        ], $mol_svg.prototype, "computed_style", null);
        __decorate([
            $mol_mem
        ], $mol_svg.prototype, "font_size", null);
        __decorate([
            $mol_mem
        ], $mol_svg.prototype, "font_family", null);
        $$.$mol_svg = $mol_svg;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_svg_root) = class $mol_svg_root extends ($.$mol_svg) {
		view_box(){
			return "0 0 100 100";
		}
		aspect(){
			return "xMidYMid";
		}
		dom_name(){
			return "svg";
		}
		attr(){
			return {
				...(super.attr()), 
				"viewBox": (this.view_box()), 
				"preserveAspectRatio": (this.aspect())
			};
		}
	};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/svg/root/root.view.css", "[mol_svg_root] {\n\toverflow: hidden;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_svg_path) = class $mol_svg_path extends ($.$mol_svg) {
		geometry(){
			return "";
		}
		dom_name(){
			return "path";
		}
		attr(){
			return {...(super.attr()), "d": (this.geometry())};
		}
	};


;
"use strict";


;
	($.$mol_icon) = class $mol_icon extends ($.$mol_svg_root) {
		path(){
			return "";
		}
		Path(){
			const obj = new this.$.$mol_svg_path();
			(obj.geometry) = () => ((this.path()));
			return obj;
		}
		view_box(){
			return "0 0 24 24";
		}
		minimal_width(){
			return 16;
		}
		minimal_height(){
			return 16;
		}
		sub(){
			return [(this.Path())];
		}
	};
	($mol_mem(($.$mol_icon.prototype), "Path"));


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/icon/icon.view.css", "[mol_icon] {\n\tfill: currentColor;\n\tstroke: none;\n\twidth: 1em;\n\theight: 1.5em;\n\tflex: 0 0 auto;\n\tvertical-align: top;\n\tdisplay: inline-block;\n\tfilter: drop-shadow(0px 1px 1px var(--mol_theme_back));\n\ttransform-origin: center;\n}\n\n[mol_icon_path] {\n\ttransform-origin: center;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_icon_close) = class $mol_icon_close extends ($.$mol_icon) {
		path(){
			return "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";
		}
	};


;
"use strict";


;
	($.$mol_search) = class $mol_search extends ($.$mol_pop) {
		clear(next){
			if(next !== undefined) return next;
			return null;
		}
		Hotkey(){
			const obj = new this.$.$mol_hotkey();
			(obj.key) = () => ({"escape": (next) => (this.clear(next))});
			return obj;
		}
		nav_components(){
			return [];
		}
		nav_focused(next){
			if(next !== undefined) return next;
			return null;
		}
		Nav(){
			const obj = new this.$.$mol_nav();
			(obj.keys_y) = () => ((this.nav_components()));
			(obj.current_y) = (next) => ((this.nav_focused(next)));
			return obj;
		}
		suggests_showed(next){
			if(next !== undefined) return next;
			return false;
		}
		query(next){
			if(next !== undefined) return next;
			return "";
		}
		hint(){
			return (this.$.$mol_locale.text("$mol_search_hint"));
		}
		submit(next){
			if(next !== undefined) return next;
			return null;
		}
		enabled(){
			return true;
		}
		keyboard(){
			return "search";
		}
		enter(){
			return "search";
		}
		bring(){
			return (this.Query().bring());
		}
		Query(){
			const obj = new this.$.$mol_string();
			(obj.value) = (next) => ((this.query(next)));
			(obj.hint) = () => ((this.hint()));
			(obj.submit) = (next) => ((this.submit(next)));
			(obj.enabled) = () => ((this.enabled()));
			(obj.keyboard) = () => ((this.keyboard()));
			(obj.enter) = () => ((this.enter()));
			return obj;
		}
		Clear_icon(){
			const obj = new this.$.$mol_icon_close();
			return obj;
		}
		Clear(){
			const obj = new this.$.$mol_button_minor();
			(obj.hint) = () => ((this.$.$mol_locale.text("$mol_search_Clear_hint")));
			(obj.enabled) = () => ((this.enabled()));
			(obj.click) = (next) => ((this.clear(next)));
			(obj.sub) = () => ([(this.Clear_icon())]);
			return obj;
		}
		anchor_content(){
			return [(this.Query()), (this.Clear())];
		}
		menu_items(){
			return [];
		}
		Menu(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ((this.menu_items()));
			return obj;
		}
		Bubble_pane(){
			const obj = new this.$.$mol_scroll();
			(obj.sub) = () => ([(this.Menu())]);
			return obj;
		}
		suggest_select(id, next){
			if(next !== undefined) return next;
			return null;
		}
		suggest_label(id){
			return "";
		}
		Suggest_label(id){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ((this.suggest_label(id)));
			(obj.needle) = () => ((this.query()));
			return obj;
		}
		suggest_content(id){
			return [(this.Suggest_label(id))];
		}
		suggests(){
			return [];
		}
		plugins(){
			return [
				...(super.plugins()), 
				(this.Hotkey()), 
				(this.Nav())
			];
		}
		showed(next){
			return (this.suggests_showed(next));
		}
		align_hor(){
			return "right";
		}
		Anchor(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.anchor_content()));
			return obj;
		}
		bubble_content(){
			return [(this.Bubble_pane())];
		}
		Suggest(id){
			const obj = new this.$.$mol_button_minor();
			(obj.click) = (next) => ((this.suggest_select(id, next)));
			(obj.sub) = () => ((this.suggest_content(id)));
			return obj;
		}
	};
	($mol_mem(($.$mol_search.prototype), "clear"));
	($mol_mem(($.$mol_search.prototype), "Hotkey"));
	($mol_mem(($.$mol_search.prototype), "nav_focused"));
	($mol_mem(($.$mol_search.prototype), "Nav"));
	($mol_mem(($.$mol_search.prototype), "suggests_showed"));
	($mol_mem(($.$mol_search.prototype), "query"));
	($mol_mem(($.$mol_search.prototype), "submit"));
	($mol_mem(($.$mol_search.prototype), "Query"));
	($mol_mem(($.$mol_search.prototype), "Clear_icon"));
	($mol_mem(($.$mol_search.prototype), "Clear"));
	($mol_mem(($.$mol_search.prototype), "Menu"));
	($mol_mem(($.$mol_search.prototype), "Bubble_pane"));
	($mol_mem_key(($.$mol_search.prototype), "suggest_select"));
	($mol_mem_key(($.$mol_search.prototype), "Suggest_label"));
	($mol_mem(($.$mol_search.prototype), "Anchor"));
	($mol_mem_key(($.$mol_search.prototype), "Suggest"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Search input with suggest and clear button.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_search_demo
         */
        class $mol_search extends $.$mol_search {
            anchor_content() {
                return [
                    this.Query(),
                    ...this.query() ? [this.Clear()] : [],
                ];
            }
            suggests_showed(next = true) {
                this.query();
                if (!this.focused())
                    return false;
                return next;
            }
            suggest_selected(next) {
                if (next === undefined)
                    return;
                this.query(next);
                this.Query().focused(true);
            }
            nav_components() {
                return [
                    this.Query(),
                    ...this.menu_items(),
                ];
            }
            nav_focused(component) {
                if (!this.focused())
                    return null;
                if (component == null) {
                    for (let comp of this.nav_components()) {
                        if (comp && comp.focused())
                            return comp;
                    }
                    return null;
                }
                if (this.suggests_showed()) {
                    this.ensure_visible(component, "center");
                    component.focused(true);
                }
                return component;
            }
            suggest_label(key) {
                return key;
            }
            menu_items() {
                return this.suggests().map((suggest) => this.Suggest(suggest));
            }
            suggest_select(id, event) {
                this.query(id);
                this.Query().selection([id.length, id.length]);
                this.Query().focused(true);
            }
            clear(event) {
                this.query('');
            }
        }
        __decorate([
            $mol_mem
        ], $mol_search.prototype, "anchor_content", null);
        __decorate([
            $mol_mem
        ], $mol_search.prototype, "suggests_showed", null);
        __decorate([
            $mol_mem
        ], $mol_search.prototype, "nav_focused", null);
        __decorate([
            $mol_mem
        ], $mol_search.prototype, "menu_items", null);
        $$.$mol_search = $mol_search;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/search/search.view.css", "[mol_search] {\n\talign-self: flex-start;\n\tflex: auto;\n}\n\n[mol_search_anchor] {\n\tflex: 1 1 auto;\n}\n\n[mol_search_query] {\n\tflex-grow: 1;\n}\n\n[mol_search_menu] {\n\tmin-height: .75rem;\n\tdisplay: flex;\n}\n\n[mol_search_suggest] {\n\ttext-align: start;\n}\n\n[mol_search_suggest_label_high] {\n\tcolor: var(--mol_theme_shade);\n\ttext-shadow: none;\n}\n");
})($ || ($ = {}));

;
	($.$mol_icon_dots_vertical) = class $mol_icon_dots_vertical extends ($.$mol_icon) {
		path(){
			return "M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z";
		}
	};


;
"use strict";


;
	($.$mol_select) = class $mol_select extends ($.$mol_pick) {
		enabled(){
			return true;
		}
		event_select(id, next){
			if(next !== undefined) return next;
			return null;
		}
		option_hint(id){
			return null;
		}
		option_label(id){
			return "";
		}
		filter_pattern(next){
			if(next !== undefined) return next;
			return "";
		}
		Option_label(id){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ((this.option_label(id)));
			(obj.needle) = () => ((this.filter_pattern()));
			return obj;
		}
		option_content(id){
			return [(this.Option_label(id))];
		}
		no_options_message(){
			return (this.$.$mol_locale.text("$mol_select_no_options_message"));
		}
		nav_components(){
			return [];
		}
		option_focused(next){
			if(next !== undefined) return next;
			return null;
		}
		nav_cycle(next){
			if(next !== undefined) return next;
			return true;
		}
		Nav(){
			const obj = new this.$.$mol_nav();
			(obj.keys_y) = () => ((this.nav_components()));
			(obj.current_y) = (next) => ((this.option_focused(next)));
			(obj.cycle) = (next) => ((this.nav_cycle(next)));
			return obj;
		}
		menu_content(){
			return [];
		}
		Menu(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ((this.menu_content()));
			return obj;
		}
		Bubble_pane(){
			const obj = new this.$.$mol_scroll();
			(obj.sub) = () => ([(this.Menu())]);
			return obj;
		}
		filter_hint(){
			return (this.$.$mol_locale.text("$mol_select_filter_hint"));
		}
		submit(next){
			if(next !== undefined) return next;
			return null;
		}
		dictionary(next){
			if(next !== undefined) return next;
			return {};
		}
		options(){
			return [];
		}
		value(next){
			if(next !== undefined) return next;
			return "";
		}
		option_label_default(){
			return "";
		}
		Option_row(id){
			const obj = new this.$.$mol_button_minor();
			(obj.enabled) = () => ((this.enabled()));
			(obj.event_click) = (next) => ((this.event_select(id, next)));
			(obj.hint) = () => ((this.option_hint(id)));
			(obj.sub) = () => ((this.option_content(id)));
			return obj;
		}
		No_options(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.no_options_message())]);
			return obj;
		}
		plugins(){
			return [...(super.plugins()), (this.Nav())];
		}
		hint(){
			return (this.$.$mol_locale.text("$mol_select_hint"));
		}
		bubble_content(){
			return [(this.Filter()), (this.Bubble_pane())];
		}
		Filter(){
			const obj = new this.$.$mol_search();
			(obj.query) = (next) => ((this.filter_pattern(next)));
			(obj.hint) = () => ((this.filter_hint()));
			(obj.submit) = (next) => ((this.submit(next)));
			(obj.enabled) = () => ((this.enabled()));
			return obj;
		}
		Trigger_icon(){
			const obj = new this.$.$mol_icon_dots_vertical();
			return obj;
		}
		trigger_enabled(){
			return (this.enabled());
		}
	};
	($mol_mem_key(($.$mol_select.prototype), "event_select"));
	($mol_mem(($.$mol_select.prototype), "filter_pattern"));
	($mol_mem_key(($.$mol_select.prototype), "Option_label"));
	($mol_mem(($.$mol_select.prototype), "option_focused"));
	($mol_mem(($.$mol_select.prototype), "nav_cycle"));
	($mol_mem(($.$mol_select.prototype), "Nav"));
	($mol_mem(($.$mol_select.prototype), "Menu"));
	($mol_mem(($.$mol_select.prototype), "Bubble_pane"));
	($mol_mem(($.$mol_select.prototype), "submit"));
	($mol_mem(($.$mol_select.prototype), "dictionary"));
	($mol_mem(($.$mol_select.prototype), "value"));
	($mol_mem_key(($.$mol_select.prototype), "Option_row"));
	($mol_mem(($.$mol_select.prototype), "No_options"));
	($mol_mem(($.$mol_select.prototype), "Filter"));
	($mol_mem(($.$mol_select.prototype), "Trigger_icon"));


;
"use strict";
var $;
(function ($) {
    function $mol_match_text(query, values) {
        const tags = query.toLowerCase().trim().split(/\s+/).filter(tag => tag);
        if (tags.length === 0)
            return () => true;
        return (variant) => {
            const vals = values(variant);
            return tags.every(tag => vals.some(val => val.toLowerCase().indexOf(tag) >= 0));
        };
    }
    $.$mol_match_text = $mol_match_text;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Allow user to select value from various options and displays current value.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_select_demo_colors
         */
        class $mol_select extends $.$mol_select {
            filter_pattern(next) {
                this.focused();
                return next || '';
            }
            open() {
                this.showed(true);
            }
            options() {
                return Object.keys(this.dictionary());
            }
            options_filtered() {
                let options = this.options();
                options = options.filter($mol_match_text(this.filter_pattern(), (id) => [this.option_label(id)]));
                const index = options.indexOf(this.value());
                if (index >= 0)
                    options = [...options.slice(0, index), ...options.slice(index + 1)];
                return options;
            }
            option_label(id) {
                const value = this.dictionary()[id];
                return (value == null ? id : value) || this.option_label_default();
            }
            option_hint(id) {
                return id;
            }
            option_rows() {
                return this.options_filtered().map((option) => this.Option_row(option));
            }
            option_focused(component) {
                if (component == null) {
                    for (let comp of this.nav_components()) {
                        if (comp && comp.focused())
                            return comp;
                    }
                    return null;
                }
                if (this.showed()) {
                    component.focused(true);
                }
                return component;
            }
            event_select(id, event) {
                this.value(id);
                this.showed(false);
                event?.preventDefault();
            }
            nav_components() {
                if (this.options().length > 1 && this.Filter()) {
                    return [this.Filter(), ...this.option_rows()];
                }
                else {
                    return this.option_rows();
                }
            }
            trigger_content() {
                return [
                    ...this.option_content(this.value()),
                    ...this.trigger_enabled() ? [this.Trigger_icon()] : [],
                ];
            }
            menu_content() {
                return [
                    ...this.option_rows(),
                    ...(this.options_filtered().length === 0) ? [this.No_options()] : []
                ];
            }
        }
        __decorate([
            $mol_mem
        ], $mol_select.prototype, "filter_pattern", null);
        __decorate([
            $mol_mem
        ], $mol_select.prototype, "options", null);
        __decorate([
            $mol_mem
        ], $mol_select.prototype, "options_filtered", null);
        __decorate([
            $mol_mem
        ], $mol_select.prototype, "option_focused", null);
        $$.$mol_select = $mol_select;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/select/select.view.css", "[mol_select] {\n\tdisplay: flex;\n\tword-break: normal;\n\talign-self: flex-start;\n}\n\n[mol_select_option_row] {\n\tmin-width: 100%;\n\tpadding: 0;\n\tjustify-content: flex-start;\n}\n\n[mol_select_filter] {\n\tflex: 1 0 auto;\n\talign-self: stretch;\n}\n\n[mol_select_option_label] {\n\tpadding: var(--mol_gap_text);\n\ttext-align: start;\n\tmin-height: 1.5em;\n\tdisplay: block;\n\twhite-space: nowrap;\n}\n\n[mol_select_clear_option_content] {\n\tpadding: .5em 1rem .5rem 0;\n\ttext-align: start;\n\tbox-shadow: var(--mol_theme_line);\n\tflex: 1 0 auto;\n}\n\n[mol_select_no_options] {\n\tpadding: var(--mol_gap_text);\n\ttext-align: start;\n\tdisplay: block;\n\tcolor: var(--mol_theme_shade);\n}\n\n[mol_select_trigger] {\n\tpadding: 0;\n\tflex: 1 1 auto;\n\tdisplay: flex;\n}\n\n[mol_select_trigger] > * {\n\tmargin-inline-end: -1rem;\n}\n\n[mol_select_trigger] > *:last-child {\n\tmargin-inline-end: 0;\n}\n\n[mol_select_menu] {\n\tdisplay: flex;\n\tflex-direction: column;\n}\n\n");
})($ || ($ = {}));

;
	($.$eve_flex) = class $eve_flex extends ($.$eve_surface) {
		direction(next){
			if(next !== undefined) return next;
			return "row";
		}
		justify_content(next){
			if(next !== undefined) return next;
			return "flex-start";
		}
		align_items(next){
			if(next !== undefined) return next;
			return "stretch";
		}
		wrap(next){
			if(next !== undefined) return next;
			return "nowrap";
		}
		gap(next){
			if(next !== undefined) return next;
			return null;
		}
	};
	($mol_mem(($.$eve_flex.prototype), "direction"));
	($mol_mem(($.$eve_flex.prototype), "justify_content"));
	($mol_mem(($.$eve_flex.prototype), "align_items"));
	($mol_mem(($.$eve_flex.prototype), "wrap"));
	($mol_mem(($.$eve_flex.prototype), "gap"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Well-known basic flex component.
         */
        class $eve_flex extends $.$eve_flex {
            static DIRECTIONS = [
                'row',
                'row-reverse',
                'column',
                'column-reverse',
            ];
            static JUSTIFY_CONTENTS = [
                'flex-start',
                'flex-end',
                'center',
                'space-between',
                'space-around',
                'space-evenly',
            ];
            static ALIGN_ITEMS = [
                'flex-start',
                'flex-end',
                'center',
                'space-between',
                'space-around',
                'space-evenly',
                'stretch',
            ];
            static WRAPS = [
                'wrap',
                'nowrap',
                'wrap-reverse',
            ];
            attr() {
                const fqnPrefix = 'eve_flex_';
                const superAttrs = super.attr();
                return {
                    ...superAttrs,
                    [`${fqnPrefix}direction`]: this.direction(),
                    [`${fqnPrefix}justify_content`]: this.justify_content(),
                    [`${fqnPrefix}align_items`]: this.align_items(),
                    [`${fqnPrefix}wrap`]: this.wrap(),
                };
            }
            style() {
                const superStyles = super.style();
                const gap = this.gap();
                return {
                    ...superStyles,
                    ...(gap ? { gap } : {}),
                };
            }
            direction(next) {
                return next ?? 'row';
            }
            justify_content(next) {
                return next ?? 'flex-start';
            }
            align_items(next) {
                return next ?? 'stretch';
            }
            wrap(next) {
                return next ?? 'nowrap';
            }
            gap(next) {
                return next ?? undefined;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_flex.prototype, "direction", null);
        __decorate([
            $mol_mem
        ], $eve_flex.prototype, "justify_content", null);
        __decorate([
            $mol_mem
        ], $eve_flex.prototype, "align_items", null);
        __decorate([
            $mol_mem
        ], $eve_flex.prototype, "wrap", null);
        __decorate([
            $mol_mem
        ], $eve_flex.prototype, "gap", null);
        $$.$eve_flex = $eve_flex;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($eve_flex, {
            '@': {
                eve_flex_direction: {
                    ...($eve_flex.DIRECTIONS.reduce((acc, direction) => {
                        acc[direction] = {
                            flexDirection: direction,
                        };
                        return acc;
                    }, {})),
                },
                eve_flex_justify_content: {
                    ...($eve_flex.JUSTIFY_CONTENTS.reduce((acc, justifyContent) => {
                        acc[justifyContent] = {
                            justifyContent: justifyContent,
                        };
                        return acc;
                    }, {})),
                },
                eve_flex_align_items: {
                    ...($eve_flex.ALIGN_ITEMS.reduce((acc, alignItems) => {
                        acc[alignItems] = {
                            alignItems: alignItems,
                        };
                        return acc;
                    }, {})),
                },
                eve_flex_wrap: {
                    ...($eve_flex.WRAPS.reduce((acc, wrap) => {
                        acc[wrap] = {
                            flexWrap: wrap,
                        };
                        return acc;
                    }, {})),
                },
            }
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_stack) = class $mol_stack extends ($.$mol_view) {};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/stack/stack.view.css", "[mol_stack] {\n\tdisplay: grid;\n\t/* width: max-content; */\n\t/* height: max-content; */\n\talign-items: flex-start;\n\tjustify-items: flex-start;\n}\n\n[mol_stack] > * {\n\tgrid-area: 1/1;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_text_code_token) = class $mol_text_code_token extends ($.$mol_dimmer) {
		type(){
			return "";
		}
		attr(){
			return {...(super.attr()), "mol_text_code_token_type": (this.type())};
		}
	};
	($.$mol_text_code_token_link) = class $mol_text_code_token_link extends ($.$mol_text_code_token) {
		uri(){
			return "";
		}
		dom_name(){
			return "a";
		}
		type(){
			return "code-link";
		}
		attr(){
			return {
				...(super.attr()), 
				"href": (this.uri()), 
				"target": "_blank"
			};
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { hsla } = $mol_style_func;
        $mol_style_define($mol_text_code_token, {
            display: 'inline',
            textDecoration: 'none',
            '@': {
                mol_text_code_token_type: {
                    'code-keyword': {
                        color: hsla(0, 70, 60, 1),
                    },
                    'code-field': {
                        color: hsla(300, 70, 50, 1),
                    },
                    'code-tag': {
                        color: hsla(330, 70, 50, 1),
                    },
                    'code-global': {
                        color: hsla(30, 80, 50, 1),
                    },
                    'code-decorator': {
                        color: hsla(180, 40, 50, 1),
                    },
                    'code-punctuation': {
                        color: hsla(0, 0, 50, 1),
                    },
                    'code-string': {
                        color: hsla(90, 40, 50, 1),
                    },
                    'code-number': {
                        color: hsla(55, 65, 45, 1),
                    },
                    'code-call': {
                        color: hsla(270, 60, 50, 1),
                    },
                    'code-link': {
                        color: hsla(210, 60, 50, 1),
                    },
                    'code-comment-inline': {
                        opacity: .5,
                    },
                    'code-comment-block': {
                        opacity: .5,
                    },
                    'code-docs': {
                        opacity: .75,
                    },
                },
            }
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_text_code_line) = class $mol_text_code_line extends ($.$mol_paragraph) {
		numb(){
			return 0;
		}
		token_type(id){
			return "";
		}
		token_text(id){
			return "";
		}
		highlight(){
			return "";
		}
		token_uri(id){
			return "";
		}
		text(){
			return "";
		}
		minimal_height(){
			return 24;
		}
		numb_showed(){
			return true;
		}
		syntax(){
			return null;
		}
		uri_resolve(id){
			return "";
		}
		Numb(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.numb())]);
			return obj;
		}
		Token(id){
			const obj = new this.$.$mol_text_code_token();
			(obj.type) = () => ((this.token_type(id)));
			(obj.haystack) = () => ((this.token_text(id)));
			(obj.needle) = () => ((this.highlight()));
			return obj;
		}
		Token_link(id){
			const obj = new this.$.$mol_text_code_token_link();
			(obj.haystack) = () => ((this.token_text(id)));
			(obj.needle) = () => ((this.highlight()));
			(obj.uri) = () => ((this.token_uri(id)));
			return obj;
		}
		find_pos(id){
			return null;
		}
	};
	($mol_mem(($.$mol_text_code_line.prototype), "Numb"));
	($mol_mem_key(($.$mol_text_code_line.prototype), "Token"));
	($mol_mem_key(($.$mol_text_code_line.prototype), "Token_link"));


;
"use strict";
var $;
(function ($) {
    /** Creates lexer by dictionary of lexems. Lexem that started first wins. Then lexem that declared earlier wins. Use regexp capture to take parts of token. */
    class $mol_syntax2 {
        lexems;
        constructor(lexems) {
            this.lexems = lexems;
            for (let name in lexems) {
                this.rules.push({
                    name: name,
                    regExp: lexems[name],
                    size: RegExp('^$|' + lexems[name].source).exec('').length - 1,
                });
            }
            const parts = '(' + this.rules.map(rule => rule.regExp.source).join(')|(') + ')';
            this.regexp = RegExp(`([\\s\\S]*?)(?:(${parts})|$(?![^]))`, 'gmu');
        }
        rules = [];
        regexp;
        tokenize(text, handle) {
            let end = 0;
            lexing: while (end < text.length) {
                const start = end;
                this.regexp.lastIndex = start;
                var found = this.regexp.exec(text);
                end = this.regexp.lastIndex;
                if (start === end)
                    throw new Error('Empty token');
                var prefix = found[1];
                if (prefix)
                    handle('', prefix, [prefix], start);
                var suffix = found[2];
                if (!suffix)
                    continue;
                let offset = 4;
                for (let rule of this.rules) {
                    if (found[offset - 1]) {
                        handle(rule.name, suffix, found.slice(offset, offset + rule.size), start + prefix.length);
                        continue lexing;
                    }
                    offset += rule.size + 1;
                }
                $mol_fail(new Error('$mol_syntax2 is broken'));
            }
        }
        parse(text, handlers) {
            this.tokenize(text, (name, ...args) => handlers[name](...args));
        }
    }
    $.$mol_syntax2 = $mol_syntax2;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $.$mol_syntax2_md_flow = new $mol_syntax2({
        'quote': /^((?:(?:[>"] )(?:[^]*?)$(\r?\n?))+)([\n\r]*)/,
        'spoiler': /^((?:(?:[\?] )(?:[^]*?)$(\r?\n?))+)([\n\r]*)/,
        'header': /^([#=]+)(\s+)(.*?)$([\n\r]*)/,
        'list': /^((?:(?: ?([*+-])|(?:\d+[\.\)])+) +(?:[^]*?)$(?:\r?\n?)(?:  (?:[^]*?)$(?:\r?\n?))*)+)((?:\r?\n)*)/,
        'code': /^(```)([\w.-]*)[\r\n]+([^]*?)^(```)$([\n\r]*)/,
        'code-indent': /^((?:(?: |\t)(?:[^]*?)$\r?\n?)+)([\n\r]*)/,
        'table': /((?:^\|.+?$\r?\n?)+)([\n\r]*)/,
        'grid': /((?:^ *! .*?$\r?\n?)+)([\n\r]*)/,
        'cut': /^--+$((?:\r?\n)*)/,
        'block': /^(.*?)$((?:\r?\n)*)/,
    });
    $.$mol_syntax2_md_line = new $mol_syntax2({
        'strong': /\*\*(.+?)\*\*/,
        'emphasis': /\*(?!\s)(.+?)\*|\/\/(?!\s)(.+?)\/\//,
        'code': /```(.+?)```|;;(.+?);;|`(.+?)`/,
        'insert': /\+\+(.+?)\+\+/,
        'delete': /~~(.+?)~~|--(.+?)--/,
        // 'remark' : /(\()(.+?)(\))/ ,
        // 'quote' : /(")(.+?)(")/ ,
        'embed': /""(?:(.*?)\\)?(.*?)""/,
        'link': /\\\\(?:(.*?)\\)?(.*?)\\\\/,
        'image-link': /!\[([^\[\]]*?)\]\((.*?)\)/,
        'text-link': /\[(.*?(?:\[[^\[\]]*?\][^\[\]]*?)*)\]\((.*?)\)/,
        'text-link-http': /\b(https?:\/\/[^\s,.;:!?")]+(?:[,.;:!?")][^\s,.;:!?")]+)+)/,
    });
    $.$mol_syntax2_md_code = new $mol_syntax2({
        'code-indent': /\t+/,
        'code-docs': /\/\/\/.*?$/,
        'code-comment-block': /(?:\/\*[^]*?\*\/|\/\+[^]*?\+\/|<![^]*?>)/,
        'code-link': /(?:\w+:\/\/|#)\S+?(?=\s|\\\\|""|$)/,
        'code-comment-inline': /\/\/.*?(?:$|\/\/)|- \\(?!\\).*|(?<=^| )#!? .*/,
        'code-string': /(?:".*?"|'.*?'|`.*?`| ?\\\\.+?\\\\|\/.+?\/[dygimsu]*(?!\p{Letter})|[ \t]*\\[^\n]*)/u,
        'code-number': /[+-]?(?:\d*\.)?\d+(\uFE0F.|\w*)/,
        'code-call': /\.?\w+(?=\()/,
        'code-sexpr': /\((\w+ )/,
        'code-field': /(?:(?<=\.|::|->)[a-z][\w-]*|(?<=[, \t] |\t)[\w-]+\??:(?!\/\/|:))/,
        'code-keyword': /(?<=^|\t|[ )(}{=] )((throw|readonly|unknown|keyof|typeof|never|from|class|struct|interface|type|function|extends|implements|module|namespace|import|export|include|require|var|val|let|const|for|do|while|until|in|out|of|new|if|then|else|switch|case|return|async|await|yield|try|catch|break|continue|get|set|public|private|protected|void|int|float|ref)( |$|;))+/,
        'code-global': /[$]+\w*|\b[A-Z][a-z0-9]+[A-Z]\w*/,
        'code-word': /\w+/,
        'code-decorator': /(?<=^|  |\t)@\s*\S+/,
        'code-tag': /<\/?[\w-]+\/?>?|&\w+;/,
        'code-punctuation': /[\-\[\]\{\}\(\)<=>~!\?@#%&\*_\+\\\/\|;:\.,\^]+?/,
    });
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_text_code_line extends $.$mol_text_code_line {
            maximal_width() {
                return this.text().length * this.letter_width();
            }
            syntax() {
                return this.$.$mol_syntax2_md_code;
            }
            tokens(path) {
                const tokens = [];
                const text = (path.length > 0)
                    // @FIXME: this logic compatible only with `string`
                    ? this.tokens(path.slice(0, path.length - 1))[path[path.length - 1]].found.slice(1, -1)
                    : this.text();
                this.syntax().tokenize(text, (name, found, chunks) => {
                    if (name === 'code-sexpr') {
                        tokens.push({ name: 'code-punctuation', found: '(', chunks: [] });
                        tokens.push({ name: 'code-call', found: chunks[0], chunks: [] });
                    }
                    else {
                        tokens.push({ name, found, chunks });
                    }
                });
                return tokens;
            }
            sub() {
                return [
                    ...this.numb_showed() ? [this.Numb()] : [],
                    ...this.row_content([])
                ];
            }
            row_content(path) {
                const content = this.tokens(path).map((t, i) => this.Token([...path, i]));
                return content.length ? content : ['\n'];
            }
            Token(path) {
                return this.token_type(path) === 'code-link' ? this.Token_link(path) : super.Token(path);
            }
            token_type(path) {
                return this.tokens([...path.slice(0, path.length - 1)])[path[path.length - 1]].name;
            }
            token_content(path) {
                const tokens = this.tokens([...path.slice(0, path.length - 1)]);
                const token = tokens[path[path.length - 1]];
                switch (token.name) {
                    case 'code-string': return [
                        token.found[0],
                        ...this.row_content(path),
                        token.found[token.found.length - 1],
                    ];
                    default: return [token.found];
                }
            }
            token_text(path) {
                const tokens = this.tokens([...path.slice(0, path.length - 1)]);
                const token = tokens[path[path.length - 1]];
                return token.found;
            }
            token_uri(path) {
                const uri = this.token_text(path);
                return this.uri_resolve(uri);
            }
            *view_find(check, path = []) {
                if (check(this, this.text())) {
                    yield [...path, this];
                }
            }
            find_pos(offset) {
                return this.find_token_pos([offset]);
            }
            find_token_pos([offset, ...path]) {
                for (const [index, token] of this.tokens(path).entries()) {
                    if (token.found.length >= offset) {
                        const token = this.Token([...path, index]);
                        return { token, offset };
                    }
                    else {
                        offset -= token.found.length;
                    }
                }
                return null;
            }
        }
        __decorate([
            $mol_mem_key
        ], $mol_text_code_line.prototype, "tokens", null);
        __decorate([
            $mol_mem_key
        ], $mol_text_code_line.prototype, "row_content", null);
        __decorate([
            $mol_mem_key
        ], $mol_text_code_line.prototype, "token_type", null);
        __decorate([
            $mol_mem_key
        ], $mol_text_code_line.prototype, "token_content", null);
        __decorate([
            $mol_mem_key
        ], $mol_text_code_line.prototype, "token_text", null);
        __decorate([
            $mol_mem_key
        ], $mol_text_code_line.prototype, "token_uri", null);
        __decorate([
            $mol_mem_key
        ], $mol_text_code_line.prototype, "find_pos", null);
        __decorate([
            $mol_mem_key
        ], $mol_text_code_line.prototype, "find_token_pos", null);
        $$.$mol_text_code_line = $mol_text_code_line;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($mol_text_code_line, {
            display: 'block',
            position: 'relative',
            font: {
                family: 'monospace',
            },
            Numb: {
                textAlign: 'end',
                color: $mol_theme.shade,
                width: rem(3),
                margin: {
                    inlineStart: '-4rem',
                },
                display: 'inline-block',
                whiteSpace: 'nowrap',
                userSelect: 'none',
                position: 'absolute',
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";

;
"use strict";
// @ts-ignore
var $node = $node || {};

;
"use strict";
var $;
(function ($) {
    $.$mol_blob = ($node.buffer?.Blob ?? $mol_dom_context.Blob);
})($ || ($ = {}));

;
	($.$mol_icon_clipboard) = class $mol_icon_clipboard extends ($.$mol_icon) {
		path(){
			return "M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3";
		}
	};


;
"use strict";


;
	($.$mol_icon_clipboard_outline) = class $mol_icon_clipboard_outline extends ($.$mol_icon) {
		path(){
			return "M19,3H14.82C14.4,1.84 13.3,1 12,1C10.7,1 9.6,1.84 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7Z";
		}
	};


;
"use strict";


;
	($.$mol_button_copy) = class $mol_button_copy extends ($.$mol_button_minor) {
		text(){
			return (this.title());
		}
		text_blob(next){
			if(next !== undefined) return next;
			const obj = new this.$.$mol_blob([(this.text())], {"type": "text/plain"});
			return obj;
		}
		html(){
			return "";
		}
		html_blob(next){
			if(next !== undefined) return next;
			const obj = new this.$.$mol_blob([(this.html())], {"type": "text/html"});
			return obj;
		}
		Icon(){
			const obj = new this.$.$mol_icon_clipboard_outline();
			return obj;
		}
		title(){
			return "";
		}
		blobs(){
			return [(this.text_blob()), (this.html_blob())];
		}
		data(){
			return {};
		}
		sub(){
			return [(this.Icon()), (this.title())];
		}
	};
	($mol_mem(($.$mol_button_copy.prototype), "text_blob"));
	($mol_mem(($.$mol_button_copy.prototype), "html_blob"));
	($mol_mem(($.$mol_button_copy.prototype), "Icon"));


;
"use strict";
var $;
(function ($) {
    const mapping = {
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        '&': '&amp;',
    };
    function $mol_html_encode(text) {
        return text.replace(/[&<">]/gi, str => mapping[str]);
    }
    $.$mol_html_encode = $mol_html_encode;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Button copy text() value to clipboard
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_button_demo
         */
        class $mol_button_copy extends $.$mol_button_copy {
            data() {
                return Object.fromEntries(this.blobs().map(blob => [blob.type, blob]));
            }
            html() {
                return $mol_html_encode(this.text());
            }
            attachments() {
                return [new ClipboardItem(this.data())];
            }
            click(event) {
                const cb = $mol_wire_sync(this.$.$mol_dom_context.navigator.clipboard);
                cb.writeText?.(this.text());
                cb.write?.(this.attachments());
                if (cb.writeText === undefined && cb.write === undefined) {
                    throw new Error("doesn't support copy to clipoard");
                }
            }
        }
        __decorate([
            $mol_mem
        ], $mol_button_copy.prototype, "html", null);
        __decorate([
            $mol_mem
        ], $mol_button_copy.prototype, "attachments", null);
        $$.$mol_button_copy = $mol_button_copy;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_text_code) = class $mol_text_code extends ($.$mol_stack) {
		sidebar_showed(){
			return false;
		}
		render_visible_only(){
			return false;
		}
		row_numb(id){
			return 0;
		}
		row_theme(id){
			return "";
		}
		row_text(id){
			return "";
		}
		syntax(){
			return null;
		}
		uri_resolve(id){
			return "";
		}
		highlight(){
			return "";
		}
		Row(id){
			const obj = new this.$.$mol_text_code_line();
			(obj.numb_showed) = () => ((this.sidebar_showed()));
			(obj.numb) = () => ((this.row_numb(id)));
			(obj.theme) = () => ((this.row_theme(id)));
			(obj.text) = () => ((this.row_text(id)));
			(obj.syntax) = () => ((this.syntax()));
			(obj.uri_resolve) = (id) => ((this.uri_resolve(id)));
			(obj.highlight) = () => ((this.highlight()));
			return obj;
		}
		rows(){
			return [(this.Row("0"))];
		}
		Rows(){
			const obj = new this.$.$mol_list();
			(obj.render_visible_only) = () => ((this.render_visible_only()));
			(obj.rows) = () => ((this.rows()));
			return obj;
		}
		text_export(){
			return "";
		}
		Copy(){
			const obj = new this.$.$mol_button_copy();
			(obj.hint) = () => ((this.$.$mol_locale.text("$mol_text_code_Copy_hint")));
			(obj.text) = () => ((this.text_export()));
			return obj;
		}
		attr(){
			return {...(super.attr()), "mol_text_code_sidebar_showed": (this.sidebar_showed())};
		}
		text(){
			return "";
		}
		text_lines(){
			return [];
		}
		find_pos(id){
			return null;
		}
		uri_base(){
			return "";
		}
		row_themes(){
			return [];
		}
		sub(){
			return [(this.Rows()), (this.Copy())];
		}
	};
	($mol_mem_key(($.$mol_text_code.prototype), "Row"));
	($mol_mem(($.$mol_text_code.prototype), "Rows"));
	($mol_mem(($.$mol_text_code.prototype), "Copy"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Code visualizer.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_text_code_demo
         */
        class $mol_text_code extends $.$mol_text_code {
            render_visible_only() {
                return this.$.$mol_support_css_overflow_anchor();
            }
            text_lines() {
                return (this.text() ?? '').split('\n');
            }
            rows() {
                return this.text_lines().map((_, index) => this.Row(index + 1));
            }
            row_text(index) {
                return this.text_lines()[index - 1];
            }
            row_numb(index) {
                return index;
            }
            find_pos(offset) {
                for (const [index, line] of this.text_lines().entries()) {
                    if (line.length >= offset) {
                        return this.Row(index + 1).find_pos(offset);
                    }
                    else {
                        offset -= line.length + 1;
                    }
                }
                return null;
            }
            sub() {
                return [
                    this.Rows(),
                    ...this.sidebar_showed() ? [this.Copy()] : []
                ];
            }
            syntax() {
                return this.$.$mol_syntax2_md_code;
            }
            uri_base() {
                return $mol_dom_context.document.location.href;
            }
            uri_resolve(uri) {
                if (/^(\w+script+:)+/.test(uri))
                    return null;
                try {
                    const url = new URL(uri, this.uri_base());
                    return url.toString();
                }
                catch (error) {
                    $mol_fail_log(error);
                    return null;
                }
            }
            text_export() {
                return this.text() + '\n';
            }
            row_theme(row) {
                return this.row_themes()[row - 1];
            }
        }
        __decorate([
            $mol_mem
        ], $mol_text_code.prototype, "text_lines", null);
        __decorate([
            $mol_mem
        ], $mol_text_code.prototype, "rows", null);
        __decorate([
            $mol_mem_key
        ], $mol_text_code.prototype, "row_text", null);
        __decorate([
            $mol_mem_key
        ], $mol_text_code.prototype, "find_pos", null);
        __decorate([
            $mol_mem
        ], $mol_text_code.prototype, "sub", null);
        __decorate([
            $mol_mem_key
        ], $mol_text_code.prototype, "uri_resolve", null);
        $$.$mol_text_code = $mol_text_code;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem, px } = $mol_style_unit;
        $mol_style_define($mol_text_code, {
            whiteSpace: 'pre-wrap',
            font: {
                family: 'monospace',
            },
            Rows: {
                padding: $mol_gap.text,
                minWidth: 0,
            },
            Row: {
                font: {
                    family: 'inherit',
                },
            },
            Copy: {
                alignSelf: 'flex-start',
                justifySelf: 'flex-start',
            },
            '@': {
                'mol_text_code_sidebar_showed': {
                    true: {
                        $mol_text_code_line: {
                            margin: {
                                inlineStart: '1.75rem',
                            },
                        },
                    },
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_float) = class $mol_float extends ($.$mol_view) {
		style(){
			return {...(super.style()), "minHeight": "auto"};
		}
	};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/float/float.view.css", "[mol_float] {\n\tposition: sticky;\n\ttop: 0;\n\tleft: 0;\n\tz-index: var(--mol_layer_float);\n\topacity: 1;\n\ttransition: opacity .25s ease-in;\n\tdisplay: block;\n\tbackground: linear-gradient( var(--mol_theme_card), var(--mol_theme_card) ), var(--mol_theme_back);\n\tbox-shadow: 0 0 .5rem hsla(0,0%,0%,.25);\n}\n\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_icon_chevron) = class $mol_icon_chevron extends ($.$mol_icon) {
		path(){
			return "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z";
		}
	};


;
"use strict";


;
	($.$mol_check_expand) = class $mol_check_expand extends ($.$mol_check) {
		level_style(){
			return "0px";
		}
		expanded(next){
			if(next !== undefined) return next;
			return false;
		}
		expandable(){
			return false;
		}
		Icon(){
			const obj = new this.$.$mol_icon_chevron();
			return obj;
		}
		level(){
			return 0;
		}
		style(){
			return {...(super.style()), "paddingLeft": (this.level_style())};
		}
		checked(next){
			return (this.expanded(next));
		}
		enabled(){
			return (this.expandable());
		}
	};
	($mol_mem(($.$mol_check_expand.prototype), "expanded"));
	($mol_mem(($.$mol_check_expand.prototype), "Icon"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Expander for trees, lists, etc
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_check_expand_demo
         */
        class $mol_check_expand extends $.$mol_check_expand {
            level_style() {
                return `${this.level() * 1 - 1}rem`;
            }
            expandable() {
                return this.expanded() !== null;
            }
        }
        $$.$mol_check_expand = $mol_check_expand;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/check/expand/expand.view.css", "[mol_check_expand] {\n\tmin-width: 20px;\n}\n\n:where([mol_check_expand][disabled]) [mol_check_expand_icon] {\n\tvisibility: hidden;\n}\n\n[mol_check_expand_icon] {\n\tbox-shadow: none;\n\tmargin-inline-start: -0.375rem;\n}\n[mol_check_expand_icon] {\n\ttransform: rotateZ(0deg);\n}\n\n:where([mol_check_checked]) [mol_check_expand_icon] {\n\ttransform: rotateZ(90deg);\n}\n\n[mol_check_expand_icon] {\n\tvertical-align: text-top;\n}\n\n[mol_check_expand_label] {\n\tmargin-inline-start: 0;\n}\n");
})($ || ($ = {}));

;
	($.$mol_grid) = class $mol_grid extends ($.$mol_view) {
		rows(){
			return [];
		}
		Table(){
			const obj = new this.$.$mol_grid_table();
			(obj.sub) = () => ((this.rows()));
			return obj;
		}
		head_cells(){
			return [];
		}
		cells(id){
			return [];
		}
		cell_content(id){
			return [];
		}
		cell_content_text(id){
			return (this.cell_content(id));
		}
		cell_content_number(id){
			return (this.cell_content(id));
		}
		col_head_content(id){
			return [];
		}
		cell_level(id){
			return 0;
		}
		cell_expanded(id, next){
			if(next !== undefined) return next;
			return false;
		}
		needle(){
			return "";
		}
		cell_value(id){
			return "";
		}
		Cell_dimmer(id){
			const obj = new this.$.$mol_dimmer();
			(obj.needle) = () => ((this.needle()));
			(obj.haystack) = () => ((this.cell_value(id)));
			return obj;
		}
		row_height(){
			return 32;
		}
		row_ids(){
			return [];
		}
		row_id(id){
			return null;
		}
		col_ids(){
			return [];
		}
		records(){
			return {};
		}
		record(id){
			return null;
		}
		hierarchy(){
			return null;
		}
		hierarchy_col(){
			return "";
		}
		minimal_width(){
			return 0;
		}
		sub(){
			return [(this.Head()), (this.Table())];
		}
		Head(){
			const obj = new this.$.$mol_grid_row();
			(obj.cells) = () => ((this.head_cells()));
			return obj;
		}
		Row(id){
			const obj = new this.$.$mol_grid_row();
			(obj.minimal_height) = () => ((this.row_height()));
			(obj.minimal_width) = () => ((this.minimal_width()));
			(obj.cells) = () => ((this.cells(id)));
			return obj;
		}
		Cell(id){
			const obj = new this.$.$mol_view();
			return obj;
		}
		cell(id){
			return null;
		}
		Cell_text(id){
			const obj = new this.$.$mol_grid_cell();
			(obj.sub) = () => ((this.cell_content_text(id)));
			return obj;
		}
		Cell_number(id){
			const obj = new this.$.$mol_grid_number();
			(obj.sub) = () => ((this.cell_content_number(id)));
			return obj;
		}
		Col_head(id){
			const obj = new this.$.$mol_float();
			(obj.dom_name) = () => ("th");
			(obj.sub) = () => ((this.col_head_content(id)));
			return obj;
		}
		Cell_branch(id){
			const obj = new this.$.$mol_check_expand();
			(obj.level) = () => ((this.cell_level(id)));
			(obj.label) = () => ((this.cell_content(id)));
			(obj.expanded) = (next) => ((this.cell_expanded(id, next)));
			return obj;
		}
		Cell_content(id){
			return [(this.Cell_dimmer(id))];
		}
	};
	($mol_mem(($.$mol_grid.prototype), "Table"));
	($mol_mem_key(($.$mol_grid.prototype), "cell_expanded"));
	($mol_mem_key(($.$mol_grid.prototype), "Cell_dimmer"));
	($mol_mem(($.$mol_grid.prototype), "Head"));
	($mol_mem_key(($.$mol_grid.prototype), "Row"));
	($mol_mem_key(($.$mol_grid.prototype), "Cell"));
	($mol_mem_key(($.$mol_grid.prototype), "Cell_text"));
	($mol_mem_key(($.$mol_grid.prototype), "Cell_number"));
	($mol_mem_key(($.$mol_grid.prototype), "Col_head"));
	($mol_mem_key(($.$mol_grid.prototype), "Cell_branch"));
	($.$mol_grid_table) = class $mol_grid_table extends ($.$mol_list) {};
	($.$mol_grid_row) = class $mol_grid_row extends ($.$mol_view) {
		cells(){
			return [];
		}
		sub(){
			return (this.cells());
		}
	};
	($.$mol_grid_cell) = class $mol_grid_cell extends ($.$mol_view) {
		minimal_height(){
			return 40;
		}
	};
	($.$mol_grid_number) = class $mol_grid_number extends ($.$mol_grid_cell) {};


;
"use strict";
var $;
(function ($) {
    class $mol_state_session extends $mol_object {
        static 'native()';
        static native() {
            if (this['native()'])
                return this['native()'];
            check: try {
                const native = $mol_dom_context.sessionStorage;
                if (!native)
                    break check;
                native.setItem('', '');
                native.removeItem('');
                return this['native()'] = native;
            }
            catch (error) {
                console.warn(error);
            }
            return this['native()'] = {
                getItem(key) {
                    return this[':' + key];
                },
                setItem(key, value) {
                    this[':' + key] = value;
                },
                removeItem(key) {
                    this[':' + key] = void 0;
                }
            };
        }
        static value(key, next) {
            if (next === void 0)
                return JSON.parse(this.native().getItem(key) || 'null');
            if (next === null)
                this.native().removeItem(key);
            else
                this.native().setItem(key, JSON.stringify(next));
            return next;
        }
        prefix() { return ''; }
        value(key, next) {
            return $mol_state_session.value(this.prefix() + '.' + key, next);
        }
    }
    __decorate([
        $mol_mem_key
    ], $mol_state_session, "value", null);
    $.$mol_state_session = $mol_state_session;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_grid extends $.$mol_grid {
            head_cells() {
                return this.col_ids().map(colId => this.Col_head(colId));
            }
            col_head_content(colId) {
                return [colId];
            }
            rows() {
                return this.row_ids().map(id => this.Row(id));
            }
            cells(row_id) {
                return this.col_ids().map(col_id => this.Cell({ row: row_id, col: col_id }));
            }
            col_type(col_id) {
                if (col_id === this.hierarchy_col())
                    return 'branch';
                const rowFirst = this.row_id(0);
                const val = this.record(rowFirst[rowFirst.length - 1])[col_id];
                if (typeof val === 'number')
                    return 'number';
                return 'text';
            }
            Cell(id) {
                switch (this.col_type(id.col).valueOf()) {
                    case 'branch': return this.Cell_branch(id);
                    case 'number': return this.Cell_number(id);
                }
                return this.Cell_text(id);
            }
            cell_content(id) {
                return [this.record(id.row[id.row.length - 1])[id.col]];
            }
            cell_content_text(id) {
                return this.cell_content(id).map(val => typeof val === 'object' ? JSON.stringify(val) : val);
            }
            records() {
                return [];
            }
            record(id) {
                return this.records()[id];
            }
            record_ids() {
                return Object.keys(this.records());
            }
            row_id(index) {
                return this.row_ids().slice(index, index + 1).valueOf()[0];
            }
            col_ids() {
                const rowFirst = this.row_id(0);
                if (rowFirst === void 0)
                    return [];
                const record = this.record(rowFirst[rowFirst.length - 1]);
                if (!record)
                    return [];
                return Object.keys(record);
            }
            hierarchy() {
                const hierarchy = {};
                const root = hierarchy[''] = {
                    id: '',
                    parent: null,
                    sub: [],
                };
                this.record_ids().map(id => {
                    root.sub.push(hierarchy[id] = {
                        id,
                        parent: root,
                        sub: [],
                    });
                });
                return hierarchy;
            }
            row_sub_ids(row) {
                return this.hierarchy()[row[row.length - 1]].sub.map(child => row.concat(child.id));
            }
            row_root_id() {
                return [''];
            }
            cell_level(id) {
                return id.row.length - 1;
            }
            row_ids() {
                const next = [];
                const add = (row) => {
                    next.push(row);
                    if (this.row_expanded(row)) {
                        this.row_sub_ids(row).forEach(child => add(child));
                    }
                };
                this.row_sub_ids(this.row_root_id()).forEach(child => add(child));
                return next;
            }
            row_expanded(row_id, next) {
                if (!this.row_sub_ids(row_id).length)
                    return null;
                const key = `row_expanded(${JSON.stringify(row_id)})`;
                const next2 = $mol_state_session.value(key, next);
                return (next2 == null) ? this.row_expanded_default(row_id) : next2;
            }
            row_expanded_default(row_id) {
                return true;
            }
            cell_expanded(id, next) {
                return this.row_expanded(id.row, next);
            }
            sub() {
                this.head_cells();
                this.rows();
                return super.sub();
            }
        }
        __decorate([
            $mol_mem
        ], $mol_grid.prototype, "head_cells", null);
        __decorate([
            $mol_mem
        ], $mol_grid.prototype, "rows", null);
        __decorate([
            $mol_mem_key
        ], $mol_grid.prototype, "col_type", null);
        __decorate([
            $mol_mem
        ], $mol_grid.prototype, "record_ids", null);
        __decorate([
            $mol_mem
        ], $mol_grid.prototype, "hierarchy", null);
        __decorate([
            $mol_mem
        ], $mol_grid.prototype, "row_ids", null);
        $$.$mol_grid = $mol_grid;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/grid/grid.view.css", "[mol_grid] {\n\tdisplay: block;\n\tflex: 0 1 auto;\n\tposition: relative;\n\toverflow-x: auto;\n}\n\n[mol_grid_gap] {\n\tposition: absolute;\n\tpadding: .1px;\n\ttop: 0;\n\ttransform: translateZ(0);\n}\n\n[mol_grid_table] {\n\tborder-spacing: 0;\n\tdisplay: table-row-group;\n\tposition: relative;\n}\n\n[mol_grid_table] > * {\n\tdisplay: table-row;\n\ttransition: none;\n}\n\n[mol_grid_head] > *,\n[mol_grid_table] > * > * {\n\tdisplay: table-cell;\n\tpadding: var(--mol_gap_text);\n\twhite-space: nowrap;\n\tvertical-align: middle;\n\tbox-shadow: inset 2px 2px 0 -1px var(--mol_theme_line);\n}\n\n[mol_grid_row]:where(:first-child) > * {\n\tbox-shadow: inset 2px 0 0 -1px var(--mol_theme_line);\n}\n\n[mol_grid_table] > * > *:where(:first-child) {\n\tbox-shadow: inset 0px 2px 0 -1px var(--mol_theme_line);\n}\n\n[mol_grid_head] > * {\n\tbox-shadow: inset 2px -2px 0 -1px var(--mol_theme_line);\n}\n\n[mol_grid_head] > *:where(:first-child) {\n\tbox-shadow: inset 0px -2px 0 -1px var(--mol_theme_line);\n}\n\n[mol_grid_table] > [mol_grid_row]:where(:first-child) > *:where(:first-child) {\n\tbox-shadow: none;\n}\t\n\n[mol_grid_head] {\n\tdisplay: table-row;\n\ttransform: none !important;\n}\n\n/* [mol_grid_cell_number] {\n\ttext-align: end;\n} */\n\n[mol_grid_col_head] {\n\tfont-weight: inherit;\n\ttext-align: inherit;\n\tdisplay: table-cell;\n\tcolor: var(--mol_theme_shade);\n}\n\n[mol_grid_cell_dimmer] {\n\tdisplay: inline-block;\n\tvertical-align: inherit;\n}\n");
})($ || ($ = {}));

;
	($.$mol_link) = class $mol_link extends ($.$mol_view) {
		uri_toggle(){
			return "";
		}
		uri_unsafe(){
			return (this.uri_toggle());
		}
		hint(){
			return "";
		}
		hint_safe(){
			return (this.hint());
		}
		target(){
			return "_self";
		}
		file_name(){
			return "";
		}
		current(){
			return false;
		}
		relation(){
			return "";
		}
		event_click(next){
			if(next !== undefined) return next;
			return null;
		}
		click(next){
			return (this.event_click(next));
		}
		uri(){
			return "";
		}
		dom_name(){
			return "a";
		}
		uri_off(){
			return "";
		}
		uri_native(){
			return null;
		}
		external(){
			return false;
		}
		attr(){
			return {
				...(super.attr()), 
				"href": (this.uri_unsafe()), 
				"title": (this.hint_safe()), 
				"target": (this.target()), 
				"download": (this.file_name()), 
				"mol_link_current": (this.current()), 
				"rel": (this.relation())
			};
		}
		sub(){
			return [(this.title())];
		}
		arg(){
			return {};
		}
		event(){
			return {...(super.event()), "click": (next) => (this.click(next))};
		}
	};
	($mol_mem(($.$mol_link.prototype), "event_click"));


;
"use strict";
var $;
(function ($) {
    function $mol_dom_safe_uri(uri) {
        return uri.replace(/^(?=\w+script+:)/, 'about:blank#');
    }
    $.$mol_dom_safe_uri = $mol_dom_safe_uri;
    function $mol_dom_safe_attr(val) {
        return val;
    }
    $.$mol_dom_safe_attr = $mol_dom_safe_attr;
    $.$mol_dom_safe_rules = {
        // defaults
        '': { id: $mol_dom_safe_attr },
        // special
        a: { href: $mol_dom_safe_uri },
        img: {
            src: $mol_dom_safe_uri,
            width: $mol_dom_safe_attr,
            height: $mol_dom_safe_attr,
        },
        object: { src: $mol_dom_safe_uri },
        // blocks
        div: {},
        p: {},
        h1: {},
        h2: {},
        h3: {},
        h4: {},
        h5: {},
        h6: {},
        blockquote: {},
        pre: {},
        ul: {},
        ol: {},
        li: {},
        details: {},
        section: {},
        summary: {},
        hr: {},
        table: {},
        tr: {},
        td: {},
        // inlines
        span: {},
        strong: {},
        em: {},
        br: {},
        ins: {},
        del: {},
        code: {},
    };
    function $mol_dom_safe(nodes) {
        const res = [];
        for (const node of nodes) {
            if (node.nodeType === node.TEXT_NODE) {
                res.push(node);
                continue;
            }
            if (node.nodeType === node.ELEMENT_NODE) {
                const kids = this.$mol_dom_safe([...node.childNodes]);
                const allowed = this.$mol_dom_safe_rules[node.localName];
                if (!allowed) {
                    res.push(...kids);
                    continue;
                }
                for (const attr of [...node.attributes]) {
                    const proc = allowed[attr.localName] ?? this.$mol_dom_safe_rules[''][attr.localName];
                    if (proc)
                        attr.nodeValue = proc(attr.nodeValue);
                    else
                        node.removeAttribute(attr.nodeName);
                }
                $mol_dom_render_children(node, kids);
                res.push(node);
                continue;
            }
        }
        return res;
    }
    $.$mol_dom_safe = $mol_dom_safe;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Dynamic hyperlink. It can add, change or remove parameters. A link that leads to the current page has [mol_link_current] attribute set to true.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_link_demo
         */
        class $mol_link extends $.$mol_link {
            uri_toggle() {
                return this.current() ? this.uri_off() : this.uri();
            }
            uri() {
                return new this.$.$mol_state_arg(this.state_key()).link(this.arg());
            }
            uri_off() {
                const arg2 = {};
                for (let i in this.arg())
                    arg2[i] = null;
                return new this.$.$mol_state_arg(this.state_key()).link(arg2);
            }
            uri_native() {
                const base = this.$.$mol_state_arg.href();
                return new URL(this.uri(), base);
            }
            current() {
                const base = this.$.$mol_state_arg.href_normal();
                const target = this.uri_native().toString();
                if (base === target)
                    return true;
                const args = this.arg();
                const keys = Object.keys(args).filter(key => args[key] != null);
                if (keys.length === 0)
                    return false;
                for (const key of keys) {
                    if (this.$.$mol_state_arg.value(key) != args[key])
                        return false;
                }
                return true;
            }
            file_name() {
                return null;
            }
            minimal_height() {
                return Math.max(super.minimal_height(), 24);
            }
            external() {
                return this.uri_native().origin !== $mol_dom_context.location.origin;
            }
            target() {
                return this.external() ? '_blank' : '_self';
            }
            hint_safe() {
                try {
                    return this.hint();
                }
                catch (error) {
                    $mol_fail_log(error);
                    if (error instanceof Error)
                        return '💥' + error.message;
                    return '';
                }
            }
            uri_unsafe() {
                return $mol_dom_safe_uri(super.uri_unsafe());
            }
        }
        __decorate([
            $mol_mem
        ], $mol_link.prototype, "uri_toggle", null);
        __decorate([
            $mol_mem
        ], $mol_link.prototype, "uri", null);
        __decorate([
            $mol_mem
        ], $mol_link.prototype, "uri_off", null);
        __decorate([
            $mol_mem
        ], $mol_link.prototype, "uri_native", null);
        __decorate([
            $mol_mem
        ], $mol_link.prototype, "current", null);
        $$.$mol_link = $mol_link;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const { rem } = $mol_style_unit;
    $mol_style_define($mol_link, {
        textDecoration: 'none',
        color: $mol_theme.control,
        stroke: 'currentColor',
        cursor: 'pointer',
        padding: $mol_gap.text,
        boxSizing: 'border-box',
        position: 'relative',
        minWidth: rem(2.5),
        minHeight: rem(2.5),
        gap: $mol_gap.space,
        border: {
            radius: $mol_gap.round,
        },
        ':hover': {
            background: {
                color: $mol_theme.hover,
            },
        },
        ':focus': {
            outline: 'none',
        },
        ':focus-visible': {
            outline: 'none',
            background: {
                color: $mol_theme.hover,
            }
        },
        ':active': {
            color: $mol_theme.focus,
        },
        '@': {
            mol_link_current: {
                'true': {
                    color: $mol_theme.current,
                    textShadow: '0 0',
                }
            }
        },
    });
})($ || ($ = {}));

;
	($.$mol_image) = class $mol_image extends ($.$mol_view) {
		uri(){
			return "";
		}
		title(){
			return "";
		}
		loading(){
			return "lazy";
		}
		decoding(){
			return "async";
		}
		cors(){
			return null;
		}
		natural_width(){
			return 0;
		}
		natural_height(){
			return 0;
		}
		load(next){
			if(next !== undefined) return next;
			return null;
		}
		dom_name(){
			return "img";
		}
		attr(){
			return {
				...(super.attr()), 
				"src": (this.uri()), 
				"title": (this.hint()), 
				"alt": (this.title()), 
				"loading": (this.loading()), 
				"decoding": (this.decoding()), 
				"crossOrigin": (this.cors()), 
				"width": (this.natural_width()), 
				"height": (this.natural_height())
			};
		}
		event(){
			return {"load": (next) => (this.load(next))};
		}
		minimal_width(){
			return 16;
		}
		minimal_height(){
			return 16;
		}
	};
	($mol_mem(($.$mol_image.prototype), "load"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_image extends $.$mol_image {
            natural_width(next) {
                const dom = this.dom_node();
                if (dom.naturalWidth)
                    return dom.naturalWidth;
                const found = this.uri().match(/\bwidth=(\d+)/);
                return found ? Number(found[1]) : null;
            }
            natural_height(next) {
                const dom = this.dom_node();
                if (dom.naturalHeight)
                    return dom.naturalHeight;
                const found = this.uri().match(/\bheight=(\d+)/);
                return found ? Number(found[1]) : null;
            }
            load() {
                this.natural_width(null);
                this.natural_height(null);
            }
        }
        __decorate([
            $mol_mem
        ], $mol_image.prototype, "natural_width", null);
        __decorate([
            $mol_mem
        ], $mol_image.prototype, "natural_height", null);
        $$.$mol_image = $mol_image;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/image/image.view.css", "[mol_image] {\n\tborder-radius: var(--mol_gap_round);\n\toverflow: hidden;\n\tflex: 0 1 auto;\n\tmax-width: 100%;\n\tobject-fit: cover;\n\theight: fit-content;\n}\n");
})($ || ($ = {}));

;
	($.$mol_link_iconed) = class $mol_link_iconed extends ($.$mol_link) {
		icon(){
			return "";
		}
		Icon(){
			const obj = new this.$.$mol_image();
			(obj.uri) = () => ((this.icon()));
			(obj.title) = () => ("");
			return obj;
		}
		title(){
			return (this.uri());
		}
		sub(){
			return [(this.Icon())];
		}
		content(){
			return [(this.title())];
		}
		host(){
			return "";
		}
	};
	($mol_mem(($.$mol_link_iconed.prototype), "Icon"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_link_iconed extends $.$mol_link_iconed {
            icon() {
                return `https://favicon.yandex.net/favicon/${this.host()}?color=0,0,0,0&size=32&stub=1`;
                // return `https://api.faviconkit.com/${ this.host() }/16`
            }
            host() {
                const base = this.$.$mol_state_arg.href();
                const url = new URL(this.uri(), base);
                return url.hostname;
            }
            title() {
                const uri = this.uri();
                const host = this.host();
                const suffix = (host ? uri.split(this.host(), 2)[1] : uri)?.replace(/^[\/\?#!]+/, '');
                return decodeURIComponent(suffix || host).replace(/^\//, ' ');
            }
            sub() {
                return [
                    ...this.host() ? [this.Icon()] : [],
                    ...this.content() ? [' ', ...this.content()] : [],
                ];
            }
        }
        __decorate([
            $mol_mem
        ], $mol_link_iconed.prototype, "icon", null);
        __decorate([
            $mol_mem
        ], $mol_link_iconed.prototype, "host", null);
        __decorate([
            $mol_mem
        ], $mol_link_iconed.prototype, "title", null);
        __decorate([
            $mol_mem
        ], $mol_link_iconed.prototype, "sub", null);
        $$.$mol_link_iconed = $mol_link_iconed;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/link/iconed/iconed.view.css", "[mol_link_iconed] {\n\talign-items: baseline;\n\tdisplay: inline-flex;\n\tpadding: var(--mol_gap_text);\n}\n\n[mol_link_iconed_icon] {\n\tbox-shadow: none;\n\theight: 1.5em;\n\twidth: 1em;\n\tflex: 0 0 auto;\n\tdisplay: inline-block;\n\talign-self: normal;\n\tvertical-align: top;\n\tborder-radius: 0;\n\tobject-fit: scale-down;\n\topacity: .75;\n}\n\n[mol_theme=\"$mol_theme_dark\"] [mol_link_iconed_icon] {\n\tfilter: var(--mol_theme_image);\n}\n");
})($ || ($ = {}));

;
	($.$mol_embed_native) = class $mol_embed_native extends ($.$mol_scroll) {
		uri(next){
			if(next !== undefined) return next;
			return "about:config";
		}
		title(){
			return "";
		}
		Fallback(){
			const obj = new this.$.$mol_link();
			(obj.uri) = () => ((this.uri()));
			(obj.sub) = () => ([(this.title())]);
			return obj;
		}
		uri_change(next){
			if(next !== undefined) return next;
			return null;
		}
		dom_name(){
			return "iframe";
		}
		window(){
			return null;
		}
		attr(){
			return {...(super.attr()), "src": (this.uri())};
		}
		sub(){
			return [(this.Fallback())];
		}
		message(){
			return {"hashchange": (next) => (this.uri_change(next))};
		}
	};
	($mol_mem(($.$mol_embed_native.prototype), "uri"));
	($mol_mem(($.$mol_embed_native.prototype), "Fallback"));
	($mol_mem(($.$mol_embed_native.prototype), "uri_change"));


;
"use strict";
var $;
(function ($) {
    function $mol_wait_timeout_async(timeout) {
        const promise = new $mol_promise();
        const task = new this.$mol_after_timeout(timeout, () => promise.done());
        return Object.assign(promise, {
            destructor: () => task.destructor()
        });
    }
    $.$mol_wait_timeout_async = $mol_wait_timeout_async;
    function $mol_wait_timeout(timeout) {
        return this.$mol_wire_sync(this).$mol_wait_timeout_async(timeout);
    }
    $.$mol_wait_timeout = $mol_wait_timeout;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_embed_native extends $.$mol_embed_native {
            window() {
                $mol_wire_solid();
                this.uri_resource();
                return $mol_wire_sync(this).load(this.dom_node_actual());
            }
            load(frame) {
                return new Promise((done, fail) => {
                    frame.onload = () => {
                        try {
                            if (frame.contentWindow.location.href === 'about:blank') {
                                return;
                            }
                        }
                        catch { }
                        done(frame.contentWindow);
                    };
                    frame.onerror = (event) => {
                        fail(typeof event === 'string' ? new Error(event) : event.error || event);
                    };
                });
            }
            uri_resource() {
                return this.uri().replace(/#.*/, '');
            }
            message_listener() {
                return new $mol_dom_listener($mol_dom_context, 'message', $mol_wire_async(this).message_receive);
            }
            sub_visible() {
                this.window();
                return super.sub_visible();
            }
            message_receive(event) {
                if (!event)
                    return;
                if (event.source !== this.window())
                    return;
                if (!Array.isArray(event.data))
                    return;
                this.message()[event.data[0]]?.(event);
            }
            uri_change(event) {
                this.$.$mol_wait_timeout(1000);
                this.uri(event.data[1]);
            }
            auto() {
                return [
                    this.message_listener(),
                    this.window(),
                ];
            }
        }
        __decorate([
            $mol_mem
        ], $mol_embed_native.prototype, "window", null);
        __decorate([
            $mol_mem
        ], $mol_embed_native.prototype, "uri_resource", null);
        __decorate([
            $mol_mem
        ], $mol_embed_native.prototype, "message_listener", null);
        $$.$mol_embed_native = $mol_embed_native;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/embed/native/native.view.css", "[mol_embed_native] {\n\tmin-width: 0;\n\tmin-height: 0;\n\tmax-width: 100%;\n\tmax-height: 100vh;\n\tobject-fit: cover;\n\tdisplay: flex;\n\tflex: 1 1 auto;\n\tobject-position: top left;\n\tborder-radius: var(--mol_gap_round);\n\taspect-ratio: 4/3;\n\tborder: none;\n}\n");
})($ || ($ = {}));

;
	($.$mol_icon_youtube) = class $mol_icon_youtube extends ($.$mol_icon) {
		path(){
			return "M10,15L15.19,12L10,9V15M21.56,7.17C21.69,7.64 21.78,8.27 21.84,9.07C21.91,9.87 21.94,10.56 21.94,11.16L22,12C22,14.19 21.84,15.8 21.56,16.83C21.31,17.73 20.73,18.31 19.83,18.56C19.36,18.69 18.5,18.78 17.18,18.84C15.88,18.91 14.69,18.94 13.59,18.94L12,19C7.81,19 5.2,18.84 4.17,18.56C3.27,18.31 2.69,17.73 2.44,16.83C2.31,16.36 2.22,15.73 2.16,14.93C2.09,14.13 2.06,13.44 2.06,12.84L2,12C2,9.81 2.16,8.2 2.44,7.17C2.69,6.27 3.27,5.69 4.17,5.44C4.64,5.31 5.5,5.22 6.82,5.16C8.12,5.09 9.31,5.06 10.41,5.06L12,5C16.19,5 18.8,5.16 19.83,5.44C20.73,5.69 21.31,6.27 21.56,7.17Z";
		}
	};


;
"use strict";


;
	($.$mol_frame) = class $mol_frame extends ($.$mol_embed_native) {
		allow(){
			return "";
		}
		html(){
			return null;
		}
		attr(){
			return {
				"tabindex": (this.tabindex()), 
				"allow": (this.allow()), 
				"src": (this.uri()), 
				"srcdoc": (this.html())
			};
		}
		fullscreen(){
			return true;
		}
		accelerometer(){
			return true;
		}
		autoplay(){
			return true;
		}
		encription(){
			return true;
		}
		gyroscope(){
			return true;
		}
		pip(){
			return true;
		}
		clipboard_read(){
			return true;
		}
		clipboard_write(){
			return true;
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_frame_demo
         */
        class $mol_frame extends $.$mol_frame {
            window() {
                // if( this.html() ) return ( this.dom_node() as HTMLIFrameElement ).contentWindow!
                return super.window();
            }
            allow() {
                return [
                    ...this.fullscreen() ? ['fullscreen'] : [],
                    ...this.accelerometer() ? ['accelerometer'] : [],
                    ...this.autoplay() ? ['autoplay'] : [],
                    ...this.encription() ? ['encrypted-media'] : [],
                    ...this.gyroscope() ? ['gyroscope'] : [],
                    ...this.pip() ? ['picture-in-picture'] : [],
                    ...this.clipboard_read() ? [`clipboard-read ${this.uri()}`] : [],
                    ...this.clipboard_write() ? [`clipboard-write ${this.uri()}`] : [],
                ].join('; ');
            }
        }
        $$.$mol_frame = $mol_frame;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_define($mol_frame, {
        border: {
            style: 'none',
        },
        maxHeight: $mol_style_unit.vh(100),
    });
})($ || ($ = {}));

;
	($.$mol_embed_service) = class $mol_embed_service extends ($.$mol_check) {
		active(next){
			if(next !== undefined) return next;
			return false;
		}
		title(){
			return "";
		}
		video_preview(){
			return "";
		}
		Image(){
			const obj = new this.$.$mol_image();
			(obj.title) = () => ((this.title()));
			(obj.uri) = () => ((this.video_preview()));
			return obj;
		}
		Hint(){
			const obj = new this.$.$mol_icon_youtube();
			return obj;
		}
		video_embed(){
			return "";
		}
		Frame(){
			const obj = new this.$.$mol_frame();
			(obj.title) = () => ((this.title()));
			(obj.uri) = () => ((this.video_embed()));
			return obj;
		}
		uri(){
			return "";
		}
		video_id(){
			return "";
		}
		checked(next){
			return (this.active(next));
		}
		sub(){
			return [
				(this.Image()), 
				(this.Hint()), 
				(this.Frame())
			];
		}
	};
	($mol_mem(($.$mol_embed_service.prototype), "active"));
	($mol_mem(($.$mol_embed_service.prototype), "Image"));
	($mol_mem(($.$mol_embed_service.prototype), "Hint"));
	($mol_mem(($.$mol_embed_service.prototype), "Frame"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_embed_service extends $.$mol_embed_service {
            sub() {
                return this.active()
                    ? [this.Frame()]
                    : [this.Image(), this.Hint()];
            }
        }
        __decorate([
            $mol_mem
        ], $mol_embed_service.prototype, "sub", null);
        $$.$mol_embed_service = $mol_embed_service;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/embed/service/service.view.css", "[mol_embed_service] {\n\tpadding: 0;\n\tmax-width: 100%;\n}\n\n[mol_embed_service_image] {\n\tflex: auto 1 1;\n\twidth: 100vw;\n}\n\n[mol_embed_service_frame] {\n\twidth: 100vw;\n}\n\n[mol_embed_service_hint] {\n\tposition: absolute;\n    left: 50%;\n    top: 50%;\n    width: 50%;\n    height: 50%;\n    opacity: 0.3;\n    transform: translate(-50%, -50%);\n}\n\n[mol_embed_service]:hover [mol_embed_service_hint] {\n\topacity: .6;\n}\n");
})($ || ($ = {}));

;
	($.$mol_embed_youtube) = class $mol_embed_youtube extends ($.$mol_embed_service) {};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_embed_youtube extends $.$mol_embed_youtube {
            video_embed() {
                return `https://www.youtube.com/embed/${encodeURIComponent(this.video_id())}?autoplay=1&loop=1`;
            }
            video_id() {
                return this.uri().match(/^https\:\/\/www\.youtube\.com\/(?:embed\/|shorts\/|watch\?v=)([^\/&?#]+)/)?.[1]
                    ?? this.uri().match(/^https\:\/\/youtu\.be\/([^\/&?#]+)/)?.[1]
                    ?? 'about:blank';
            }
            video_preview() {
                return `https://i.ytimg.com/vi/${this.video_id()}/sddefault.jpg`;
            }
        }
        __decorate([
            $mol_mem
        ], $mol_embed_youtube.prototype, "video_embed", null);
        __decorate([
            $mol_mem
        ], $mol_embed_youtube.prototype, "video_id", null);
        __decorate([
            $mol_mem
        ], $mol_embed_youtube.prototype, "video_preview", null);
        $$.$mol_embed_youtube = $mol_embed_youtube;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_embed_rutube) = class $mol_embed_rutube extends ($.$mol_embed_service) {};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_embed_rutube extends $.$mol_embed_rutube {
            video_embed() {
                return `https://rutube.ru/play/embed/${encodeURIComponent(this.video_id())}`;
            }
            video_id() {
                return this.uri().match(/^https:\/\/rutube.ru\/video\/([^\/&?#]+)/)?.[1] ?? 'about:blank';
            }
            video_preview() {
                return `https://rutube.ru/api/video/${this.video_id()}/thumbnail/?redirect=1`;
            }
        }
        __decorate([
            $mol_mem
        ], $mol_embed_rutube.prototype, "video_embed", null);
        __decorate([
            $mol_mem
        ], $mol_embed_rutube.prototype, "video_id", null);
        __decorate([
            $mol_mem
        ], $mol_embed_rutube.prototype, "video_preview", null);
        $$.$mol_embed_rutube = $mol_embed_rutube;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_embed_vklive) = class $mol_embed_vklive extends ($.$mol_embed_service) {};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_embed_vklive extends $.$mol_embed_vklive {
            video_embed() {
                return `https://live.vkvideo.ru/app/embed/${this.channel_id()}/${this.video_id()}`;
            }
            channel_id() {
                return this.uri().match(/^https:\/\/live\.vkvideo\.ru\/([^\/&?#]+)/)?.[1] ?? '';
            }
            video_id() {
                return this.uri().match(/^https:\/\/live\.vkvideo\.ru\/[^\/&?#]+\/record\/([^\/&?#]+)/)?.[1] ?? '';
            }
            video_preview() {
                return `https://images.live.vkvideo.ru/public_video_stream/record/${this.video_id()}/preview`;
            }
        }
        __decorate([
            $mol_mem
        ], $mol_embed_vklive.prototype, "video_embed", null);
        __decorate([
            $mol_mem
        ], $mol_embed_vklive.prototype, "channel_id", null);
        __decorate([
            $mol_mem
        ], $mol_embed_vklive.prototype, "video_id", null);
        __decorate([
            $mol_mem
        ], $mol_embed_vklive.prototype, "video_preview", null);
        $$.$mol_embed_vklive = $mol_embed_vklive;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_embed_any) = class $mol_embed_any extends ($.$mol_view) {
		title(){
			return "";
		}
		uri(){
			return "";
		}
		Image(){
			const obj = new this.$.$mol_image();
			(obj.title) = () => ((this.title()));
			(obj.uri) = () => ((this.uri()));
			return obj;
		}
		Object(){
			const obj = new this.$.$mol_embed_native();
			(obj.title) = () => ((this.title()));
			(obj.uri) = () => ((this.uri()));
			return obj;
		}
		Youtube(){
			const obj = new this.$.$mol_embed_youtube();
			(obj.title) = () => ((this.title()));
			(obj.uri) = () => ((this.uri()));
			return obj;
		}
		Rutube(){
			const obj = new this.$.$mol_embed_rutube();
			(obj.title) = () => ((this.title()));
			(obj.uri) = () => ((this.uri()));
			return obj;
		}
		Vklive(){
			const obj = new this.$.$mol_embed_vklive();
			(obj.title) = () => ((this.title()));
			(obj.uri) = () => ((this.uri()));
			return obj;
		}
	};
	($mol_mem(($.$mol_embed_any.prototype), "Image"));
	($mol_mem(($.$mol_embed_any.prototype), "Object"));
	($mol_mem(($.$mol_embed_any.prototype), "Youtube"));
	($mol_mem(($.$mol_embed_any.prototype), "Rutube"));
	($mol_mem(($.$mol_embed_any.prototype), "Vklive"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_embed_any extends $.$mol_embed_any {
            type() {
                try {
                    const uri = this.uri();
                    if (/\b(png|gif|jpg|jpeg|jfif|webp|svg)\b/.test(uri))
                        return 'image';
                    if (/^https:\/\/www\.youtube\.com\//.test(uri))
                        return 'youtube';
                    if (/^https:\/\/youtu\.be\//.test(uri))
                        return 'youtube';
                    if (/^https:\/\/rutube\.ru\//.test(uri))
                        return 'rutube';
                    if (/^https:\/\/live\.vkvideo\.ru\//.test(uri))
                        return 'vklive';
                }
                catch (error) {
                    $mol_fail_log(error);
                    return 'image';
                }
                return 'object';
            }
            sub() {
                switch (this.type()) {
                    case 'image': return [this.Image()];
                    case 'youtube': return [this.Youtube()];
                    case 'rutube': return [this.Rutube()];
                    case 'vklive': return [this.Vklive()];
                    default: return [this.Object()];
                }
            }
        }
        __decorate([
            $mol_mem
        ], $mol_embed_any.prototype, "type", null);
        __decorate([
            $mol_mem
        ], $mol_embed_any.prototype, "sub", null);
        $$.$mol_embed_any = $mol_embed_any;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_expander) = class $mol_expander extends ($.$mol_list) {
		expanded(next){
			if(next !== undefined) return next;
			return false;
		}
		expandable(){
			return true;
		}
		label(){
			return [(this.title())];
		}
		Trigger(){
			const obj = new this.$.$mol_check_expand();
			(obj.checked) = (next) => ((this.expanded(next)));
			(obj.expandable) = () => ((this.expandable()));
			(obj.label) = () => ((this.label()));
			return obj;
		}
		Tools(){
			return null;
		}
		Label(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Trigger()), (this.Tools())]);
			return obj;
		}
		content(){
			return [];
		}
		Content(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ((this.content()));
			return obj;
		}
		rows(){
			return [(this.Label()), (this.Content())];
		}
	};
	($mol_mem(($.$mol_expander.prototype), "expanded"));
	($mol_mem(($.$mol_expander.prototype), "Trigger"));
	($mol_mem(($.$mol_expander.prototype), "Label"));
	($mol_mem(($.$mol_expander.prototype), "Content"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Component which expands any content on title click.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_expander_demo
         */
        class $mol_expander extends $.$mol_expander {
            rows() {
                return [
                    this.Label(),
                    ...this.expanded() ? [this.Content()] : []
                ];
            }
            expandable() {
                return this.content().length > 0;
            }
        }
        __decorate([
            $mol_mem
        ], $mol_expander.prototype, "rows", null);
        $$.$mol_expander = $mol_expander;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/expander/expander.view.css", "[mol_expander] {\n\tflex-direction: column;\n}\n\n[mol_expander_label] {\n\tdisplay: flex;\n\tflex-wrap: wrap;\n\tborder-radius: var(--mol_gap_round);\n}\n\n[mol_expander_trigger] {\n\tflex: auto;\n\tposition: relative;\n}\n");
})($ || ($ = {}));

;
	($.$mol_text) = class $mol_text extends ($.$mol_list) {
		auto_scroll(){
			return null;
		}
		block_content(id){
			return [];
		}
		quote_text(id){
			return "";
		}
		highlight(){
			return "";
		}
		uri_resolve(id){
			return "";
		}
		code_sidebar_showed(){
			return true;
		}
		list_type(id){
			return "-";
		}
		list_text(id){
			return "";
		}
		header_level(id){
			return 1;
		}
		header_arg(id){
			return {};
		}
		pre_text(id){
			return "";
		}
		pre_themes(id){
			return [];
		}
		table_head_cells(id){
			return [];
		}
		table_rows(id){
			return [];
		}
		table_cells(id){
			return [];
		}
		table_cell_text(id){
			return "";
		}
		grid_rows(id){
			return [];
		}
		grid_cells(id){
			return [];
		}
		grid_cell_text(id){
			return "";
		}
		line_text(id){
			return "";
		}
		line_type(id){
			return "";
		}
		line_content(id){
			return [];
		}
		code_syntax(){
			return null;
		}
		link_uri(id){
			return "";
		}
		link_host(id){
			return "";
		}
		spoiler_label(id){
			return "";
		}
		Spoiler_label(id){
			const obj = new this.$.$mol_text();
			(obj.text) = () => ((this.spoiler_label(id)));
			(obj.highlight) = () => ((this.highlight()));
			(obj.uri_resolve) = (id) => ((this.uri_resolve(id)));
			(obj.code_sidebar_showed) = () => ((this.code_sidebar_showed()));
			return obj;
		}
		spoiler_content(id){
			return "";
		}
		Spoiler_content(id){
			const obj = new this.$.$mol_text();
			(obj.text) = () => ((this.spoiler_content(id)));
			(obj.highlight) = () => ((this.highlight()));
			(obj.uri_resolve) = (id) => ((this.uri_resolve(id)));
			(obj.code_sidebar_showed) = () => ((this.code_sidebar_showed()));
			return obj;
		}
		uri_base(){
			return "";
		}
		text(){
			return "";
		}
		param(){
			return "";
		}
		flow_tokens(){
			return [];
		}
		block_text(id){
			return "";
		}
		auto(){
			return [(this.auto_scroll())];
		}
		Paragraph(id){
			const obj = new this.$.$mol_paragraph();
			(obj.sub) = () => ((this.block_content(id)));
			return obj;
		}
		Quote(id){
			const obj = new this.$.$mol_text();
			(obj.text) = () => ((this.quote_text(id)));
			(obj.auto_scroll) = () => (null);
			(obj.highlight) = () => ((this.highlight()));
			(obj.uri_resolve) = (id) => ((this.uri_resolve(id)));
			(obj.code_sidebar_showed) = () => ((this.code_sidebar_showed()));
			return obj;
		}
		List(id){
			const obj = new this.$.$mol_text_list();
			(obj.type) = () => ((this.list_type(id)));
			(obj.text) = () => ((this.list_text(id)));
			(obj.highlight) = () => ((this.highlight()));
			(obj.uri_resolve) = (id) => ((this.uri_resolve(id)));
			(obj.code_sidebar_showed) = () => ((this.code_sidebar_showed()));
			return obj;
		}
		item_index(id){
			return 0;
		}
		Header(id){
			const obj = new this.$.$mol_text_header();
			(obj.minimal_height) = () => (40);
			(obj.level) = () => ((this.header_level(id)));
			(obj.content) = () => ((this.block_content(id)));
			(obj.arg) = () => ((this.header_arg(id)));
			return obj;
		}
		Pre(id){
			const obj = new this.$.$mol_text_code();
			(obj.text) = () => ((this.pre_text(id)));
			(obj.row_themes) = () => ((this.pre_themes(id)));
			(obj.highlight) = () => ((this.highlight()));
			(obj.uri_resolve) = (id) => ((this.uri_resolve(id)));
			(obj.sidebar_showed) = () => ((this.code_sidebar_showed()));
			return obj;
		}
		Cut(id){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("hr");
			return obj;
		}
		Table(id){
			const obj = new this.$.$mol_grid();
			(obj.head_cells) = () => ((this.table_head_cells(id)));
			(obj.rows) = () => ((this.table_rows(id)));
			return obj;
		}
		Table_row(id){
			const obj = new this.$.$mol_grid_row();
			(obj.cells) = () => ((this.table_cells(id)));
			return obj;
		}
		Table_cell(id){
			const obj = new this.$.$mol_text();
			(obj.auto_scroll) = () => (null);
			(obj.text) = () => ((this.table_cell_text(id)));
			(obj.highlight) = () => ((this.highlight()));
			(obj.uri_resolve) = (id) => ((this.uri_resolve(id)));
			(obj.code_sidebar_showed) = () => ((this.code_sidebar_showed()));
			return obj;
		}
		Grid(id){
			const obj = new this.$.$mol_grid();
			(obj.rows) = () => ((this.grid_rows(id)));
			return obj;
		}
		Grid_row(id){
			const obj = new this.$.$mol_grid_row();
			(obj.cells) = () => ((this.grid_cells(id)));
			return obj;
		}
		Grid_cell(id){
			const obj = new this.$.$mol_text();
			(obj.auto_scroll) = () => (null);
			(obj.text) = () => ((this.grid_cell_text(id)));
			(obj.highlight) = () => ((this.highlight()));
			(obj.uri_resolve) = (id) => ((this.uri_resolve(id)));
			(obj.code_sidebar_showed) = () => ((this.code_sidebar_showed()));
			return obj;
		}
		String(id){
			const obj = new this.$.$mol_dimmer();
			(obj.dom_name) = () => ("span");
			(obj.needle) = () => ((this.highlight()));
			(obj.haystack) = () => ((this.line_text(id)));
			return obj;
		}
		Span(id){
			const obj = new this.$.$mol_text_span();
			(obj.dom_name) = () => ("span");
			(obj.type) = () => ((this.line_type(id)));
			(obj.sub) = () => ((this.line_content(id)));
			return obj;
		}
		Code_line(id){
			const obj = new this.$.$mol_text_code_line();
			(obj.numb_showed) = () => (false);
			(obj.highlight) = () => ((this.highlight()));
			(obj.text) = () => ((this.line_text(id)));
			(obj.uri_resolve) = (id) => ((this.uri_resolve(id)));
			(obj.syntax) = () => ((this.code_syntax()));
			return obj;
		}
		Link(id){
			const obj = new this.$.$mol_link_iconed();
			(obj.uri) = () => ((this.link_uri(id)));
			(obj.content) = () => ((this.line_content(id)));
			return obj;
		}
		Link_http(id){
			const obj = new this.$.$mol_link_iconed();
			(obj.uri) = () => ((this.link_uri(id)));
			(obj.content) = () => ([(this.link_host(id))]);
			return obj;
		}
		Embed(id){
			const obj = new this.$.$mol_embed_any();
			(obj.uri) = () => ((this.link_uri(id)));
			(obj.title) = () => ((this.line_text(id)));
			return obj;
		}
		Spoiler(id){
			const obj = new this.$.$mol_expander();
			(obj.label) = () => ([(this.Spoiler_label(id))]);
			(obj.content) = () => ([(this.Spoiler_content(id))]);
			return obj;
		}
	};
	($mol_mem_key(($.$mol_text.prototype), "Spoiler_label"));
	($mol_mem_key(($.$mol_text.prototype), "Spoiler_content"));
	($mol_mem_key(($.$mol_text.prototype), "Paragraph"));
	($mol_mem_key(($.$mol_text.prototype), "Quote"));
	($mol_mem_key(($.$mol_text.prototype), "List"));
	($mol_mem_key(($.$mol_text.prototype), "Header"));
	($mol_mem_key(($.$mol_text.prototype), "Pre"));
	($mol_mem_key(($.$mol_text.prototype), "Cut"));
	($mol_mem_key(($.$mol_text.prototype), "Table"));
	($mol_mem_key(($.$mol_text.prototype), "Table_row"));
	($mol_mem_key(($.$mol_text.prototype), "Table_cell"));
	($mol_mem_key(($.$mol_text.prototype), "Grid"));
	($mol_mem_key(($.$mol_text.prototype), "Grid_row"));
	($mol_mem_key(($.$mol_text.prototype), "Grid_cell"));
	($mol_mem_key(($.$mol_text.prototype), "String"));
	($mol_mem_key(($.$mol_text.prototype), "Span"));
	($mol_mem_key(($.$mol_text.prototype), "Code_line"));
	($mol_mem_key(($.$mol_text.prototype), "Link"));
	($mol_mem_key(($.$mol_text.prototype), "Link_http"));
	($mol_mem_key(($.$mol_text.prototype), "Embed"));
	($mol_mem_key(($.$mol_text.prototype), "Spoiler"));
	($.$mol_text_header) = class $mol_text_header extends ($.$mol_paragraph) {
		arg(){
			return {};
		}
		content(){
			return [];
		}
		Link(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ((this.arg()));
			(obj.hint) = () => ((this.$.$mol_locale.text("$mol_text_header_Link_hint")));
			(obj.sub) = () => ((this.content()));
			return obj;
		}
		level(){
			return 1;
		}
		sub(){
			return [(this.Link())];
		}
	};
	($mol_mem(($.$mol_text_header.prototype), "Link"));
	($.$mol_text_span) = class $mol_text_span extends ($.$mol_paragraph) {
		type(){
			return "";
		}
		dom_name(){
			return "span";
		}
		attr(){
			return {...(super.attr()), "mol_text_type": (this.type())};
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Markdown visualizer.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_text_demo
         */
        class $mol_text extends $.$mol_text {
            flow_tokens() {
                const tokens = [];
                this.$.$mol_syntax2_md_flow.tokenize(this.text(), (name, found, chunks) => tokens.push({ name, found, chunks }));
                return tokens;
            }
            block_type(index) {
                return this.flow_tokens()[index].name;
            }
            rows() {
                return this.flow_tokens().map(({ name }, index) => {
                    switch (name) {
                        case 'quote': return this.Quote(index);
                        case 'spoiler': return this.Spoiler(index);
                        case 'header': return this.Header(index);
                        case 'list': return this.List(index);
                        case 'code': return this.Pre(index);
                        case 'code-indent': return this.Pre(index);
                        case 'table': return this.Table(index);
                        case 'grid': return this.Grid(index);
                        case 'cut': return this.Cut(index);
                        default: return this.Paragraph(index);
                    }
                });
            }
            param() {
                return this.toString().replace(/^.*?[\)>]\./, '').replace(/[(<>)]/g, '');
            }
            header_level(index) {
                return this.flow_tokens()[index].chunks[0].length;
            }
            header_arg(index) {
                return {
                    [this.param()]: this.block_text(index)
                };
            }
            list_type(index) {
                return this.flow_tokens()[index].chunks[1] ?? '';
            }
            item_index(index) {
                return this.flow_tokens().slice(0, index).filter(token => token.name === 'block').length + 1;
            }
            pre_text(index) {
                const token = this.flow_tokens()[index];
                return (token.chunks[2] ?? token.chunks[0].replace(/^(\t| (?:\+\+|--|\*\*|  ) )/gm, '')).replace(/[\n\r]*$/, '');
            }
            pre_themes(index) {
                const token = this.flow_tokens()[index];
                const names = {
                    ' ** ': '$mol_theme_accent',
                    ' ++ ': '$mol_theme_current',
                    ' -- ': '$mol_theme_special',
                };
                return token.chunks[0].split('\n')
                    .map(line => names[line.match(/^ (?:\+\+|--|\*\*|  ) /gm)?.[0] ?? ''] ?? null);
            }
            quote_text(index) {
                return this.flow_tokens()[index].chunks[0].replace(/^[>"] /mg, '');
            }
            list_text(index) {
                return this.flow_tokens()[index].chunks[0].replace(/^([-*+]|(?:\d+[\.\)])+) ?/mg, '').replace(/^  ?/mg, '');
            }
            cell_content(indexBlock) {
                return this.flow_tokens()[indexBlock].chunks[0]
                    .split(/\r?\n/g)
                    .filter(row => row && !/\|--/.test(row))
                    .map((row, rowId) => {
                    return row.split(/\|/g)
                        .filter(cell => cell)
                        .map((cell, cellId) => cell.trim());
                });
            }
            table_rows(blockId) {
                return this.cell_content(blockId)
                    .slice(1)
                    .map((row, rowId) => this.Table_row({ block: blockId, row: rowId + 1 }));
            }
            table_head_cells(blockId) {
                return this.cell_content(blockId)[0]
                    .map((cell, cellId) => this.Table_cell({ block: blockId, row: 0, cell: cellId }));
            }
            table_cells(id) {
                return this.cell_content(id.block)[id.row]
                    .map((cell, cellId) => this.Table_cell({ block: id.block, row: id.row, cell: cellId }));
            }
            table_cell_text(id) {
                return this.cell_content(id.block)[id.row][id.cell];
            }
            grid_content(indexBlock) {
                return [...this.flow_tokens()[indexBlock].chunks[0].match(/(?:^! .*?$\r?\n?)+(?:^ +! .*?$\r?\n?)*/gm)]
                    .map((row, rowId) => {
                    const cells = [];
                    for (const line of row.trim().split(/\r?\n/)) {
                        const [_, indent, content] = /^( *)! (.*)/.exec(line) ?? ['', '', ''];
                        const col = Math.ceil(indent.length / 2);
                        cells[col] = (cells[col] ? cells[col] + '\n' : '') + content;
                    }
                    return cells;
                });
            }
            grid_rows(blockId) {
                return this.grid_content(blockId)
                    .map((row, rowId) => this.Grid_row({ block: blockId, row: rowId }));
            }
            grid_cells(id) {
                return this.grid_content(id.block)[id.row]
                    .map((cell, cellId) => this.Grid_cell({ block: id.block, row: id.row, cell: cellId }));
            }
            grid_cell_text(id) {
                return this.grid_content(id.block)[id.row][id.cell];
            }
            uri_base() {
                return $mol_dom_context.document.location.href;
            }
            uri_base_abs() {
                return new URL(this.uri_base(), $mol_dom_context.document.location.href);
            }
            uri_resolve(uri) {
                if (/^(\w+script+:)+/.test(uri))
                    return null;
                if (/^#\!/.test(uri)) {
                    const params = {};
                    for (const chunk of uri.slice(2).split(this.$.$mol_state_arg.separator)) {
                        if (!chunk)
                            continue;
                        const vals = chunk.split('=').map(decodeURIComponent);
                        params[vals.shift()] = vals.join('=');
                    }
                    return this.$.$mol_state_arg.link(params);
                }
                try {
                    const url = new URL(uri, this.uri_base_abs());
                    return url.toString();
                }
                catch (error) {
                    $mol_fail_log(error);
                    return null;
                }
            }
            code_syntax() {
                return this.$.$mol_syntax2_md_code;
            }
            block_text(index) {
                const token = this.flow_tokens()[index];
                switch (token.name) {
                    case 'header': return token.chunks[2];
                    default: return token.chunks[0];
                }
            }
            block_content(index) {
                return this.line_content([index]);
            }
            line_tokens(path) {
                const tokens = [];
                this.$.$mol_syntax2_md_line.tokenize(this.line_text(path), (name, found, chunks) => tokens.push({ name, found, chunks }));
                return tokens;
            }
            line_token(path) {
                const tokens = this.line_tokens(path.slice(0, path.length - 1));
                return tokens[path[path.length - 1]];
            }
            line_type(path) {
                return this.line_token(path).name;
            }
            line_text(path) {
                if (path.length === 1)
                    return this.block_text(path[0]);
                const { name, found, chunks } = this.line_token(path);
                switch (name) {
                    case 'link': return chunks[0] || chunks[1].replace(/^.*?\/\/|\/.*$/g, '');
                    case 'text-link': return chunks[0] || chunks[1].replace(/^.*?\/\/|\/.*$/g, '');
                    default: return (chunks[0] || chunks[1] || chunks[2]) ?? found;
                }
            }
            line_content(path) {
                return this.line_tokens(path).map(({ name, chunks }, index) => {
                    const path2 = [...path, index];
                    switch (name) {
                        case 'embed': return this.Embed(path2);
                        case 'link': return this.Link(path2);
                        case 'text-link-http': return this.Link_http(path2);
                        case 'text-link': return this.Link(path2);
                        case 'image-link': return this.Embed(path2);
                        case 'code': return this.Code_line(path2);
                        case '': return this.String(path2);
                        default: return this.Span(path2);
                    }
                });
            }
            link_uri(path) {
                const token = this.line_token(path);
                const uri = this.uri_resolve(token.chunks[1] ?? token.found);
                if (!uri)
                    throw new Error('Bad link');
                return uri;
            }
            link_host(path) {
                return this.link_uri(path).replace(/^.*?\/\/|\/.*$/g, '');
            }
            auto_scroll() {
                for (const [index, token] of this.flow_tokens().entries()) {
                    if (token.name !== 'header')
                        continue;
                    const header = this.Header(index);
                    if (!header.Link().current())
                        continue;
                    new $mol_after_tick(() => this.ensure_visible(header));
                }
            }
            spoiler_rows(index) {
                return this.flow_tokens()[index].chunks[0].replace(/^[\?] /mg, '').split('\n');
            }
            spoiler_label(index) {
                return this.spoiler_rows(index)[0];
            }
            spoiler_content(index) {
                return this.spoiler_rows(index).slice(1).join('\n');
            }
        }
        __decorate([
            $mol_mem
        ], $mol_text.prototype, "flow_tokens", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "block_type", null);
        __decorate([
            $mol_mem
        ], $mol_text.prototype, "rows", null);
        __decorate([
            $mol_mem
        ], $mol_text.prototype, "param", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "header_level", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "header_arg", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "pre_text", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "pre_themes", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "quote_text", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "list_text", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "cell_content", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "table_rows", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "table_head_cells", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "table_cells", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "table_cell_text", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "grid_content", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "grid_rows", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "grid_cells", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "grid_cell_text", null);
        __decorate([
            $mol_mem
        ], $mol_text.prototype, "uri_base_abs", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "uri_resolve", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "block_text", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "line_tokens", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "line_token", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "line_type", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "line_text", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "line_content", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "link_uri", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "link_host", null);
        __decorate([
            $mol_mem
        ], $mol_text.prototype, "auto_scroll", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "spoiler_rows", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "spoiler_label", null);
        __decorate([
            $mol_mem_key
        ], $mol_text.prototype, "spoiler_content", null);
        $$.$mol_text = $mol_text;
        class $mol_text_header extends $.$mol_text_header {
            dom_name() {
                return 'h' + this.level();
            }
        }
        $$.$mol_text_header = $mol_text_header;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/text/text/text.view.css", "[mol_text] {\n\tline-height: 1.5em;\n\tbox-sizing: border-box;\n\tborder-radius: var(--mol_gap_round);\n\twhite-space: pre-line;\n\tdisplay: flex;\n\tflex-direction: column;\n\tflex: 0 0 auto;\n\ttab-size: 4;\n}\n\n[mol_text_paragraph] {\n\tpadding: var(--mol_gap_text);\n\toverflow: auto;\n\toverflow-x: overlay;\n\tmax-width: 100%;\n\tdisplay: block;\n\tmax-width: 60rem;\n\tbreak-inside: avoid;\n}\n\n[mol_text_spoiler_label_paragraph] {\n\tpadding: 0;\n}\n\n[mol_text_span] {\n\tdisplay: inline;\n}\n\n[mol_text_string] {\n\tdisplay: inline;\n\tflex: 0 1 auto;\n\twhite-space: normal;\n}\n\n[mol_text_quote] {\n\tmargin: var(--mol_gap_block);\n\tpadding: var(--mol_gap_block);\n\tbackground: var(--mol_theme_card);\n\tbox-shadow: 0 0 0 1px var(--mol_theme_back);\n\tbreak-inside: avoid;\n}\n\n[mol_text_header] {\n\tdisplay: block;\n\ttext-shadow: 0 0;\n\tfont-weight: normal;\n\tbreak-after: avoid;\n\tletter-spacing: 2px;\n}\n\n* + [mol_text_header] {\n\tmargin-top: 0.75rem;\n}\n\nh1[mol_text_header] {\n\tfont-size: 1.5rem;\n}\n\nh2[mol_text_header] {\n\tfont-size: 1.5rem;\n\tfont-style: italic;\n}\n\nh3[mol_text_header] {\n\tfont-size: 1.25rem;\n}\n\nh4[mol_text_header] {\n\tfont-size: 1.25em;\n\tfont-style: italic;\n}\n\nh5[mol_text_header] {\n\tfont-size: 1rem;\n}\n\nh6[mol_text_header] {\n\tfont-size: 1rem;\n\tfont-style: italic;\n}\n\n[mol_text_header_link] {\n\tcolor: inherit;\n}\n\n[mol_text_table] {\n\tbreak-inside: avoid;\n}\n\n[mol_text_table_cell] {\n\twidth: auto;\n\tdisplay: table-cell;\n\tvertical-align: baseline;\n\tpadding: 0;\n\tborder-radius: 0;\n}\n\n[mol_text_grid] {\n\tbreak-inside: avoid;\n}\n\n[mol_text_grid_cell] {\n\twidth: auto;\n\tdisplay: table-cell;\n\tvertical-align: top;\n\tpadding: 0;\n\tborder-radius: 0;\n}\n\n[mol_text_cut] {\n\tborder: none;\n\twidth: 100%;\n\tbox-shadow: 0 0 0 1px var(--mol_theme_line);\n}\n\n[mol_text_link_http],\n[mol_text_link] {\n\tpadding: 0;\n\tdisplay: inline;\n\twhite-space: nowrap;\n}\n\n[mol_text_link_icon] + [mol_text_embed] {\n\tmargin-inline-start: -1.5rem;\n}\n\n[mol_text_embed_youtube] {\n\tdisplay: inline;\n}\n\n[mol_text_embed_youtube_image],\n[mol_text_embed_youtube_frame],\n[mol_text_embed_object] {\n\tobject-fit: contain;\n\tobject-position: center;\n\twidth: 100vw;\n\tmax-height: calc( 100vh - 6rem );\n}\n[mol_text_embed_object_fallback] {\n\tpadding: 0;\n}\n[mol_text_embed_image] {\n\tobject-fit: contain;\n\tobject-position: center;\n\tdisplay: inline;\n\t/* max-height: calc( 100vh - 6rem ); */\n\tvertical-align: top;\n}\n\n[mol_text_pre] {\n\twhite-space: pre;\n\toverflow-x: auto;\n\toverflow-x: overlay;\n\ttab-size: 2;\n\tbreak-inside: avoid;\n}\n\n[mol_text_code_line] {\n\tdisplay: inline-block;\n}\n\n[mol_text_type=\"strong\"] {\n\ttext-shadow: 0 0;\n\tfilter: contrast(1.5);\n}\n\n[mol_text_type=\"emphasis\"] {\n\tfont-style: italic;\n}\n\n[mol_text_type=\"insert\"] {\n\tcolor: var(--mol_theme_special);\n}\n\n[mol_text_type=\"delete\"] {\n\tcolor: var(--mol_theme_shade);\n}\n\n[mol_text_type=\"remark\"] {\n\tcolor: var(--mol_theme_shade);\n}\n\n[mol_text_type=\"quote\"] {\n\tfont-style: italic;\n}\n");
})($ || ($ = {}));

;
	($.$mol_text_list) = class $mol_text_list extends ($.$mol_text) {
		type(){
			return "";
		}
		auto_scroll(){
			return null;
		}
		attr(){
			return {...(super.attr()), "mol_text_list_type": (this.type())};
		}
		Paragraph(id){
			const obj = new this.$.$mol_text_list_item();
			(obj.index) = () => ((this.item_index(id)));
			(obj.sub) = () => ((this.block_content(id)));
			return obj;
		}
	};
	($mol_mem_key(($.$mol_text_list.prototype), "Paragraph"));
	($.$mol_text_list_item) = class $mol_text_list_item extends ($.$mol_paragraph) {
		index(){
			return 0;
		}
		attr(){
			return {...(super.attr()), "mol_text_list_item_index": (this.index())};
		}
	};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/text/list/list.view.css", "[mol_text_list] {\n\tpadding-inline-start: 1.75rem;\n}\n\n[mol_text_list_item] {\n\tcontain: none;\n\tdisplay: list-item;\n}\n\n[mol_text_list_item]::before {\n\tcontent: attr( mol_text_list_item_index ) \".\";\n\twidth: 1.25rem;\n\tdisplay: inline-block;\n\tposition: absolute;\n\tmargin-inline-start: -1.75rem;\n\ttext-align: end;\n}\n\n[mol_text_list_type=\"-\"] > [mol_text_list_item]::before,\n[mol_text_list_type=\"*\"] > [mol_text_list_item]::before {\n\tcontent: \"•\";\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$eve_text) = class $eve_text extends ($.$eve_surface) {
		content(next){
			if(next !== undefined) return next;
			return "";
		}
		Body(){
			const obj = new this.$.$mol_text();
			(obj.text) = () => ((this.content()));
			return obj;
		}
		variant(next){
			if(next !== undefined) return next;
			return "text";
		}
		colors(next){
			if(next !== undefined) return next;
			return "medium";
		}
		interactive(next){
			if(next !== undefined) return next;
			return null;
		}
		text_role(next){
			if(next !== undefined) return next;
			return "body";
		}
		text_variant(next){
			if(next !== undefined) return next;
			return null;
		}
		text_align(){
			return "start";
		}
		font_weight_override(next){
			if(next !== undefined) return next;
			return null;
		}
		variable_font(){
			return false;
		}
		modifiers(){
			return [];
		}
		sub(){
			return [(this.Body())];
		}
	};
	($mol_mem(($.$eve_text.prototype), "content"));
	($mol_mem(($.$eve_text.prototype), "Body"));
	($mol_mem(($.$eve_text.prototype), "variant"));
	($mol_mem(($.$eve_text.prototype), "colors"));
	($mol_mem(($.$eve_text.prototype), "interactive"));
	($mol_mem(($.$eve_text.prototype), "text_role"));
	($mol_mem(($.$eve_text.prototype), "text_variant"));
	($mol_mem(($.$eve_text.prototype), "font_weight_override"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Семантический текст (роли типографики идентики).
         *
         * Компоненты просят РОЛЬ (`text_role`), а не стиль конкретного бренда:
         * активная идентика резолвит роль в свой текстовый стиль строго
         * (нет роли у бренда — падение, без молчаливых фолбэков).
         * `text_variant` — escape hatch для демо витрины: прямое имя стиля,
         * но строго существующего в рамках активной идентики.
         *
         * Colors / interactive: `$eve_surface` (`text`).
         * `variable_font`: same trade-off as MO `Typography` + `TypographyProvider` — `font-variation-settings: "wght"` vs `font-weight` (Safari).
         */
        class $eve_text extends $.$eve_text {
            static TEXT_ALIGNS = ['start', 'center', 'end', 'justify'];
            static FONT_WEIGHT_OVERRIDES = ['regular', 'medium', 'semibold', 'bold'];
            /** Non-exclusive; combine e.g. `underline` + `strikethrough`. */
            static MODIFIERS = ['uppercase', 'strikethrough', 'underline'];
            /** Роль типографики: что у текста СЕМАНТИЧЕСКИ, независимо от бренда. */
            text_role(next) {
                if (next && !$eve_identity_text_roles.includes(next)) {
                    $mol_fail(new $eve_identity_failure(`Неизвестная текстовая роль «${next}».`));
                }
                return next ?? 'body';
            }
            /**
             * Имя текстового стиля активной идентики: явное (escape hatch,
             * проверяется строго) либо резолв роли.
             */
            text_variant(next) {
                if (next) {
                    // Строго: стиль должен существовать в рамках того же бренда
                    $eve_identity_text_style_by_name(next);
                    return next;
                }
                return $eve_identity_text_style(this.text_role()).name;
            }
            text_align(next) {
                return next ?? 'start';
            }
            font_weight_override(next) {
                return next ?? null;
            }
            /**
             * Variable font axis `wght` via `font-variation-settings` instead of `font-weight` (MO Typography / Safari).
             */
            variable_font(next) {
                return next ?? false;
            }
            /** Only `MODIFIERS` tokens; order preserved for stable `eve_text_modifiers` attr. `modifiers()` comes from the view tree — do not `@$mol_mem` it or it overrides `$eve_link` etc. */
            modifiers_normalized() {
                const allow = new Set($eve_text.MODIFIERS);
                const out = [];
                const seen = new Set();
                for (const m of this.modifiers()) {
                    if (!allow.has(m) || seen.has(m))
                        continue;
                    seen.add(m);
                    out.push(m);
                }
                return out;
            }
            /** Контент текста: канал-курсор (пишется тестами/биндингами). */
            content(next) {
                return next ?? '';
            }
            attr() {
                const base = super.attr();
                const fw = this.font_weight_override();
                const mods = this.modifiers_normalized();
                return {
                    ...base,
                    eve_text_role: this.text_role(),
                    eve_text_variant: this.text_variant(),
                    eve_text_align: this.text_align(),
                    ...(fw ? { eve_text_font_weight: fw } : {}),
                    ...(this.variable_font() ? { eve_text_variable: true } : {}),
                    ...(mods.length ? { eve_text_modifiers: mods.join(' ') } : {}),
                };
            }
        }
        __decorate([
            $mol_mem
        ], $eve_text.prototype, "text_role", null);
        __decorate([
            $mol_mem
        ], $eve_text.prototype, "text_variant", null);
        __decorate([
            $mol_mem
        ], $eve_text.prototype, "text_align", null);
        __decorate([
            $mol_mem
        ], $eve_text.prototype, "font_weight_override", null);
        __decorate([
            $mol_mem
        ], $eve_text.prototype, "variable_font", null);
        __decorate([
            $mol_mem
        ], $eve_text.prototype, "content", null);
        $$.$eve_text = $eve_text;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        /**
         * Unstyled-ядро текста: структура и потребление фиксированных переменных
         * --eve_text_{size,line,wght,font}. Значения переменных прикладывает
         * styled-слой идентики (правила `[eve_text_variant="..."]` из паков).
         */
        const w_defaults = {
            fontSize: 'var(--eve_text_size, 0.875rem)',
            lineHeight: 'var(--eve_text_line, 1.5)',
            fontWeight: 'var(--eve_text_wght, 400)',
            fontFamily: 'var(--eve_text_font, inherit)',
        };
        $mol_style_define($eve_text, {
            margin: 0,
            Body: {
                margin: 0,
                display: 'block',
                ...w_defaults,
            },
            '@': {
                eve_text_align: {
                    start: { textAlign: 'start' },
                    center: { textAlign: 'center' },
                    end: { textAlign: 'end' },
                    justify: { textAlign: 'justify' },
                },
                eve_text_font_weight: {
                    regular: { Body: { fontWeight: '400', '--eve_text_wght': '400' } },
                    medium: { Body: { fontWeight: '500', '--eve_text_wght': '500' } },
                    semibold: { Body: { fontWeight: '600', '--eve_text_wght': '600' } },
                    bold: { Body: { fontWeight: '700', '--eve_text_wght': '700' } },
                },
                /* After variant / weight: do not mix `font-weight` with `font-variation-settings` (Safari). */
                eve_text_variable: {
                    true: {
                        Body: {
                            fontWeight: 'normal',
                            fontVariationSettings: '"wght" var(--eve_text_wght)',
                        },
                    },
                },
            },
        });
        /* MO `.mo-typography_variable`: Safari + variable fonts (not typed in $mol_style_define). */
        $mol_style_attach('eve/text/text.variable.css', `[eve_text_variable] [mol_text] {
	-webkit-font-smoothing: antialiased;
	text-rendering: geometricPrecision;
}
`);
        $mol_style_attach('eve/text/text.modifiers.css', `[eve_text_modifiers~="uppercase"] [mol_text] {
	text-transform: uppercase;
}
[eve_text_modifiers~="underline"]:not([eve_text_modifiers~="strikethrough"]) [mol_text] {
	text-decoration: underline;
	text-underline-offset: ${rem(0.125)};
}
[eve_text_modifiers~="strikethrough"]:not([eve_text_modifiers~="underline"]) [mol_text] {
	text-decoration: line-through;
}
[eve_text_modifiers~="underline"][eve_text_modifiers~="strikethrough"] [mol_text] {
	text-decoration: underline line-through;
	text-underline-offset: ${rem(0.125)};
}
`);
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_link) = class $eve_link extends ($.$eve_text) {
		variant(next){
			if(next !== undefined) return next;
			return "text";
		}
		colors(next){
			if(next !== undefined) return next;
			return "primary";
		}
		interactive(){
			return true;
		}
		text_role(){
			return "link_text";
		}
		modifiers(){
			return ["underline"];
		}
	};
	($mol_mem(($.$eve_link.prototype), "variant"));
	($mol_mem(($.$eve_link.prototype), "colors"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /** Standalone link text: `$eve_text` + `interactive` + `underline` modifier. */
        class $eve_link extends $.$eve_link {
        }
        $$.$eve_link = $eve_link;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_button) = class $eve_button extends ($.$eve_flex) {
		label_text_role(){
			return "button_label";
		}
		label(){
			return "";
		}
		Label(){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = (next) => (null);
			(obj.text_role) = () => ((this.label_text_role()));
			(obj.content) = () => ((this.label()));
			return obj;
		}
		event_activate(next){
			if(next !== undefined) return next;
			return null;
		}
		activate(next){
			return (this.event_activate(next));
		}
		clicks(next){
			if(next !== undefined) return next;
			return null;
		}
		event_key_press(next){
			if(next !== undefined) return next;
			return null;
		}
		key_press(next){
			return (this.event_key_press(next));
		}
		disabled(){
			return false;
		}
		tab_index(){
			return 0;
		}
		hint(){
			return "";
		}
		hint_safe(){
			return (this.hint());
		}
		error(){
			return "";
		}
		interactive(){
			return true;
		}
		colors(next){
			if(next !== undefined) return next;
			return "primary";
		}
		variant(next){
			if(next !== undefined) return next;
			return "solid";
		}
		size(next){
			if(next !== undefined) return next;
			return "m";
		}
		justify_content(){
			return "center";
		}
		align_items(){
			return "center";
		}
		sub(){
			return [(this.Label())];
		}
		enabled(){
			return true;
		}
		click(next){
			if(next !== undefined) return next;
			return null;
		}
		event_click(next){
			if(next !== undefined) return next;
			return null;
		}
		status(next){
			if(next !== undefined) return next;
			return [];
		}
		event(){
			return {
				...(super.event()), 
				"click": (next) => (this.activate(next)), 
				"dblclick": (next) => (this.clicks(next)), 
				"keydown": (next) => (this.key_press(next))
			};
		}
		attr(){
			return {
				...(super.attr()), 
				"disabled": (this.disabled()), 
				"role": "button", 
				"tabindex": (this.tab_index()), 
				"title": (this.hint_safe())
			};
		}
		Speck(){
			const obj = new this.$.$mol_speck();
			(obj.value) = () => ((this.error()));
			return obj;
		}
	};
	($mol_mem(($.$eve_button.prototype), "Label"));
	($mol_mem(($.$eve_button.prototype), "event_activate"));
	($mol_mem(($.$eve_button.prototype), "clicks"));
	($mol_mem(($.$eve_button.prototype), "event_key_press"));
	($mol_mem(($.$eve_button.prototype), "colors"));
	($mol_mem(($.$eve_button.prototype), "variant"));
	($mol_mem(($.$eve_button.prototype), "size"));
	($mol_mem(($.$eve_button.prototype), "click"));
	($mol_mem(($.$eve_button.prototype), "event_click"));
	($mol_mem(($.$eve_button.prototype), "status"));
	($mol_mem(($.$eve_button.prototype), "Speck"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Simple button.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_button_demo
         */
        class $eve_button extends $.$eve_button {
            disabled() {
                return !this.enabled();
            }
            event_activate(next) {
                if (!next)
                    return;
                if (!this.enabled())
                    return;
                try {
                    this.event_click(next);
                    this.click(next);
                    this.status([null]);
                }
                catch (error) {
                    // Calling actions from catch section, if throwing promise breaks idempotency
                    Promise.resolve().then(() => this.status([error]));
                    $mol_fail_hidden(error);
                }
            }
            event_key_press(event) {
                switch (event.keyCode) {
                    case $mol_keyboard_code.enter:
                    case $mol_keyboard_code.space:
                        return this.activate(event);
                }
            }
            tab_index() {
                return this.enabled() ? super.tab_index() : -1;
            }
            error() {
                const error = this.status()?.[0];
                if (!error)
                    return '';
                if ($mol_promise_like(error)) {
                    return $mol_fail_hidden(error);
                }
                return this.$.$mol_error_message(error);
            }
            hint_safe() {
                try {
                    return this.hint();
                }
                catch (error) {
                    $mol_fail_log(error);
                    return '';
                }
            }
            sub_visible() {
                return [
                    ...this.error() ? [this.Speck()] : [],
                    ...this.sub(),
                ];
            }
        }
        $$.$eve_button = $eve_button;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        // Use token helpers from surface namespace
        const get_token_size = $.$$.get_token_size;
        const var_token = $.$$.var_token;
        $mol_style_define($.$eve_button, {
            // Button-specific styles
            whiteSpace: 'nowrap',
            userSelect: 'none',
            ':disabled': {
                pointerEvents: 'none',
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_identity_select) = class $eve_identity_select extends ($.$mol_select) {
		switch_go(next){
			if(next !== undefined) return next;
			return null;
		}
		hint(){
			return (this.$.$mol_locale.text("$eve_identity_select_hint"));
		}
		switch_name(next){
			if(next !== undefined) return next;
			return "";
		}
		switch_text(){
			return (this.$.$mol_locale.text("$eve_identity_select_switch_text"));
		}
		switch_hint(){
			return (this.$.$mol_locale.text("$eve_identity_select_switch_hint"));
		}
		switch_title(){
			return "";
		}
		switch_label(){
			return "";
		}
		switch_href(){
			return "";
		}
		Switch(){
			const obj = new this.$.$eve_button();
			(obj.variant) = () => ("ghost");
			(obj.label) = () => ((this.switch_label()));
			(obj.hint) = () => ((this.switch_hint()));
			(obj.click) = (next) => ((this.switch_go(next)));
			return obj;
		}
	};
	($mol_mem(($.$eve_identity_select.prototype), "switch_go"));
	($mol_mem(($.$eve_identity_select.prototype), "switch_name"));
	($mol_mem(($.$eve_identity_select.prototype), "Switch"));


;
"use strict";
var $;
(function ($) {
    /**
     * Идентика Vercel Geist: контрастная шкала дисплей/хединг + мелкие
     * label-стили, гарнитура Geist. Имена стилей локальны бренду (ge_*),
     * роли маппятся в собственные ступени Geist.
     */
    $.$eve_identity_geist = $eve_identity_define({
        name: 'geist',
        title: 'Vercel Geist',
        themes: ['geist_dark', 'geist_light'],
        theme_default: 'geist_light',
        text_styles: {
            ge_display: { size: 2.5, line: 1.1, weight: 600, font: 'Geist, Inter, system-ui, sans-serif' },
            ge_heading1: { size: 2, line: 1.15, weight: 600, font: 'Geist, Inter, system-ui, sans-serif' },
            ge_heading2: { size: 1.5, line: 1.2, weight: 600, font: 'Geist, Inter, system-ui, sans-serif' },
            ge_heading3: { size: 1.25, line: 1.3, weight: 600, font: 'Geist, Inter, system-ui, sans-serif' },
            ge_body1: { size: 1, line: 1.5, weight: 400, font: 'Geist, Inter, system-ui, sans-serif' },
            ge_body2: { size: 0.875, line: 1.45, weight: 400, font: 'Geist, Inter, system-ui, sans-serif' },
            ge_label1: { size: 1, line: 1.5, weight: 500, font: 'Geist, Inter, system-ui, sans-serif' },
            ge_label2: { size: 0.875, line: 1.3, weight: 500, font: 'Geist, Inter, system-ui, sans-serif' },
            ge_caption: { size: 0.75, line: 1.35, weight: 400, font: 'Geist, Inter, system-ui, sans-serif' },
        },
        text_roles: {
            heading: 'ge_heading1',
            subheading: 'ge_heading3',
            body: 'ge_body2',
            caption: 'ge_caption',
            button_label: 'ge_label2',
            link_text: 'ge_body2',
            field_label: 'ge_label2',
            field_hint: 'ge_caption',
            field_error: 'ge_caption',
            input_text: 'ge_body2',
            chip_label: 'ge_label2',
            badge_text: 'ge_caption',
            tab_label: 'ge_label2',
            menu_item: 'ge_body2',
            option_text: 'ge_body2',
        },
        surfaces: {
            page: { color: 'low', variant: 'solid' },
            card: { color: 'lowest', variant: 'solid' },
            plate: { color: 'primary', variant: 'solid' },
        },
    });
    $mol_style_attach('eve/identity/geist/text.css', $eve_identity_text_styles_css($.$eve_identity_geist.text_styles));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Идентика Wildberries: осознанно МЕНЬШЕ стилей, чем в других паках.
     * Роли схлопываются many-to-one (subheading → тот же wb_title, что и
     * heading; hint/error/caption/badge → общий wb_caption) — это законный
     * режим контракта: иерархия бренда «сплющивается», но ничего не падает.
     * У сегментированных контролей WB свой агрегат — переопределяем
     * компонент целиком, через свой ключ реестра поверхностей.
     */
    $.$eve_identity_wildberries = $eve_identity_define({
        name: 'wildberries',
        title: 'Wildberries',
        themes: ['wb_dark', 'wb_light'],
        theme_default: 'wb_light',
        text_styles: {
            wb_title: { size: 1.25, line: 1.2, weight: 700, font: 'WB Sans, Helvetica Neue, Arial, sans-serif' },
            wb_label: { size: 1, line: 1.4, weight: 600, font: 'WB Sans, Helvetica Neue, Arial, sans-serif' },
            wb_text: { size: 1, line: 1.5, weight: 400, font: 'WB Sans, Helvetica Neue, Arial, sans-serif' },
            wb_text_small: { size: 0.875, line: 1.45, weight: 400, font: 'WB Sans, Helvetica Neue, Arial, sans-serif' },
            wb_caption: { size: 0.75, line: 1.3, weight: 400, font: 'WB Sans, Helvetica Neue, Arial, sans-serif' },
        },
        text_roles: {
            heading: 'wb_title',
            subheading: 'wb_title',
            body: 'wb_text',
            caption: 'wb_caption',
            button_label: 'wb_label',
            link_text: 'wb_text',
            field_label: 'wb_label',
            field_hint: 'wb_caption',
            field_error: 'wb_caption',
            input_text: 'wb_text_small',
            chip_label: 'wb_text_small',
            badge_text: 'wb_caption',
            tab_label: 'wb_label',
            menu_item: 'wb_text',
            option_text: 'wb_text_small',
        },
        surfaces: {
            page: { color: 'low', variant: 'solid' },
            card: { color: 'lowest', variant: 'solid' },
            wb_substrate: { color: 'low', variant: 'solid' },
            wb_plate: { color: 'primary', variant: 'soft' },
        },
        components: {
            segmented: {
                substrate: { surface: 'wb_substrate', text: null },
                option: { surface: { color: 'primary', variant: 'text' }, text: 'option_text' },
                plate: { surface: 'wb_plate', text: null },
            },
        },
    });
    $mol_style_attach('eve/identity/wildberries/text.css', $eve_identity_text_styles_css($.$eve_identity_wildberries.text_styles));
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Переключатель идентики бренда для витрины.
         *
         * Строго (правило «сторибук живёт в одной идентике»): выбор идентики
         * закрепляет её за сессией; дернувший резолвер лочит её, и «живого»
         * смешения брендов нет. Контракт `$eve_identity_ensure` остаётся
         * fail-fast, а **клик по опции в закреплённой сессии не валит рендер**:
         * вместо подсказки-ошибки опция даёт явное действие
         * «Переключить на <бренд> →» (`Switch` в списке). Действие ведёт
         * навигацией на адрес новой сессии `#!identity=<бренд>` — строго через
         * `$mol_state_arg.link({ identity })` (URL аргументов пишется отложенно,
         * поэтому не `value()` + reload).
         */
        class $eve_identity_select extends $.$eve_identity_select {
            packs() {
                // Явные ссылки держат паки в бандле и в порядке зависимостей
                return [$eve_identity_mol, $eve_identity_geist, $eve_identity_wildberries];
            }
            options() {
                return this.packs().map(pack => pack.name);
            }
            option_label(id) {
                const pack = this.packs().find(pack => pack.name === id);
                return pack ? pack.title : id;
            }
            value(next) {
                if (next) {
                    const pack = this.packs().find(pack => pack.name === next);
                    if (!pack) {
                        throw new $eve_identity_failure(`Неизвестная идентика «${next}».`);
                    }
                    $eve_identity_ensure(pack);
                    this.switch_name('');
                    return next;
                }
                return $eve_identity_session_name() ?? $eve_identity_mol.name;
            }
            /** Клик по опции: в закреплённой сессии — явное действие, не падение рендера. */
            event_select(id, event) {
                try {
                    super.event_select(id, event);
                }
                catch (error) {
                    if (!(error instanceof $eve_identity_failure))
                        $mol_fail_hidden(error);
                    // Строгость сохраняется: идентика сессии не меняется. Список
                    // остаётся открытым — в нём видно действие переключения.
                    this.switch_name(id);
                    this.showed(true);
                }
                return event ?? null;
            }
            /** Заголовок бренда-цели действия (пусто — действия нет). */
            switch_title() {
                const name = this.switch_name();
                const pack = this.packs().find(pack => pack.name === name);
                return pack ? pack.title : '';
            }
            /**
             * Текст действия: локализуемый шаблон с именем бренда. Манифест-safe:
             * мол-локаль при непереведённом ключе возвращает сам ключ — тогда
             * показываем имя бренда, а не сырой ключ.
             */
            switch_label() {
                const title = this.switch_title();
                if (!title)
                    return '';
                const template = this.switch_text();
                return template.includes('{brand}')
                    ? template.replace('{brand}', title)
                    : title;
            }
            /** Адрес новой сессии с целевой идентикой (хеш-канон mol). */
            switch_href() {
                const name = this.switch_name();
                if (!name)
                    return '';
                return this.$.$mol_state_arg.link({ identity: name });
            }
            /** Действие «Переключить на <бренд> →»: навигация на адрес новой сессии. */
            switch_go(next) {
                if (!next)
                    return null;
                if (next.defaultPrevented)
                    return next;
                const href = this.switch_href();
                if (!href)
                    return next;
                this.switch_navigate(href);
                return next;
            }
            /**
             * Исполнение навигации: переход на ссылку аргументов + перезагрузка
             * документа = новая сессия (identity/readme.md). Намеренно не
             * `$mol_state_arg.value()`: запись URL там отложенная и перезагрузка
             * её потеряла бы.
             */
            switch_navigate(href) {
                const location = this.$.$mol_dom_context.location;
                location.href = href;
                location.reload();
            }
            /** Действие показывается хвостом списка после запроса переключения. */
            menu_content() {
                return [
                    ...super.menu_content(),
                    ...(this.switch_name() ? [this.Switch()] : []),
                ];
            }
        }
        __decorate([
            $mol_mem
        ], $eve_identity_select.prototype, "packs", null);
        __decorate([
            $mol_mem
        ], $eve_identity_select.prototype, "options", null);
        $$.$eve_identity_select = $eve_identity_select;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_theme_select) = class $eve_theme_select extends ($.$mol_select) {
		hint(){
			return (this.$.$mol_locale.text("$eve_theme_select_hint"));
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Выпадающий список пресетов тем интерфейса — строго в рамках активной
         * идентики: темы другой идентики в список не попадают, а выбор чужой
         * темы (программно, через канал значения) — падение: смешение брендов
         * в одной сессии запрещено.
         */
        class $eve_theme_select extends $.$eve_theme_select {
            options() {
                return ['auto', ...$eve_identity_theme_names()];
            }
            option_label(id) {
                if (!id || id === 'auto')
                    return 'Auto';
                $eve_identity_theme_assert(id);
                const theme = $eve_palette_theme_presets.find(theme => theme.name === id);
                return theme ? theme.title : id;
            }
            value(next) {
                if (next && next !== 'auto')
                    $eve_identity_theme_assert(next);
                return super.value(next);
            }
        }
        __decorate([
            $mol_mem
        ], $eve_theme_select.prototype, "options", null);
        $$.$eve_theme_select = $eve_theme_select;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_icon_script) = class $mol_icon_script extends ($.$mol_icon) {
		path(){
			return "M17.8,20C17.4,21.2 16.3,22 15,22H5C3.3,22 2,20.7 2,19V18H5L14.2,18C14.6,19.2 15.7,20 17,20H17.8M19,2H8C6.3,2 5,3.3 5,5V16H16V17C16,17.6 16.4,18 17,18H18V5C18,4.4 18.4,4 19,4C19.6,4 20,4.4 20,5V6H22V5C22,3.3 20.7,2 19,2Z";
		}
	};


;
"use strict";


;
	($.$mol_icon_script_text) = class $mol_icon_script_text extends ($.$mol_icon) {
		path(){
			return "M17.8,20C17.4,21.2 16.3,22 15,22H5C3.3,22 2,20.7 2,19V18H5L14.2,18C14.6,19.2 15.7,20 17,20H17.8M19,2C20.7,2 22,3.3 22,5V6H20V5C20,4.4 19.6,4 19,4C18.4,4 18,4.4 18,5V18H17C16.4,18 16,17.6 16,17V16H5V5C5,3.3 6.3,2 8,2H19M8,6V8H15V6H8M8,10V12H14V10H8Z";
		}
	};


;
"use strict";


;
	($.$mol_link_source) = class $mol_link_source extends ($.$mol_link) {
		Icon(){
			const obj = new this.$.$mol_icon_script_text();
			return obj;
		}
		hint(){
			return (this.$.$mol_locale.text("$mol_link_source_hint"));
		}
		sub(){
			return [(this.Icon())];
		}
	};
	($mol_mem(($.$mol_link_source.prototype), "Icon"));


;
"use strict";


;
	($.$mol_check_icon) = class $mol_check_icon extends ($.$mol_check) {};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/check/icon/icon.view.css", "[mol_check_icon]:where([mol_check_checked]) {\n\tcolor: var(--mol_theme_current);\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_icon_brightness_4) = class $mol_icon_brightness_4 extends ($.$mol_icon) {
		path(){
			return "M12,18C11.11,18 10.26,17.8 9.5,17.45C11.56,16.5 13,14.42 13,12C13,9.58 11.56,7.5 9.5,6.55C10.26,6.2 11.11,6 12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M20,8.69V4H15.31L12,0.69L8.69,4H4V8.69L0.69,12L4,15.31V20H8.69L12,23.31L15.31,20H20V15.31L23.31,12L20,8.69Z";
		}
	};


;
"use strict";


;
	($.$mol_lights_toggle) = class $mol_lights_toggle extends ($.$mol_check_icon) {
		Lights_icon(){
			const obj = new this.$.$mol_icon_brightness_4();
			return obj;
		}
		lights(next){
			if(next !== undefined) return next;
			return false;
		}
		Icon(){
			return (this.Lights_icon());
		}
		hint(){
			return (this.$.$mol_locale.text("$mol_lights_toggle_hint"));
		}
		checked(next){
			return (this.lights(next));
		}
	};
	($mol_mem(($.$mol_lights_toggle.prototype), "Lights_icon"));
	($mol_mem(($.$mol_lights_toggle.prototype), "lights"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Toggle for Switcher between light/dark themes (usually for `mol_theme_auto` plugin).
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_lights_demo
         */
        class $mol_lights_toggle extends $.$mol_lights_toggle {
            lights(next) {
                return this.$.$mol_lights(next);
            }
        }
        $$.$mol_lights_toggle = $mol_lights_toggle;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_libraries) = class $eve_app_page_libraries extends ($.$eve_page) {
		how_to_title(){
			return "";
		}
		How_title(){
			const obj = new this.$.$eve_text();
			(obj.text_role) = () => ("subheading");
			(obj.content) = () => ((this.how_to_title()));
			return obj;
		}
		how_to_body(){
			return "";
		}
		How_body(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ((this.how_to_body()));
			return obj;
		}
		Main(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.gap) = () => ("1.25rem");
			(obj.sub) = () => ([(this.How_title()), (this.How_body())]);
			return obj;
		}
		title(){
			return "Libraries";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Main())];
		}
	};
	($mol_mem(($.$eve_app_page_libraries.prototype), "How_title"));
	($mol_mem(($.$eve_app_page_libraries.prototype), "How_body"));
	($mol_mem(($.$eve_app_page_libraries.prototype), "Main"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_libraries extends $.$eve_app_page_libraries {
            how_to_title() {
                return 'How to start';
            }
            how_to_body() {
                return [
                    '1) MAM (Mam owns Abstract Modules) is the dev environment for $mol: one repo, folders are modules, dependencies are wired by fully qualified names ($mol_…, $eve_…), not by npm imports.',
                    '',
                    '2) Clone MAM and install:',
                    '   git clone https://github.com/hyoo-ru/mam.git ./mam && cd mam',
                    '   npm install',
                    '   Node.js 24+ (see mam/package.json).',
                    '',
                    '3) Add Eve next to the mol namespace (sibling folder eve/):',
                    '   git clone https://github.com/b-on-g/eve.git eve',
                    '   Open the mam root in your editor (not only eve/).',
                    '',
                    '4) Run the dev server:',
                    '   npm start',
                    '   Open http://127.0.0.1:9080/eve/app/-/test.html',
                    '',
                    '5) Build a module once (outputs go to module/-/):',
                    '   npm start eve/app',
                    '',
                    '6) New UI: create a folder under your namespace (e.g. eve/my_widget/), add *.view.tree / *.view.ts / *.view.css.ts; names in code must match the path ($eve_my_widget…).',
                    '',
                    'Links: github.com/hyoo-ru/mam_mol — framework; github.com/hyoo-ru/mam — template; github.com/b-on-g/eve — this design system.',
                ].join('\n');
            }
        }
        $$.$eve_app_page_libraries = $eve_app_page_libraries;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_icon_github) = class $mol_icon_github extends ($.$mol_icon) {
		path(){
			return "M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z";
		}
	};


;
"use strict";


;
	($.$eve_app_source) = class $eve_app_source extends ($.$mol_link_source) {
		Icon(){
			const obj = new this.$.$mol_icon_github();
			return obj;
		}
		GitHub(){
			const obj = new this.$.$mol_paragraph();
			(obj.title) = () => ("GitHub");
			return obj;
		}
		uri_base(){
			return "https://github.com/best-online-games/eve/tree/main/";
		}
		uri_end(){
			return "";
		}
		sub(){
			return [(this.Icon()), (this.GitHub())];
		}
	};
	($mol_mem(($.$eve_app_source.prototype), "Icon"));
	($mol_mem(($.$eve_app_source.prototype), "GitHub"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_source extends $.$eve_app_source {
            uri() {
                return this.uri_base() + this.uri_end();
            }
        }
        $$.$eve_app_source = $eve_app_source;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_sb_page) = class $eve_app_page_sb_page extends ($.$eve_page) {
		title_lower(){
			return "";
		}
		Source(){
			const obj = new this.$.$eve_app_source();
			(obj.uri_end) = () => ((this.title_lower()));
			return obj;
		}
		tools(){
			return [(this.Source())];
		}
	};
	($mol_mem(($.$eve_app_page_sb_page.prototype), "Source"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_sb_page extends $.$eve_app_page_sb_page {
            title_lower() {
                return this.title() ? this.title().replaceAll(' ', '/').toLowerCase() : '';
            }
        }
        $$.$eve_app_page_sb_page = $eve_app_page_sb_page;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem, px, vh } = $mol_style_unit;
        $mol_style_define($eve_app_page_sb_page, {
            flexGrow: '1',
            // [mol_book2] > *
            boxShadow: 'none !important',
            Head: {
                background: {
                    color: $eve_surface_get_token_surface_level_var('low'),
                },
                boxShadow: 'none',
            },
            Body: {
                boxShadow: 'none',
            },
            Body_content: {
                boxShadow: 'none',
                paddingTop: px(0),
            }
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_book2) = class $mol_book2 extends ($.$mol_scroll) {
		pages_deep(){
			return [];
		}
		pages(){
			return (this.pages_deep());
		}
		Placeholder(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		placeholders(){
			return [(this.Placeholder())];
		}
		menu_title(){
			return "";
		}
		sub(){
			return [...(this.pages()), ...(this.placeholders())];
		}
		minimal_width(){
			return 0;
		}
		Gap(id){
			const obj = new this.$.$mol_view();
			(obj.title) = () => ("");
			return obj;
		}
	};
	($mol_mem(($.$mol_book2.prototype), "Placeholder"));
	($mol_mem_key(($.$mol_book2.prototype), "Gap"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Root component for adaptivity to various screen sizes. Implements booklet UX.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_book2_demo
         */
        class $mol_book2 extends $.$mol_book2 {
            pages_deep() {
                let result = [];
                for (const subpage of this.pages()) {
                    if (subpage instanceof $mol_book2)
                        result = [...result, ...subpage.pages_deep()];
                    else
                        result.push(subpage);
                }
                return result;
            }
            title() {
                return this.pages_deep().map(page => {
                    try {
                        return page?.title();
                    }
                    catch (error) {
                        $mol_fail_log(error);
                    }
                }).reverse().filter(Boolean).join(' | ');
            }
            menu_title() {
                return this.pages_deep()[0]?.title() || this.title();
            }
            sub() {
                const placeholders = this.placeholders();
                const next = this.pages_deep().filter(Boolean);
                const prev = $mol_mem_cached(() => this.sub())?.filter(page => !placeholders.includes(page)) ?? [];
                for (let i = 1; i; ++i) {
                    const p = prev[prev.length - i];
                    const n = next[next.length - i];
                    if (!n)
                        break;
                    if (p === n)
                        continue;
                    new this.$.$mol_after_tick(() => {
                        const b = this.dom_node();
                        const p = n.dom_node();
                        b.scroll({
                            left: p.offsetLeft + p.offsetWidth - b.offsetWidth,
                            behavior: 'smooth',
                        });
                        // new this.$.$mol_after_timeout( 1000, ()=> n.bring() )
                    });
                    break;
                }
                return [...next, ...placeholders];
            }
            bring() {
                const pages = this.pages_deep();
                if (pages.length)
                    pages[pages.length - 1].bring();
                else
                    super.bring();
            }
        }
        __decorate([
            $mol_mem
        ], $mol_book2.prototype, "pages_deep", null);
        __decorate([
            $mol_mem
        ], $mol_book2.prototype, "sub", null);
        $$.$mol_book2 = $mol_book2;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/book2/book2.view.css", "[mol_book2] {\n\tdisplay: flex;\n\tflex-flow: row nowrap;\n\talign-items: stretch;\n\tflex: 1 1 auto;\n\talign-self: stretch;\n\tmargin: 0;\n\t/* box-shadow: 0 0 0 1px var(--mol_theme_line); */\n\t/* transform: translateZ(0); */\n\ttransition: none;\n\tscroll-snap-type: x mandatory;\n\t/* padding: 0 1px;\n\tscroll-padding: 0 1px;\n\tgap: 1px; */\n}\n\n[mol_book2] > * {\n/* \tflex: none; */\n\tscroll-snap-stop: always;\n\tscroll-snap-align: end;\n\tposition: relative;\n\tmin-height: 100%;\n\tmax-height: 100%;\n\tmax-width: 100%;\n\tflex-shrink: 0;\n\tbox-shadow: inset 0 0 0 1px var(--mol_theme_field);\n}\n\n[mol_book2] > *:not(:first-of-type):before,\n[mol_book2] > *:not(:last-of-type)::after {\n\tcontent: '';\n\tposition: absolute;\n\ttop: 1.5rem;\n\twidth: 3px;\n\theight: 1rem;\n\tbackground: linear-gradient(\n\t\tto bottom,\n\t\tvar(--mol_theme_special) 0%,\n\t\tvar(--mol_theme_special) 14%,\n\t\ttransparent 15%,\n\t\ttransparent 42%,\n\t\tvar(--mol_theme_special) 43%,\n\t\tvar(--mol_theme_special) 57%,\n\t\ttransparent 58%,\n\t\ttransparent 85%,\n\t\tvar(--mol_theme_special) 86%,\n\t\tvar(--mol_theme_special) 100%\n\t);\n\topacity: .5;\n\tz-index: var(--mol_layer_speck);\n}\n[mol_book2] > *:not(:first-of-type):before {\n\tleft: -3px;\n}\n[mol_book2] > *:not(:last-of-type)::after {\n\tright: -3px;\n}\n\n:where([mol_book2]) > * {\n\tbackground-color: var(--mol_theme_card);\n\t/* box-shadow: 0 0 0 1px var(--mol_theme_back); */\n}\n\n[mol_book2] > [mol_book2] {\n\tdisplay: contents;\n}\n\n[mol_book2] > *:first-child {\n\tscroll-snap-align: start;\n}\n\n[mol_book2] > [mol_view] {\n\ttransform: none; /* prevent content clipping */\n}\n\n[mol_book2_placeholder] {\n\tflex: 1 1 0;\n\tbackground: none;\n}\n\n[mol_book2_gap] {\n\tbackground: none;\n\tflex-grow: 1;\n\tscroll-snap-align: none;\n\tmargin-inline-end: -1px;\n\tbox-shadow: none;\n}\n\n[mol_book2_gap]::before,\n[mol_book2_gap]::after {\n\tdisplay: none;\n}\n");
})($ || ($ = {}));

;
	($.$mol_textarea) = class $mol_textarea extends ($.$mol_stack) {
		clickable(next){
			if(next !== undefined) return next;
			return false;
		}
		sidebar_showed(){
			return false;
		}
		press(next){
			if(next !== undefined) return next;
			return null;
		}
		hover(next){
			if(next !== undefined) return next;
			return null;
		}
		value(next){
			if(next !== undefined) return next;
			return "";
		}
		hint(){
			return " ";
		}
		enabled(){
			return true;
		}
		spellcheck(){
			return true;
		}
		length_max(){
			return +Infinity;
		}
		selection(next){
			if(next !== undefined) return next;
			return [];
		}
		bring(){
			return (this.Edit().bring());
		}
		submit(next){
			if(next !== undefined) return next;
			return null;
		}
		submit_with_ctrl(){
			return true;
		}
		Edit(){
			const obj = new this.$.$mol_textarea_edit();
			(obj.value) = (next) => ((this.value(next)));
			(obj.hint) = () => ((this.hint()));
			(obj.enabled) = () => ((this.enabled()));
			(obj.spellcheck) = () => ((this.spellcheck()));
			(obj.length_max) = () => ((this.length_max()));
			(obj.selection) = (next) => ((this.selection(next)));
			(obj.submit) = (next) => ((this.submit(next)));
			(obj.submit_with_ctrl) = () => ((this.submit_with_ctrl()));
			return obj;
		}
		row_numb(id){
			return 0;
		}
		highlight(){
			return "";
		}
		syntax(){
			const obj = new this.$.$mol_syntax2();
			return obj;
		}
		View(){
			const obj = new this.$.$mol_text_code();
			(obj.text) = () => ((this.value()));
			(obj.render_visible_only) = () => (false);
			(obj.row_numb) = (id) => ((this.row_numb(id)));
			(obj.sidebar_showed) = () => ((this.sidebar_showed()));
			(obj.highlight) = () => ((this.highlight()));
			(obj.syntax) = () => ((this.syntax()));
			return obj;
		}
		attr(){
			return {
				...(super.attr()), 
				"mol_textarea_clickable": (this.clickable()), 
				"mol_textarea_sidebar_showed": (this.sidebar_showed())
			};
		}
		event(){
			return {"keydown": (next) => (this.press(next)), "pointermove": (next) => (this.hover(next))};
		}
		sub(){
			return [(this.Edit()), (this.View())];
		}
		symbols_alt(){
			return {
				"comma": "<", 
				"period": ">", 
				"dash": "−", 
				"equals": "≈", 
				"graveAccent": "́", 
				"forwardSlash": "÷", 
				"E": "€", 
				"V": "✔", 
				"X": "×", 
				"C": "©", 
				"P": "§", 
				"H": "₽", 
				"key0": "°", 
				"key8": "•", 
				"key2": "@", 
				"key3": "#", 
				"key4": "$", 
				"key6": "^", 
				"key7": "&", 
				"bracketOpen": "[", 
				"bracketClose": "]", 
				"slashBack": "|"
			};
		}
		symbols_alt_ctrl(){
			return {"space": " "};
		}
		symbols_alt_shift(){
			return {
				"V": "✅", 
				"X": "❌", 
				"O": "⭕", 
				"key1": "❗", 
				"key4": "💲", 
				"key7": "❓", 
				"comma": "«", 
				"period": "»", 
				"semicolon": "“", 
				"quoteSingle": "”", 
				"dash": "—", 
				"equals": "≠", 
				"graveAccent": "̱", 
				"bracketOpen": "{", 
				"bracketClose": "}"
			};
		}
	};
	($mol_mem(($.$mol_textarea.prototype), "clickable"));
	($mol_mem(($.$mol_textarea.prototype), "press"));
	($mol_mem(($.$mol_textarea.prototype), "hover"));
	($mol_mem(($.$mol_textarea.prototype), "value"));
	($mol_mem(($.$mol_textarea.prototype), "selection"));
	($mol_mem(($.$mol_textarea.prototype), "submit"));
	($mol_mem(($.$mol_textarea.prototype), "Edit"));
	($mol_mem(($.$mol_textarea.prototype), "syntax"));
	($mol_mem(($.$mol_textarea.prototype), "View"));
	($.$mol_textarea_edit) = class $mol_textarea_edit extends ($.$mol_string) {
		dom_name(){
			return "textarea";
		}
		enter(){
			return "enter";
		}
		field(){
			return {...(super.field()), "scrollTop": 0};
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * An input field for entering multiline text.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_textarea_demo
         */
        class $mol_textarea extends $.$mol_textarea {
            indent_inc() {
                let text = this.value();
                let [from, to] = this.selection();
                const rows = text.split('\n');
                let start = 0;
                for (let i = 0; i < rows.length; ++i) {
                    let end = start + rows[i].length;
                    if (end >= from && start <= to) {
                        if (to === from || start !== to) {
                            rows[i] = '\t' + rows[i];
                            to += 1;
                            end += 1;
                        }
                    }
                    start = end + 1;
                }
                this.value(rows.join('\n'));
                this.selection([from + 1, to]);
            }
            indent_dec() {
                let text = this.value();
                let [from, to] = this.selection();
                const rows = text.split('\n');
                let start = 0;
                for (let i = 0; i < rows.length; ++i) {
                    const end = start + rows[i].length;
                    if (end >= from && start <= to && rows[i].startsWith('\t')) {
                        rows[i] = rows[i].slice(1);
                        to -= 1;
                        if (start < from)
                            from -= 1;
                    }
                    start = end + 1;
                }
                this.value(rows.join('\n'));
                this.selection([from, to]);
            }
            symbol_insert(event) {
                const symbol = event.shiftKey
                    ? this.symbols_alt_shift()[$mol_keyboard_code[event.keyCode]]
                    : event.ctrlKey
                        ? this.symbols_alt_ctrl()[$mol_keyboard_code[event.keyCode]]
                        : this.symbols_alt()[$mol_keyboard_code[event.keyCode]];
                if (!symbol)
                    return;
                event.preventDefault();
                document.execCommand('insertText', false, symbol);
            }
            clickable(next) {
                if (!this.enabled())
                    return true;
                return next ?? false;
            }
            hover(event) {
                this.clickable(event.ctrlKey);
            }
            press(event) {
                if (event.altKey) {
                    this.symbol_insert(event);
                }
                else {
                    switch (event.keyCode) {
                        case !event.shiftKey && $mol_keyboard_code.tab:
                            this.indent_inc();
                            break;
                        case event.shiftKey && $mol_keyboard_code.tab:
                            this.indent_dec();
                            break;
                        default: return;
                    }
                    event.preventDefault();
                }
            }
            row_numb(index) {
                return index;
            }
            syntax() {
                return this.$.$mol_syntax2_md_code;
            }
        }
        __decorate([
            $mol_mem
        ], $mol_textarea.prototype, "clickable", null);
        $$.$mol_textarea = $mol_textarea;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/textarea/textarea.view.css", "[mol_textarea] {\n\tflex: 1 0 auto;\n\tflex-direction: column;\n\tvertical-align: top;\n\tmin-height: max-content;\n\twhite-space: pre-wrap;\n\tword-break: break-word;\n\tborder-radius: var(--mol_gap_round);\n\tfont-family: monospace;\n\tposition: relative;\n\ttab-size: 4;\n}\n\n[mol_textarea_view] {\n    interactivity: inert;\n\twhite-space: inherit;\n\tfont-family: inherit;\n\ttab-size: inherit;\n\tunicode-bidi: normal;\n}\n\n[mol_textarea_view_copy] {\n    interactivity: initial;\n}\n\n[mol_textarea_clickable] > [mol_textarea_view] {\n    interactivity: initial;\n}\n\n[mol_textarea_clickable] > [mol_textarea_edit] {\n    interactivity: inert;\n}\n\n[mol_textarea_edit] {\n\tfont-family: inherit;\n\tpadding: var(--mol_gap_text);\n\tcolor: transparent !important;\n\tcaret-color: var(--mol_theme_text);\n\tresize: none;\n\ttext-align: inherit;\n\twhite-space: inherit;\n\tborder-radius: inherit;\n\toverflow-anchor: none;\n\tposition: absolute;\n\theight: 100%;\n\twidth: 100%;\n\ttab-size: inherit;\n}\n\n[mol_textarea_sidebar_showed] [mol_textarea_edit] {\n\tleft: 1.75rem;\n\twidth: calc( 100% - 1.75rem );\n}\n\n[mol_textarea_edit]:hover + [mol_textarea_view] {\n\tz-index: var(--mol_layer_hover);\n}\n\n[mol_textarea_edit]:focus + [mol_textarea_view] {\n\tz-index: var(--mol_layer_focus);\n}\n");
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Position in any resource. */
    class $mol_span extends $mol_object2 {
        uri;
        source;
        row;
        col;
        length;
        constructor(uri, source, row, col, length) {
            super();
            this.uri = uri;
            this.source = source;
            this.row = row;
            this.col = col;
            this.length = length;
            this[Symbol.toStringTag] = this.uri + ('#' + this.row + ':' + this.col + '/' + this.length);
        }
        /** Span for begin of unknown resource */
        static unknown = $mol_span.begin('?');
        /** Makes new span for begin of resource. */
        static begin(uri, source = '') {
            return new $mol_span(uri, source, 1, 1, 0);
        }
        /** Makes new span for end of resource. */
        static end(uri, source) {
            return new $mol_span(uri, source, 1, source.length + 1, 0);
        }
        /** Makes new span for entire resource. */
        static entire(uri, source) {
            return new $mol_span(uri, source, 1, 1, source.length);
        }
        toString() {
            return this[Symbol.toStringTag];
        }
        toJSON() {
            return {
                uri: this.uri,
                row: this.row,
                col: this.col,
                length: this.length
            };
        }
        /** Makes new error for this span. */
        error(message, Class = Error) {
            return new Class(`${message} (${this})`);
        }
        /** Makes new span for same uri. */
        span(row, col, length) {
            return new $mol_span(this.uri, this.source, row, col, length);
        }
        /** Makes new span after end of this. */
        after(length = 0) {
            return new $mol_span(this.uri, this.source, this.row, this.col + this.length, length);
        }
        /** Makes new span between begin and end. */
        slice(begin, end = -1) {
            let len = this.length;
            if (begin < 0)
                begin += len;
            if (end < 0)
                end += len;
            if (begin < 0 || begin > len)
                this.$.$mol_fail(this.error(`Begin value '${begin}' out of range`, RangeError));
            if (end < 0 || end > len)
                this.$.$mol_fail(this.error(`End value '${end}' out of range`, RangeError));
            if (end < begin)
                this.$.$mol_fail(this.error(`End value '${end}' can't be less than begin value`, RangeError));
            return this.span(this.row, this.col + begin, end - begin);
        }
    }
    $.$mol_span = $mol_span;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Syntax error with cordinates and source line snippet. */
    class $mol_error_syntax extends SyntaxError {
        reason;
        line;
        span;
        constructor(reason, line, span) {
            super(`${reason}\n${span}\n${line.substring(0, span.col - 1).replace(/\S/g, ' ')}${''.padEnd(span.length, '!')}\n${line}`);
            this.reason = reason;
            this.line = line;
            this.span = span;
        }
    }
    $.$mol_error_syntax = $mol_error_syntax;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Parses tree format from string. */
    function $mol_tree2_from_string(str, uri = '?') {
        const span = $mol_span.entire(uri, str);
        var root = $mol_tree2.list([], span);
        var stack = [root];
        var pos = 0, row = 0, min_indent = 0;
        while (str.length > pos) {
            var indent = 0;
            var line_start = pos;
            row++;
            // read indent
            while (str.length > pos && str[pos] == '\t') {
                indent++;
                pos++;
            }
            if (!root.kids.length) {
                min_indent = indent;
            }
            indent -= min_indent;
            // invalid tab size
            if (indent < 0 || indent >= stack.length) {
                const sp = span.span(row, 1, pos - line_start);
                // skip error line
                while (str.length > pos && str[pos] != '\n') {
                    pos++;
                }
                if (indent < 0) {
                    if (str.length > pos) {
                        this.$mol_fail(new this.$mol_error_syntax(`Too few tabs`, str.substring(line_start, pos), sp));
                    }
                }
                else {
                    this.$mol_fail(new this.$mol_error_syntax(`Too many tabs`, str.substring(line_start, pos), sp));
                }
            }
            stack.length = indent + 1;
            var parent = stack[indent];
            // parse types
            while (str.length > pos && str[pos] != '\\' && str[pos] != '\n') {
                // type can not contain space and tab
                var error_start = pos;
                while (str.length > pos && (str[pos] == ' ' || str[pos] == '\t')) {
                    pos++;
                }
                if (pos > error_start) {
                    let line_end = str.indexOf('\n', pos);
                    if (line_end === -1)
                        line_end = str.length;
                    const sp = span.span(row, error_start - line_start + 1, pos - error_start);
                    this.$mol_fail(new this.$mol_error_syntax(`Wrong nodes separator`, str.substring(line_start, line_end), sp));
                }
                // read type
                var type_start = pos;
                while (str.length > pos &&
                    str[pos] != '\\' &&
                    str[pos] != ' ' &&
                    str[pos] != '\t' &&
                    str[pos] != '\n') {
                    pos++;
                }
                if (pos > type_start) {
                    let next = new $mol_tree2(str.slice(type_start, pos), '', [], span.span(row, type_start - line_start + 1, pos - type_start));
                    const parent_kids = parent.kids;
                    parent_kids.push(next);
                    parent = next;
                }
                // read one space if exists
                if (str.length > pos && str[pos] == ' ') {
                    pos++;
                }
            }
            // read data
            if (str.length > pos && str[pos] == '\\') {
                var data_start = pos;
                while (str.length > pos && str[pos] != '\n') {
                    pos++;
                }
                let next = new $mol_tree2('', str.slice(data_start + 1, pos), [], span.span(row, data_start - line_start + 2, pos - data_start - 1));
                const parent_kids = parent.kids;
                parent_kids.push(next);
                parent = next;
            }
            // now must be end of text
            if (str.length === pos && stack.length > 0) {
                const sp = span.span(row, pos - line_start + 1, 1);
                this.$mol_fail(new this.$mol_error_syntax(`Unexpected EOF, LF required`, str.substring(line_start, str.length), sp));
            }
            stack.push(parent);
            pos++;
        }
        return root;
    }
    $.$mol_tree2_from_string = $mol_tree2_from_string;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Serializes tree to string in tree format. */
    function $mol_tree2_to_string(tree) {
        let output = [];
        function dump(tree, prefix = '') {
            if (tree.type.length) {
                if (!prefix.length) {
                    prefix = "\t";
                }
                output.push(tree.type);
                if (tree.kids.length == 1) {
                    output.push(' ');
                    dump(tree.kids[0], prefix);
                    return;
                }
                output.push("\n");
            }
            else if (tree.value.length || prefix.length) {
                output.push("\\" + tree.value + "\n");
            }
            for (const kid of tree.kids) {
                output.push(prefix);
                dump(kid, prefix + "\t");
            }
        }
        dump(tree);
        return output.join('');
    }
    $.$mol_tree2_to_string = $mol_tree2_to_string;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Abstract Syntax Tree with human readable serialization.
     * Avoid direct instantiation. Use static factories instead.
     * @see https://github.com/nin-jin/tree.d
     */
    class $mol_tree2 extends Object {
        type;
        value;
        kids;
        span;
        constructor(
        /** Type of structural node, `value` should be empty */
        type, 
        /** Content of data node, `type` should be empty */
        value, 
        /** Child nodes */
        kids, 
        /** Position in most far source resource */
        span) {
            super();
            this.type = type;
            this.value = value;
            this.kids = kids;
            this.span = span;
            this[Symbol.toStringTag] = type || '\\' + value;
        }
        /** Makes collection node. */
        static list(kids, span = $mol_span.unknown) {
            return new $mol_tree2('', '', kids, span);
        }
        /** Makes new derived collection node. */
        list(kids) {
            return $mol_tree2.list(kids, this.span);
        }
        /** Makes data node for any string. */
        static data(value, kids = [], span = $mol_span.unknown) {
            const chunks = value.split('\n');
            if (chunks.length > 1) {
                let kid_span = span.span(span.row, span.col, 0);
                const data = chunks.map(chunk => {
                    kid_span = kid_span.after(chunk.length);
                    return new $mol_tree2('', chunk, [], kid_span);
                });
                kids = [...data, ...kids];
                value = '';
            }
            return new $mol_tree2('', value, kids, span);
        }
        /** Makes new derived data node. */
        data(value, kids = []) {
            return $mol_tree2.data(value, kids, this.span);
        }
        /** Makes struct node. */
        static struct(type, kids = [], span = $mol_span.unknown) {
            if (/[ \n\t\\]/.test(type)) {
                $$.$mol_fail(span.error(`Wrong type ${JSON.stringify(type)}`));
            }
            return new $mol_tree2(type, '', kids, span);
        }
        /** Makes new derived structural node. */
        struct(type, kids = []) {
            return $mol_tree2.struct(type, kids, this.span);
        }
        /** Makes new derived node with different kids id defined. */
        clone(kids, span = this.span) {
            return new $mol_tree2(this.type, this.value, kids, span);
        }
        /** Returns multiline text content. */
        text() {
            var values = [];
            for (var kid of this.kids) {
                if (kid.type)
                    continue;
                values.push(kid.value);
            }
            return this.value + values.join('\n');
        }
        /** Parses tree format. */
        /** @deprecated Use $mol_tree2_from_string */
        static fromString(str, uri = 'unknown') {
            return $$.$mol_tree2_from_string(str, uri);
        }
        /** Serializes to tree format. */
        toString() {
            return $$.$mol_tree2_to_string(this);
        }
        /** Makes new tree with node overrided by path. */
        insert(value, ...path) {
            return this.update($mol_maybe(value), ...path)[0];
        }
        /** Makes new tree with node overrided by path. */
        update(value, ...path) {
            if (path.length === 0)
                return value;
            const type = path[0];
            if (typeof type === 'string') {
                let replaced = false;
                const sub = this.kids.flatMap((item, index) => {
                    if (item.type !== type)
                        return item;
                    replaced = true;
                    return item.update(value, ...path.slice(1));
                }).filter(Boolean);
                if (!replaced && value) {
                    sub.push(...this.struct(type, []).update(value, ...path.slice(1)));
                }
                return [this.clone(sub)];
            }
            else if (typeof type === 'number') {
                const ins = (this.kids[type] || this.list([]))
                    .update(value, ...path.slice(1));
                return [this.clone([
                        ...this.kids.slice(0, type),
                        ...ins,
                        ...this.kids.slice(type + 1),
                    ])];
            }
            else {
                const kids = ((this.kids.length === 0) ? [this.list([])] : this.kids)
                    .flatMap(item => item.update(value, ...path.slice(1)));
                return [this.clone(kids)];
            }
        }
        /** Query nodes by path. */
        select(...path) {
            let next = [this];
            for (const type of path) {
                if (!next.length)
                    break;
                const prev = next;
                next = [];
                for (var item of prev) {
                    switch (typeof (type)) {
                        case 'string':
                            for (var child of item.kids) {
                                if (child.type == type) {
                                    next.push(child);
                                }
                            }
                            break;
                        case 'number':
                            if (type < item.kids.length)
                                next.push(item.kids[type]);
                            break;
                        default: next.push(...item.kids);
                    }
                }
            }
            return this.list(next);
        }
        /** Filter kids by path or value. */
        filter(path, value) {
            const sub = this.kids.filter(item => {
                var found = item.select(...path);
                if (value === undefined) {
                    return Boolean(found.kids.length);
                }
                else {
                    return found.kids.some(child => child.value == value);
                }
            });
            return this.clone(sub);
        }
        hack_self(belt, context = {}) {
            let handle = belt[this.type] || belt[''];
            if (!handle || handle === Object.prototype[this.type]) {
                handle = (input, belt, context) => [
                    input.clone(input.hack(belt, context), context.span)
                ];
            }
            try {
                return handle(this, belt, context);
            }
            catch (error) {
                error.message += `\n${this.clone([])}${this.span}`;
                $mol_fail_hidden(error);
            }
        }
        /** Transform tree through context with transformers */
        hack(belt, context = {}) {
            return [].concat(...this.kids.map(child => child.hack_self(belt, context)));
        }
        /** Makes Error with node coordinates. */
        error(message, Class = Error) {
            return this.span.error(`${message}\n${this.clone([])}`, Class);
        }
    }
    $.$mol_tree2 = $mol_tree2;
    class $mol_tree2_empty extends $mol_tree2 {
        constructor() {
            super('', '', [], $mol_span.unknown);
        }
    }
    $.$mol_tree2_empty = $mol_tree2_empty;
})($ || ($ = {}));

;
"use strict";
// namespace $ {
// 	$mol_report_bugsnag = '18acf016ed2a2a4cc4445daa9dd2dd3c'
// }

;
	($.$mol_string_button) = class $mol_string_button extends ($.$mol_string) {};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/string/button/button.view.css", "[mol_string_button]:not(:placeholder-shown):not(:focus):not(:hover):not(:disabled) {\n\tcolor: var(--mol_theme_control);\n\tbackground: transparent;\n\tbox-shadow: none;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_icon_translate) = class $mol_icon_translate extends ($.$mol_icon) {
		path(){
			return "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z";
		}
	};


;
"use strict";


;
	($.$mol_icon_plus) = class $mol_icon_plus extends ($.$mol_icon) {
		path(){
			return "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z";
		}
	};


;
"use strict";


;
	($.$mol_icon_delete) = class $mol_icon_delete extends ($.$mol_icon) {
		path(){
			return "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";
		}
	};


;
"use strict";


;
	($.$mol_icon_delete_outline) = class $mol_icon_delete_outline extends ($.$mol_icon) {
		path(){
			return "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z";
		}
	};


;
"use strict";


;
	($.$hyoo_tree_edit) = class $hyoo_tree_edit extends ($.$mol_list) {
		item_type(id, next){
			if(next !== undefined) return next;
			return "";
		}
		Item_type(id){
			const obj = new this.$.$mol_string_button();
			(obj.hint) = () => ("Type");
			(obj.value) = (next) => ((this.item_type(id, next)));
			(obj.enabled) = () => ((this.enabled()));
			return obj;
		}
		item_value(id, next){
			if(next !== undefined) return next;
			return "";
		}
		Item_value(id){
			const obj = new this.$.$mol_string();
			(obj.hint) = () => ("Value");
			(obj.value) = (next) => ((this.item_value(id, next)));
			(obj.enabled) = () => ((this.enabled()));
			return obj;
		}
		item_kind(id, next){
			if(next !== undefined) return next;
			return false;
		}
		Item_kind_icon(id){
			const obj = new this.$.$mol_icon_translate();
			return obj;
		}
		Item_kind(id){
			const obj = new this.$.$mol_check_icon();
			(obj.hint) = () => ("Toggle kind");
			(obj.checked) = (next) => ((this.item_kind(id, next)));
			(obj.enabled) = () => ((this.enabled()));
			(obj.sub) = () => ([(this.Item_kind_icon(id))]);
			return obj;
		}
		item_born(id, next){
			if(next !== undefined) return next;
			return null;
		}
		Item_born_icon(id){
			const obj = new this.$.$mol_icon_plus();
			return obj;
		}
		Item_born(id){
			const obj = new this.$.$mol_button_minor();
			(obj.hint) = () => ("Add item");
			(obj.click) = (next) => ((this.item_born(id, next)));
			(obj.enabled) = () => ((this.enabled()));
			(obj.sub) = () => ([(this.Item_born_icon(id))]);
			return obj;
		}
		Item_delete_icon(id){
			const obj = new this.$.$mol_icon_delete_outline();
			return obj;
		}
		item_delete_self(id, next){
			if(next !== undefined) return next;
			return null;
		}
		Item_delete_self(id){
			const obj = new this.$.$mol_button_minor();
			(obj.click) = (next) => ((this.item_delete_self(id, next)));
			(obj.sub) = () => (["Disappear"]);
			return obj;
		}
		item_delete_tree(id, next){
			if(next !== undefined) return next;
			return null;
		}
		Item_delete_tree(id){
			const obj = new this.$.$mol_button_minor();
			(obj.click) = (next) => ((this.item_delete_tree(id, next)));
			(obj.sub) = () => (["Truncate"]);
			return obj;
		}
		Item_delete_options(id){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([(this.Item_delete_self(id)), (this.Item_delete_tree(id))]);
			return obj;
		}
		Item_delete(id){
			const obj = new this.$.$mol_pick();
			(obj.hint) = () => ("Delete");
			(obj.trigger_enabled) = () => ((this.enabled()));
			(obj.trigger_content) = () => ([(this.Item_delete_icon(id))]);
			(obj.bubble_content) = () => ([(this.Item_delete_options(id))]);
			return obj;
		}
		item_row(id){
			return [
				(this.Item_type(id)), 
				(this.Item_value(id)), 
				(this.Item_kind(id)), 
				(this.Item_born(id)), 
				(this.Item_delete(id))
			];
		}
		Item_row(id){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.item_row(id)));
			return obj;
		}
		List(id){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ((this.list(id)));
			return obj;
		}
		Item(id){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([(this.Item_row(id)), (this.List(id))]);
			return obj;
		}
		list(id){
			return [(this.Item("0"))];
		}
		value(next){
			if(next !== undefined) return next;
			const obj = new this.$.$mol_tree2();
			return obj;
		}
		enabled(){
			return true;
		}
		rows(){
			return (this.list("0"));
		}
	};
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "item_type"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_type"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "item_value"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_value"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "item_kind"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_kind_icon"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_kind"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "item_born"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_born_icon"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_born"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_delete_icon"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "item_delete_self"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_delete_self"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "item_delete_tree"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_delete_tree"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_delete_options"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_delete"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item_row"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "List"));
	($mol_mem_key(($.$hyoo_tree_edit.prototype), "Item"));
	($mol_mem(($.$hyoo_tree_edit.prototype), "value"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $hyoo_tree_edit extends $.$hyoo_tree_edit {
            value(next) {
                return next ?? super.value();
            }
            sub() {
                return this.list([]);
            }
            item_row(path) {
                return [
                    ...this.item_type(path)
                        ? [this.Item_type(path)]
                        : [this.Item_value(path)],
                    this.Item_kind(path),
                    this.Item_born(path),
                    this.Item_delete(path),
                ];
            }
            item_kind(path, next) {
                const prev_tree = this.value().select(...path).kids[0];
                const prev = !prev_tree.type;
                if (next === undefined)
                    return prev;
                if (next === prev)
                    return prev;
                const next_tree = next
                    ? $mol_tree2.data(prev_tree.type, prev_tree.kids)
                    : $mol_tree2.struct(prev_tree.value, prev_tree.kids);
                this.value(this.value().insert(next_tree, ...path));
                return next;
            }
            item_type(path, next) {
                const prev = this.value().select(...path).kids[0];
                if (next === undefined)
                    return prev.type;
                this.value(this.value().insert($mol_tree2.struct(next, prev.kids), ...path));
                return next;
            }
            item_value(path, next) {
                const prev = this.value().select(...path).kids[0];
                if (next === undefined)
                    return prev.value;
                this.value(this.value().insert($mol_tree2.data(next, prev.kids), ...path));
                return next;
            }
            item_delete_self(path, event) {
                this.value(this.value().update(this.value().select(...path, null).kids, ...path)[0]);
                this.Item_delete(path).showed(false);
            }
            item_delete_tree(path, event) {
                this.value(this.value().insert(null, ...path));
                this.Item_delete(path).showed(false);
            }
            item_born(path, event) {
                this.value(this.value().insert($mol_tree2.data(''), ...path, Number.MAX_SAFE_INTEGER));
            }
            list(path) {
                return this.value().select(...path, null).kids.map((_, i) => this.Item([...path, i]));
            }
        }
        __decorate([
            $mol_mem
        ], $hyoo_tree_edit.prototype, "value", null);
        __decorate([
            $mol_mem_key
        ], $hyoo_tree_edit.prototype, "item_row", null);
        __decorate([
            $mol_mem_key
        ], $hyoo_tree_edit.prototype, "item_kind", null);
        __decorate([
            $mol_mem_key
        ], $hyoo_tree_edit.prototype, "item_type", null);
        __decorate([
            $mol_mem_key
        ], $hyoo_tree_edit.prototype, "item_value", null);
        __decorate([
            $mol_mem_key
        ], $hyoo_tree_edit.prototype, "item_delete_self", null);
        __decorate([
            $mol_mem_key
        ], $hyoo_tree_edit.prototype, "item_delete_tree", null);
        __decorate([
            $mol_mem_key
        ], $hyoo_tree_edit.prototype, "item_born", null);
        __decorate([
            $mol_mem_key
        ], $hyoo_tree_edit.prototype, "list", null);
        $$.$hyoo_tree_edit = $hyoo_tree_edit;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($hyoo_tree_edit, {
            List: {
                margin: {
                    left: $mol_gap.block,
                },
                border: {
                    radius: $mol_gap.round,
                },
                background: {
                    color: $mol_theme.card,
                },
            },
            // Item_type: {
            // 	flex: {
            // 		basis: `10rem`,
            // 		shrink: 0,
            // 	},
            // },
            // Item_value: {
            // 	flex: {
            // 		basis: `30rem`,
            // 		grow: 0,
            // 	},
            // },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_tab) = class $eve_tab extends ($.$eve_button) {
		tab_colors(){
			return "primary";
		}
		selected(next){
			if(next !== undefined) return next;
			return false;
		}
		aria_checked(){
			return "false";
		}
		aria_controls_valid(){
			return null;
		}
		size(next){
			if(next !== undefined) return next;
			return null;
		}
		variant(next){
			if(next !== undefined) return next;
			return "text";
		}
		colors(){
			return (this.tab_colors());
		}
		aria_controls(next){
			if(next !== undefined) return next;
			return "";
		}
		attr(){
			return {
				...(super.attr()), 
				"eve_selected": (this.selected()), 
				"aria-checked": (this.aria_checked()), 
				"role": "tab", 
				"aria-selected": (this.aria_checked()), 
				"aria-controls": (this.aria_controls_valid())
			};
		}
	};
	($mol_mem(($.$eve_tab.prototype), "selected"));
	($mol_mem(($.$eve_tab.prototype), "size"));
	($mol_mem(($.$eve_tab.prototype), "variant"));
	($mol_mem(($.$eve_tab.prototype), "aria_controls"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Eve Tab component - single tab button
         *
         * Similar to radio but for tab navigation
         * Uses eve_button with dynamic variant switching
         *
         * - Unchecked: ghost variant (invisible)
         * - Checked: soft/solid variant (visible)
         *
         * For tab group use $eve_tab_group
         */
        class $eve_tab extends $.$eve_tab {
            tab_colors() {
                return this.selected() ? 'primary' : 'low';
            }
            aria_checked() {
                return String(this.selected());
            }
            /** APG: tab ↔ tabpanel; пустая связь не выкладывается атрибутом. */
            aria_controls_valid() {
                return this.aria_controls() || null;
            }
        }
        $$.$eve_tab = $eve_tab;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_tab, {
            cursor: 'pointer',
            transition: 'all 0.2s ease-out',
            [$eve_selection_attr]: {
                true: {
                    borderBottom: {
                        width: rem(0.125),
                        style: 'solid',
                        color: 'currentcolor',
                    }
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_tab_panel) = class $eve_tab_panel extends ($.$eve_surface) {
		label_id_valid(){
			return null;
		}
		content(next){
			if(next !== undefined) return next;
			return [];
		}
		label_id(next){
			if(next !== undefined) return next;
			return "";
		}
		attr(){
			return {
				...(super.attr()), 
				"role": "tabpanel", 
				"tabindex": 0, 
				"aria-labelledby": (this.label_id_valid())
			};
		}
		sub(){
			return (this.content());
		}
	};
	($mol_mem(($.$eve_tab_panel.prototype), "content"));
	($mol_mem(($.$eve_tab_panel.prototype), "label_id"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Панель вкладки (WAI-ARIA APG Tabs): `role=tabpanel`, `tabindex=0`,
         * связь с язычком через `aria-labelledby` (id язычка — `label_id`).
         * Содержимое — слот `content`; наружу несёт материал `$eve_surface`.
         */
        class $eve_tab_panel extends $.$eve_tab_panel {
            /** Пустая связь не выкладывается атрибутом. */
            label_id_valid() {
                return this.label_id() || null;
            }
        }
        $$.$eve_tab_panel = $eve_tab_panel;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_tab_container) = class $eve_tab_container extends ($.$eve_surface) {
		tabs(){
			return [];
		}
		Tabs(){
			const obj = new this.$.$eve_tab_group();
			(obj.value) = (next) => ((this.value(next)));
			(obj.options) = () => ((this.tabs()));
			(obj.option_label) = (id) => ((this.spread_title(id)));
			(obj.option_selected) = (id) => ((this.option_selected(id)));
			(obj.option_click) = (id, next) => ((this.option_click(id, next)));
			(obj.option_controls) = (id) => ((this.option_panel_id(id)));
			return obj;
		}
		Content(){
			const obj = new this.$.$eve_tab_panel();
			(obj.label_id) = () => ((this.tab_label_id()));
			(obj.sub) = () => ((this.content()));
			return obj;
		}
		value(next){
			if(next !== undefined) return next;
			return "";
		}
		spreads(){
			return {};
		}
		spread_title(id){
			return "";
		}
		option_panel_id(id){
			return "";
		}
		tab_label_id(){
			return "";
		}
		option_selected(id){
			return false;
		}
		option_click(id, next){
			if(next !== undefined) return next;
			return null;
		}
		content(){
			return [];
		}
		sub(){
			return [(this.Tabs()), (this.Content())];
		}
	};
	($mol_mem(($.$eve_tab_container.prototype), "Tabs"));
	($mol_mem(($.$eve_tab_container.prototype), "Content"));
	($mol_mem(($.$eve_tab_container.prototype), "value"));
	($mol_mem_key(($.$eve_tab_container.prototype), "option_click"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Вкладки с панелями (WAI-ARIA APG Tabs): слева `$eve_tab_group`
         * (tablist с roving tabindex и стрелками), справа — панель `$eve_tab_panel`
         * активного разворота. Связка обоих направлений: у язычков —
         * `aria-controls` на панель (`tab_panel_id`), у панели — `aria-labelledby`
         * на активный язычок (`tab_label_id`).
         */
        class $eve_tab_container extends $.$eve_tab_container {
            spread_ids() {
                return Object.keys(this.spreads());
            }
            Spread(id) {
                const dict = this.spreads();
                return dict?.[id] ?? new this.$.$eve_surface();
            }
            spread_title(id) { return id; }
            content() {
                const active = this.value();
                return active ? [this.Spread(active)] : [];
            }
            /** DOM id панели: одна панель на контейнер, ярлыки всех язычков ведут в неё. */
            option_panel_id(id) {
                return this.Content().dom_id();
            }
            /** Связь панели с активным язычком (`aria-labelledby`). */
            tab_label_id() {
                const value = this.value();
                return value ? this.Tabs().option_dom_id(value) : '';
            }
        }
        __decorate([
            $mol_mem
        ], $eve_tab_container.prototype, "spread_ids", null);
        __decorate([
            $mol_mem_key
        ], $eve_tab_container.prototype, "Spread", null);
        __decorate([
            $mol_mem
        ], $eve_tab_container.prototype, "content", null);
        __decorate([
            $mol_mem_key
        ], $eve_tab_container.prototype, "option_panel_id", null);
        __decorate([
            $mol_mem
        ], $eve_tab_container.prototype, "tab_label_id", null);
        $$.$eve_tab_container = $eve_tab_container;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_tab_container, {
            flex: {
                grow: 1,
            },
            display: 'flex',
            flexDirection: 'column',
            Tabs: {
                flex: {
                    shrink: 0,
                },
            },
            Content: {
                flex: {
                    grow: 1,
                },
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_collection) = class $eve_collection extends ($.$eve_surface) {
		option_ids(){
			return [];
		}
		option_key(id){
			return "";
		}
		option_disabled(id){
			return false;
		}
		option_aria_disabled(id){
			return false;
		}
		option_typeahead(id){
			return "";
		}
		option_row(id){
			return "";
		}
		option_dom_id(id){
			return "";
		}
		option_index(id){
			return -1;
		}
		option_first(){
			return "";
		}
		option_last(){
			return "";
		}
		option_navigable(id){
			return true;
		}
		option_activatable(id){
			return true;
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Item registry core (Ariakit Collection / Reka Collection).
         *
         * Every list-like widget is a registry of items: keys (`option_key*`) resolved
         * to `option_ids()` in DOM order (in $mol DOM order is the order of rendered
         * rows, so the registry order is the single source of truth). Items carry two
         * forms of disabled (see decisions/ariakit §5), typeahead text and 2D row key.
         */
        class $eve_collection extends $.$eve_collection {
            /** Stable public key of the item, defaults to its id. */
            option_key(id) {
                return id;
            }
            /** Text used by typeahead search of `$eve_composite`. Defaults to the key. */
            option_typeahead(id) {
                return this.option_key(id);
            }
            /** Row key for 2D navigation (empty string for plain 1D lists). */
            option_row(id) {
                return '';
            }
            /** DOM id of the item node, used by `aria-activedescendant` and focus lookup. */
            option_dom_id(id) {
                return `${this.dom_id()}/${id}`;
            }
            /** DOM order position of the item (-1 when unknown). */
            option_index(id) {
                return this.option_ids().indexOf(id);
            }
            /** First / last item of the registry in DOM order. */
            option_first() {
                return this.option_ids()[0] ?? '';
            }
            option_last() {
                const ids = this.option_ids();
                return ids[ids.length - 1] ?? '';
            }
            /**
             * Participates in arrow navigation.
             * Native `disabled` items are skipped, `aria-disabled` ones keep focus.
             */
            option_navigable(id) {
                return !this.option_disabled(id);
            }
            /** Can be chosen / activated: blocked in both disabled forms. */
            option_activatable(id) {
                return !this.option_disabled(id) && !this.option_aria_disabled(id);
            }
        }
        __decorate([
            $mol_mem_key
        ], $eve_collection.prototype, "option_key", null);
        __decorate([
            $mol_mem_key
        ], $eve_collection.prototype, "option_typeahead", null);
        __decorate([
            $mol_mem_key
        ], $eve_collection.prototype, "option_row", null);
        __decorate([
            $mol_mem_key
        ], $eve_collection.prototype, "option_dom_id", null);
        __decorate([
            $mol_mem_key
        ], $eve_collection.prototype, "option_index", null);
        __decorate([
            $mol_mem_key
        ], $eve_collection.prototype, "option_navigable", null);
        __decorate([
            $mol_mem_key
        ], $eve_collection.prototype, "option_activatable", null);
        $$.$eve_collection = $eve_collection;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_composite) = class $eve_composite extends ($.$eve_collection) {
		aria_role(){
			return "listbox";
		}
		tab_index(){
			return -1;
		}
		activedescendant(){
			return null;
		}
		aria_orientation(){
			return null;
		}
		event_key(next){
			if(next !== undefined) return next;
			return null;
		}
		active_id(next){
			if(next !== undefined) return next;
			return "";
		}
		focus_select(next){
			if(next !== undefined) return next;
			return false;
		}
		virtual_focus(next){
			if(next !== undefined) return next;
			return false;
		}
		orientation(next){
			if(next !== undefined) return next;
			return "vertical";
		}
		cycle(next){
			if(next !== undefined) return next;
			return false;
		}
		page_size(next){
			if(next !== undefined) return next;
			return +10;
		}
		typeahead_delay(next){
			if(next !== undefined) return next;
			return +500;
		}
		option_tab_index(id){
			return -1;
		}
		option_active(id){
			return false;
		}
		option_select(id, next){
			if(next !== undefined) return next;
			return null;
		}
		attr(){
			return {
				...(super.attr()), 
				"role": (this.aria_role()), 
				"tabindex": (this.tab_index()), 
				"aria-activedescendant": (this.activedescendant()), 
				"aria-orientation": (this.aria_orientation())
			};
		}
		event(){
			return {...(super.event()), "keydown": (next) => (this.event_key(next))};
		}
	};
	($mol_mem(($.$eve_composite.prototype), "event_key"));
	($mol_mem(($.$eve_composite.prototype), "active_id"));
	($mol_mem(($.$eve_composite.prototype), "focus_select"));
	($mol_mem(($.$eve_composite.prototype), "virtual_focus"));
	($mol_mem(($.$eve_composite.prototype), "orientation"));
	($mol_mem(($.$eve_composite.prototype), "cycle"));
	($mol_mem(($.$eve_composite.prototype), "page_size"));
	($mol_mem(($.$eve_composite.prototype), "typeahead_delay"));
	($mol_mem_key(($.$eve_composite.prototype), "option_select"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Composite core (Ariakit Composite / Reka RovingFocus + useTypeahead).
         *
         * One tab stop per widget: `active_id?` marks the roving item
         * (`option_tab_index*` gives `0` to it and `-1` to everyone else), arrows /
         * Home / End / PageUp / PageDown / typeahead move it, `disabled` items are
         * skipped while `aria-disabled` ones keep focus (decisions/ariakit §5).
         * `virtual_focus?` keeps DOM focus on the container and drives
         * `aria-activedescendant` instead. `focus_select?` makes the choice follow
         * the focus through the `option_select*?event` channel.
         */
        class $eve_composite extends $.$eve_composite {
            // ---- active item ----
            active_id(next) {
                if (next !== undefined)
                    return next;
                return this.option_ids().find(id => this.option_navigable(id)) ?? '';
            }
            option_tab_index(id) {
                if (this.virtual_focus())
                    return -1;
                return this.active_id() === id ? 0 : -1;
            }
            option_active(id) {
                return this.active_id() === id;
            }
            activedescendant() {
                if (!this.virtual_focus())
                    return null;
                const id = this.active_id();
                return id ? this.option_dom_id(id) : null;
            }
            tab_index() {
                return this.virtual_focus() ? 0 : -1;
            }
            aria_orientation() {
                const orientation = this.orientation();
                return orientation === 'both' ? null : orientation;
            }
            // ---- direction helpers ----
            horizontal() {
                const orientation = this.orientation();
                return orientation === 'horizontal' || orientation === 'both';
            }
            vertical() {
                const orientation = this.orientation();
                return orientation === 'vertical' || orientation === 'both';
            }
            /** 2D mode: rows defined and orthogonal moves enabled. */
            grid() {
                if (this.orientation() !== 'both')
                    return false;
                return this.option_ids().some(id => this.option_row(id) !== '');
            }
            // ---- movement as pure id → id functions ----
            /** Next / previous navigable id in DOM order, cycling when `cycle?` is on. */
            scan_id(from, step, pool = this.option_ids()) {
                const total = pool.length;
                if (total < 1)
                    return '';
                let index = pool.indexOf(from);
                if (index < 0)
                    index = step > 0 ? -1 : total;
                for (let i = 0; i < total; ++i) {
                    index += step;
                    if (index < 0 || index >= total) {
                        if (!this.cycle())
                            return '';
                        index = (index + total) % total;
                    }
                    const id = pool[index];
                    if (this.option_navigable(id))
                        return id;
                }
                return '';
            }
            first_id() {
                for (const id of this.option_ids())
                    if (this.option_navigable(id))
                        return id;
                return '';
            }
            last_id() {
                const ids = this.option_ids();
                for (let i = ids.length - 1; i >= 0; --i) {
                    if (this.option_navigable(ids[i]))
                        return ids[i];
                }
                return '';
            }
            /** PageUp / PageDown: `page_size?` navigable items at once. */
            page_id(step) {
                let id = this.active_id();
                for (let i = 0; i < this.page_size(); ++i) {
                    const next = this.scan_id(id, step);
                    if (!next)
                        break;
                    id = next;
                }
                return id;
            }
            left_id() {
                if (!this.horizontal())
                    return '';
                const row = this.option_row(this.active_id());
                return this.grid()
                    ? this.scan_id(this.active_id(), -1, this.row_pool(row))
                    : this.scan_id(this.active_id(), -1);
            }
            right_id() {
                if (!this.horizontal())
                    return '';
                const row = this.option_row(this.active_id());
                return this.grid()
                    ? this.scan_id(this.active_id(), 1, this.row_pool(row))
                    : this.scan_id(this.active_id(), 1);
            }
            up_id() {
                if (!this.vertical())
                    return '';
                return this.grid() ? this.row_step_id(-1) : this.scan_id(this.active_id(), -1);
            }
            down_id() {
                if (!this.vertical())
                    return '';
                return this.grid() ? this.row_step_id(1) : this.scan_id(this.active_id(), 1);
            }
            row_pool(row) {
                return this.option_ids().filter(id => this.option_row(id) === row);
            }
            /** 2D move between rows keeping the column position (Ariakit `rowId`). */
            row_step_id(step) {
                const rows = this.row_ids();
                if (rows.length < 1)
                    return '';
                const active = this.active_id();
                const column = this.row_pool(this.option_row(active)).indexOf(active);
                let index = rows.indexOf(this.option_row(active));
                if (index < 0)
                    index = step > 0 ? -1 : rows.length;
                for (let i = 0; i < rows.length; ++i) {
                    index += step;
                    if (index < 0 || index >= rows.length) {
                        if (!this.cycle())
                            return '';
                        index = (index + rows.length) % rows.length;
                    }
                    const id = this.nearest_id(this.row_pool(rows[index]), column);
                    if (id)
                        return id;
                }
                return '';
            }
            row_ids() {
                const rows = [];
                for (const id of this.option_ids()) {
                    const row = this.option_row(id);
                    if (row === '')
                        continue;
                    if (!rows.includes(row))
                        rows.push(row);
                }
                return rows;
            }
            /** Nearest navigable item of the row to the requested column. */
            nearest_id(pool, column) {
                if (pool.length < 1)
                    return '';
                const start = Math.min(Math.max(column, 0), pool.length - 1);
                for (let i = start; i < pool.length; ++i)
                    if (this.option_navigable(pool[i]))
                        return pool[i];
                for (let i = start - 1; i >= 0; --i)
                    if (this.option_navigable(pool[i]))
                        return pool[i];
                return '';
            }
            // ---- typeahead ----
            typeahead_chars = '';
            typeahead_time = 0;
            typeahead_reset() {
                this.typeahead_chars = '';
            }
            /** Buffered query: repeated same letter cycles instead of growing the buffer. */
            typeahead_push(char) {
                const now = Date.now();
                if (this.typeahead_chars && now - this.typeahead_time > this.typeahead_delay()) {
                    this.typeahead_chars = '';
                }
                this.typeahead_time = now;
                const chars = this.typeahead_chars;
                this.typeahead_chars = chars && chars[chars.length - 1] === char ? char : chars + char;
                return this.typeahead_chars;
            }
            typeahead_id(query) {
                if (!query)
                    return '';
                const ids = this.option_ids();
                if (ids.length < 1)
                    return '';
                const index = ids.indexOf(this.active_id());
                const prefix = query.toLowerCase();
                for (let i = 1; i <= ids.length; ++i) {
                    const id = ids[(index + i + ids.length) % ids.length];
                    if (!this.option_navigable(id))
                        continue;
                    if (this.option_typeahead(id).toLowerCase().startsWith(prefix))
                        return id;
                }
                return '';
            }
            // ---- keyboard ----
            event_key(event) {
                if (!event)
                    return;
                if (event.defaultPrevented)
                    return;
                const key = event;
                switch (key.keyCode) {
                    case $mol_keyboard_code.down: return this.move_via(this.down_id(), event);
                    case $mol_keyboard_code.up: return this.move_via(this.up_id(), event);
                    case $mol_keyboard_code.left: return this.move_via(this.left_id(), event);
                    case $mol_keyboard_code.right: return this.move_via(this.right_id(), event);
                    case $mol_keyboard_code.home: return this.move_via(this.first_id(), event);
                    case $mol_keyboard_code.end: return this.move_via(this.last_id(), event);
                    case $mol_keyboard_code.pageUp: return this.move_via(this.page_id(-1), event);
                    case $mol_keyboard_code.pageDown: return this.move_via(this.page_id(1), event);
                }
                const char = this.char_of(key);
                if (!char)
                    return;
                const id = this.typeahead_id(this.typeahead_push(char));
                this.move_via(id, event);
            }
            char_of(key) {
                if (key.ctrlKey || key.altKey || key.metaKey)
                    return '';
                const name = String(key.key ?? '');
                if (name.length === 1 && name !== ' ')
                    return name.toLowerCase();
                const code = key.keyCode;
                if (code === $mol_keyboard_code.space)
                    return '';
                if (code >= 48 && code <= 57)
                    return String.fromCharCode(code);
                if (code >= $mol_keyboard_code.A && code <= $mol_keyboard_code.Z) {
                    return String.fromCharCode(code).toLowerCase();
                }
                return '';
            }
            move_via(id, event) {
                if (!id)
                    return;
                this.move(id, event);
                event.preventDefault();
            }
            /**
             * Focus transfer: `active_id?` + roving tabindex, optional choice follow
             * and real focus (skipped in `virtual_focus?` mode).
             */
            move(id, event) {
                if (!id)
                    return '';
                const prev = this.active_id();
                this.active_id(id);
                if (this.focus_select() && id !== prev && this.option_activatable(id)) {
                    this.option_select(id, event ?? null);
                }
                if (!this.virtual_focus())
                    this.focus_option(id);
                return id;
            }
            /** Widgets may redirect the real DOM focus to their item nodes. */
            focus_option(id) {
                const doc = this.$.$mol_dom_context.document;
                doc?.getElementById(this.option_dom_id(id))?.focus?.();
            }
        }
        __decorate([
            $mol_mem
        ], $eve_composite.prototype, "active_id", null);
        __decorate([
            $mol_mem_key
        ], $eve_composite.prototype, "option_tab_index", null);
        __decorate([
            $mol_mem_key
        ], $eve_composite.prototype, "option_active", null);
        $$.$eve_composite = $eve_composite;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_selection_single) = class $eve_selection_single extends ($.$eve_composite) {
		options(){
			return {};
		}
		value(next){
			if(next !== undefined) return next;
			return "";
		}
		option_ids(){
			return [];
		}
		option_value(id){
			return "";
		}
		option_label(id){
			return "";
		}
		option_selected(id){
			return false;
		}
		option_click(id, next){
			if(next !== undefined) return next;
			return null;
		}
	};
	($mol_mem(($.$eve_selection_single.prototype), "value"));
	($mol_mem_key(($.$eve_selection_single.prototype), "option_click"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Abstract base class for single-selection option groups.
         *
         * Развитие: база `$eve_composite` даёт группам (tabs, segmented, radio)
         * одну таб-остановку, roving tabindex (`option_tab_index*`) и стрелки/
         * Home/End/typeahead. Клик пункта — `option_click*?event` (только по
         * событию), «выбор следует за фокусом» — опцией `focus_select?` через
         * `option_select*?event` ядра composite. Значение — **ключ** пункта.
         */
        class $eve_selection_single extends $.$eve_selection_single {
            options() {
                return {};
            }
            value(next) {
                return next ?? '';
            }
            option_ids() {
                return Object.keys(this.options());
            }
            option_value(id) { return id; }
            option_label(id) { return this.options()[id] || id; }
            option_selected(id) { return this.value() === id; }
            option_typeahead(id) {
                return this.option_label(id);
            }
            /** Выбор пункта (focus_select и клик): значение — ключ пункта. */
            option_select(id, event) {
                if (id)
                    this.value(id);
                return event ?? null;
            }
            option_click(id, event) {
                if (!event)
                    return null;
                return this.option_select(id, event);
            }
        }
        __decorate([
            $mol_mem
        ], $eve_selection_single.prototype, "value", null);
        __decorate([
            $mol_mem
        ], $eve_selection_single.prototype, "option_ids", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_single.prototype, "option_value", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_single.prototype, "option_label", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_single.prototype, "option_selected", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_single.prototype, "option_typeahead", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_single.prototype, "option_select", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_single.prototype, "option_click", null);
        $$.$eve_selection_single = $eve_selection_single;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_tab_group) = class $eve_tab_group extends ($.$eve_selection_single) {
		Option(id){
			const obj = new this.$.$eve_tab();
			(obj.label) = () => ((this.option_label(id)));
			(obj.selected) = () => ((this.option_selected(id)));
			(obj.tab_index) = () => ((this.option_tab_index(id)));
			(obj.aria_controls) = () => ((this.option_controls(id)));
			(obj.event_click) = (next) => ((this.option_click(id, next)));
			return obj;
		}
		Options(){
			return [(this.Option(id))];
		}
		Layout(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("row");
			(obj.wrap) = () => ("nowrap");
			(obj.sub) = () => ((this.Options()));
			return obj;
		}
		orientation(next){
			if(next !== undefined) return next;
			return "horizontal";
		}
		option_controls(id){
			return "";
		}
		attr(){
			return {...(super.attr()), "role": "tablist"};
		}
		sub(){
			return [(this.Layout())];
		}
	};
	($mol_mem_key(($.$eve_tab_group.prototype), "Option"));
	($mol_mem(($.$eve_tab_group.prototype), "Layout"));
	($mol_mem(($.$eve_tab_group.prototype), "orientation"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Строй вкладок (WAI-ARIA APG Tabs): `role=tablist`, одна таб-остановка
         * (roving tabindex), стрелки/Home/End/typeahead — из `$eve_composite`
         * (база `$eve_selection_single`). Клик выбирает вкладку (`option_click*?event`),
         * «выбор следует за фокусом» — опцией `focus_select?` (по умолчанию выключен:
         * ручная активация — безопасный дефолт APG).
         *
         * Связь с панелью: `option_controls*( id )` — DOM id панели вкладки
         * (контейнер `$eve_tab_container` заполняет его своим `Content`).
         */
        class $eve_tab_group extends $.$eve_tab_group {
            Options() {
                return this.option_ids().map(id => this.Option(id));
            }
            /** DOM id язычка — для `aria-labelledby` панели и фокус-поиска. */
            option_dom_id(id) {
                return this.Option(id).dom_id();
            }
            /** Фокус переносится на реальный узел язычка. */
            focus_option(id) {
                ;
                this.Option(id).dom_node().focus();
            }
        }
        __decorate([
            $mol_mem
        ], $eve_tab_group.prototype, "Options", null);
        __decorate([
            $mol_mem_key
        ], $eve_tab_group.prototype, "option_dom_id", null);
        $$.$eve_tab_group = $eve_tab_group;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_tab_group, {
            border: {
                bottom: {
                    width: rem(0.0625),
                    style: 'solid',
                    // TODO перееехать на eve
                    color: 'var(--mol_theme_line)',
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_sb_playground) = class $eve_app_page_sb_playground extends ($.$mol_book2) {
		Live_component(){
			const obj = new this.$.$eve_surface();
			return obj;
		}
		Live_component_container(){
			const obj = new this.$.$eve_flex();
			(obj.colors) = () => ("lowest");
			(obj.justify_content) = () => ("center");
			(obj.align_items) = () => ("center");
			(obj.sub) = () => ([(this.Live_component())]);
			return obj;
		}
		Demo_page(){
			const obj = new this.$.$eve_page();
			(obj.Head) = () => (null);
			(obj.title) = () => ("Demo");
			(obj.body) = () => ([(this.Live_component_container())]);
			return obj;
		}
		raw(next){
			if(next !== undefined) return next;
			return true;
		}
		Editor_mode_toggle(){
			const obj = new this.$.$mol_check_icon();
			(obj.checked) = (next) => ((this.raw(next)));
			(obj.hint) = () => ("Toggle tree/text editor");
			return obj;
		}
		code_tab(next){
			if(next !== undefined) return next;
			return "source";
		}
		source(next){
			if(next !== undefined) return next;
			return "";
		}
		Source_text(){
			const obj = new this.$.$mol_textarea();
			(obj.value) = (next) => ((this.source(next)));
			(obj.hint) = () => ("view.tree code");
			(obj.sidebar_showed) = () => (true);
			return obj;
		}
		source_tree(next){
			if(next !== undefined) return next;
			const obj = new this.$.$mol_tree2();
			return obj;
		}
		Source_tree(){
			const obj = new this.$.$hyoo_tree_edit();
			(obj.value) = (next) => ((this.source_tree(next)));
			return obj;
		}
		source_editor(){
			return [(this.Source_text()), (this.Source_tree())];
		}
		Source_panel(){
			const obj = new this.$.$eve_surface();
			(obj.colors) = () => ("lowest");
			(obj.sub) = () => ((this.source_editor()));
			return obj;
		}
		Props_placeholder(){
			const obj = new this.$.$mol_paragraph();
			(obj.title) = () => ("Properties panel - coming soon");
			return obj;
		}
		Props_panel(){
			const obj = new this.$.$eve_surface();
			(obj.colors) = () => ("lowest");
			(obj.sub) = () => ([(this.Props_placeholder())]);
			return obj;
		}
		Code_tabs(){
			const obj = new this.$.$eve_tab_container();
			(obj.value) = (next) => ((this.code_tab(next)));
			(obj.spreads) = () => ({"source": (this.Source_panel()), "props": (this.Props_panel())});
			return obj;
		}
		Code_page(){
			const obj = new this.$.$eve_page();
			(obj.Head) = () => (null);
			(obj.title) = () => ("Code");
			(obj.tools) = () => ([(this.Editor_mode_toggle())]);
			(obj.body) = () => ([(this.Code_tabs())]);
			return obj;
		}
		component_name(){
			return "Live_component";
		}
		default_source(){
			return "Live_component $mol_view\n\tsub /\n\t\t\\\\Edit component...";
		}
		Placeholder(){
			return null;
		}
		pages(){
			return [(this.Demo_page()), (this.Code_page())];
		}
	};
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Live_component"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Live_component_container"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Demo_page"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "raw"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Editor_mode_toggle"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "code_tab"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "source"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Source_text"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "source_tree"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Source_tree"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Source_panel"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Props_placeholder"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Props_panel"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Code_tabs"));
	($mol_mem(($.$eve_app_page_sb_playground.prototype), "Code_page"));


;
"use strict";
var $;
(function ($) {
    function $mol_tree2_text_to_string(text) {
        let res = '';
        function visit(text, prefix, inline) {
            if (text.type === 'indent') {
                if (inline)
                    res += '\n';
                for (let kid of text.kids) {
                    visit(kid, prefix + '\t', false);
                }
                if (inline)
                    res += prefix;
            }
            else if (text.type === 'line') {
                if (!inline)
                    res += prefix;
                for (let kid of text.kids) {
                    visit(kid, prefix, true);
                }
                if (!inline)
                    res += '\n';
            }
            else {
                if (!inline)
                    res += prefix;
                res += text.text();
                if (!inline)
                    res += '\n';
            }
        }
        for (let kid of text.kids) {
            visit(kid, '', false);
        }
        return res;
    }
    $.$mol_tree2_text_to_string = $mol_tree2_text_to_string;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    function $mol_vlq_encode(val) {
        const sign = val < 0 ? 1 : 0;
        if (sign)
            val = -val;
        let index = sign | ((val & 0b1111) << 1);
        val >>>= 4;
        let res = '';
        while (val) {
            index |= 1 << 5;
            res += alphabet[index];
            if (!val)
                break;
            index = val & 0b11111;
            val >>>= 5;
        }
        res += alphabet[index];
        return res;
    }
    $.$mol_vlq_encode = $mol_vlq_encode;
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    function $mol_tree2_text_to_sourcemap(tree) {
        let col = 1;
        let prev_span;
        let prev_index = 0;
        let prev_col = 1;
        let mappings = '';
        let line = [];
        const file_indexes = new Map();
        const file_sources = new Map();
        function span2index(span) {
            if (file_indexes.has(span.uri))
                return file_indexes.get(span.uri);
            const index = file_indexes.size;
            file_indexes.set(span.uri, index);
            file_sources.set(span.uri, span.source);
            return index;
        }
        function next_line() {
            if (!line.length)
                return;
            mappings += line.join(',') + ';';
            line = [];
            col = 1;
            prev_col = 1;
        }
        function visit(text, prefix, inline) {
            function indent() {
                col += prefix;
            }
            if (inline && text.type === 'indent')
                next_line();
            if (prev_span !== text.span || col === 1) {
                const index = span2index(text.span);
                line.push($mol_vlq_encode(col - prev_col) +
                    $mol_vlq_encode(index - prev_index) +
                    $mol_vlq_encode(text.span.row - (prev_span?.row ?? 1)) +
                    $mol_vlq_encode(text.span.col - (prev_span?.col ?? 1)));
                prev_col = col;
                prev_span = text.span;
                prev_index = index;
            }
            if (text.type === 'indent') {
                for (let kid of text.kids) {
                    visit(kid, prefix + 1, false);
                }
                if (inline)
                    next_line();
            }
            else if (text.type === 'line') {
                if (!inline)
                    indent();
                for (let kid of text.kids) {
                    visit(kid, prefix, true);
                }
                if (!inline)
                    next_line();
            }
            else {
                if (!inline)
                    indent();
                col += text.text().length;
                if (!inline)
                    next_line();
            }
        }
        for (let kid of tree.kids) {
            visit(kid, 0, false);
        }
        next_line();
        const map = {
            version: 3,
            sources: [...file_sources.keys()],
            sourcesContent: [...file_sources.values()],
            mappings,
        };
        return map;
    }
    $.$mol_tree2_text_to_sourcemap = $mol_tree2_text_to_sourcemap;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_sourcemap_url(uri, type = 'js') {
        if (type === 'css')
            return `\n/*# sourceMappingURL=${uri}*/`;
        return `\n//# sourceMappingURL=${uri}`;
    }
    $.$mol_sourcemap_url = $mol_sourcemap_url;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const prefix = '# sourceMappingURL=data:application/json,';
    const end_comment = ' */';
    function $mol_sourcemap_dataurl_decode(data) {
        const index = data.lastIndexOf(prefix);
        if (index === -1)
            return undefined;
        data = data.substring(index + prefix.length);
        if (data.endsWith(end_comment))
            data = data.substring(0, data.length - end_comment.length);
        const decoded = this.decodeURIComponent(data);
        try {
            const map = JSON.parse(decoded);
            if (!map)
                return undefined;
            if (typeof map.mappings === 'string' && map.mappings.startsWith(';;')) {
                map.mappings = map.mappings.substring(2);
            }
            return map;
        }
        catch (e) {
            if (e instanceof Error)
                e.message += ', origin=' + decoded;
            $mol_fail_hidden(e);
        }
    }
    $.$mol_sourcemap_dataurl_decode = $mol_sourcemap_dataurl_decode;
    function $mol_sourcemap_dataurl_encode(map, type = 'js') {
        const str = JSON.stringify({ ...map, mappings: ';;' + map.mappings });
        return this.$mol_sourcemap_url('data:application/json,' + this.encodeURIComponent(str), type);
    }
    $.$mol_sourcemap_dataurl_encode = $mol_sourcemap_dataurl_encode;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_tree2_text_to_string_mapped(text, type) {
        const code = this.$mol_tree2_text_to_string(text);
        const map = this.$mol_tree2_text_to_sourcemap(text);
        const chunk = this.$mol_sourcemap_dataurl_encode(map, type);
        return code + chunk;
    }
    $.$mol_tree2_text_to_string_mapped = $mol_tree2_text_to_string_mapped;
    function $mol_tree2_text_to_string_mapped_js(text) {
        return this.$mol_tree2_text_to_string_mapped(text, 'js');
    }
    $.$mol_tree2_text_to_string_mapped_js = $mol_tree2_text_to_string_mapped_js;
    function $mol_tree2_text_to_string_mapped_css(text) {
        return this.$mol_tree2_text_to_string_mapped(text, 'css');
    }
    $.$mol_tree2_text_to_string_mapped_css = $mol_tree2_text_to_string_mapped_css;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_tree2_js_is_number(type) {
        return type.match(/[\+\-]*NaN/) || !Number.isNaN(Number(type));
    }
    $.$mol_tree2_js_is_number = $mol_tree2_js_is_number;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function is_identifier(tree) {
        if (tree.type)
            return false;
        return /^[a-z_$][a-z_$0-9]*$/i.test(tree.text());
    }
    function $mol_tree2_js_to_text(js) {
        function sequence(open, separator, close) {
            return (input, belt) => [
                input.struct('line', [
                    ...open ? [input.data(open)] : [],
                    input.struct(separator && input.kids.length > 2 ? 'indent' : 'line', [].concat(...input.kids.map((kid, index) => [
                        kid.struct('line', [
                            ...kid.list([kid]).hack(belt),
                            ...(separator && index < input.kids.length - 1) ? [input.data(separator)] : [],
                        ]),
                    ]))),
                    ...close ? [input.data(close)] : [],
                ]),
            ];
        }
        function block(open, separator, close) {
            return (input, belt) => [
                ...open ? [input.data(open)] : [],
                ...input.kids.length === 0 ? [] : [input.struct('indent', input.kids.map((kid, index) => kid.struct('line', [
                        ...kid.list([kid]).hack(belt),
                        ...(separator) ? [input.data(separator)] : [],
                    ])))],
                ...close ? [input.data(close)] : [],
            ];
        }
        function duplet(open, separator, close) {
            return (input, belt) => [
                input.struct('line', [
                    ...open ? [input.data(open)] : [],
                    ...input.list(input.kids.slice(0, 1)).hack(belt),
                    ...(separator && input.kids.length > 1) ? [input.data(separator)] : [],
                    ...input.list(input.kids.slice(1, 2)).hack(belt),
                    ...close ? [input.data(close)] : [],
                ]),
            ];
        }
        function triplet(open, separator12, separator23, close) {
            return (input, belt) => [
                input.struct('line', [
                    ...open ? [input.data(open)] : [],
                    ...input.list(input.kids.slice(0, 1)).hack(belt),
                    ...(separator12 && input.kids.length > 1) ? [input.data(separator12)] : [],
                    ...input.list(input.kids.slice(1, 2)).hack(belt),
                    ...(separator23 && input.kids.length > 2) ? [input.data(separator23)] : [],
                    ...input.list(input.kids.slice(2, 3)).hack(belt),
                    ...close ? [input.data(close)] : [],
                ]),
            ];
        }
        return js.list(js.hack({
            '+': sequence('+'),
            '-': sequence('-'),
            '!': sequence('!'),
            '~': sequence('~'),
            'return': sequence('return '),
            'break': sequence('break '),
            'continue': sequence('continue '),
            'yield': sequence('yield '),
            'yield*': sequence('yield* '),
            'await': sequence('await '),
            'void': sequence('void '),
            'delete': sequence('delete '),
            'typeof': sequence('typeof '),
            'new': sequence('new '),
            '...': sequence('...'),
            '@++': sequence('', '', '++'),
            '@--': sequence('', '', '--'),
            '(in)': sequence('(', ' in ', ')'),
            '(instanceof)': sequence('(', ' instanceof ', ')'),
            '(+)': sequence('(', ' + ', ')'),
            '(-)': sequence('(', ' - ', ')'),
            '(*)': sequence('(', ' * ', ')'),
            '(/)': sequence('(', ' / ', ')'),
            '(%)': sequence('(', ' % ', ')'),
            '(**)': sequence('(', ' ** ', ')'),
            '(<)': sequence('(', ' < ', ')'),
            '(<=)': sequence('(', ' <= ', ')'),
            '(>)': sequence('(', ' > ', ')'),
            '(>=)': sequence('(', ' >= ', ')'),
            '(==)': sequence('(', ' == ', ')'),
            '(!=)': sequence('(', ' != ', ')'),
            '(===)': sequence('(', ' === ', ')'),
            '(!==)': sequence('(', ' !== ', ')'),
            '(<<)': sequence('(', ' << ', ')'),
            '(>>)': sequence('(', ' >> ', ')'),
            '(>>>)': sequence('(', ' >>> ', ')'),
            '(&)': sequence('(', ' & ', ')'),
            '(|)': sequence('(', ' | ', ')'),
            '(^)': sequence('(', ' ^ ', ')'),
            '(&&)': sequence('(', ' && ', ')'),
            '(||)': sequence('(', ' || ', ')'),
            '(,)': sequence('(', ', ', ')'),
            '{;}': block('{', ';', '}'),
            ';': block('', ';', ''),
            '[,]': sequence('[', ', ', ']'),
            '{,}': sequence('{', ', ', '}'),
            '()': sequence('(', '', ')'),
            '{}': block('{', '', '}'),
            '[]': (input, belt) => {
                const first = input.kids[0];
                if (!is_identifier(first))
                    return sequence('[', '', ']')(input, belt);
                else
                    return [input.data('.' + first.text())];
            },
            '?.[]': (input, belt) => {
                const first = input.kids[0];
                if (!is_identifier(first))
                    return sequence('?.[', '', ']')(input, belt);
                else
                    return [input.data('?.' + first.text())];
            },
            ':': (input, belt) => input.kids[0].type
                ? duplet('[', ']: ')(input, belt)
                : duplet('', ': ')(input, belt),
            'let': duplet('let ', ' = '),
            'const': duplet('const ', ' = '),
            'var': duplet('var ', ' = '),
            '=': duplet('', ' = '),
            '+=': duplet('', ' += '),
            '-=': duplet('', ' -= '),
            '*=': duplet('', ' *= '),
            '/=': duplet('', ' /= '),
            '%=': duplet('', ' %= '),
            '**=': duplet('', ' **= '),
            '<<=': duplet('', ' <<= '),
            '>>=': duplet('', ' >>= '),
            '>>>=': duplet('', ' >>>= '),
            '&=': duplet('', ' &= '),
            '|=': duplet('', ' |= '),
            '^=': duplet('', ' ^= '),
            '&&=': duplet('', ' &&= '),
            '||=': duplet('', ' ||= '),
            '=>': duplet('', ' => '),
            'async=>': duplet('async ', ' => '),
            'function': triplet('function '),
            'function*': triplet('function* '),
            'async': triplet('async function '),
            'async*': triplet('async function* '),
            'class': triplet('class ', ' '),
            'extends': sequence('extends ', '', ' '),
            'if': triplet('if', ' ', 'else'),
            '?:': triplet('', ' ? ', ' : '),
            '.': (input, belt) => {
                const first = input.kids[0];
                if (!is_identifier(first))
                    return triplet('[', ']')(input, belt);
                else
                    return [
                        input.data(first.text()),
                        ...input.list(input.kids.slice(1)).hack(belt),
                    ];
            },
            'get': triplet('get [', ']'),
            'set': triplet('set [', ']'),
            'static': triplet('static [', ']'),
            '/./': sequence(),
            '.global': sequence('g'),
            '.multiline': sequence('m'),
            '.ignoreCase': sequence('i'),
            '.source': (input, belt) => [
                input.data('/'),
                input.data(JSON.stringify(input.text()).slice(1, -1)),
                input.data('/'),
            ],
            '``': (input, belt) => {
                return [
                    input.struct('line', [
                        input.data('`'),
                        ...[].concat(...input.kids.map(kid => {
                            if (kid.type) {
                                return [
                                    kid.data('${'),
                                    ...kid.list([kid]).hack(belt),
                                    kid.data('}'),
                                ];
                            }
                            else {
                                return [
                                    input.data(JSON.stringify(kid.text()).slice(1, -1)),
                                ];
                            }
                        })),
                        input.data('`'),
                    ]),
                ];
            },
            '': (input, belt) => {
                // string
                if (!input.type)
                    return [
                        input.data(JSON.stringify(input.text())),
                    ];
                // variable
                if (/^[\w$#][\w0-9$]*$/i.test(input.type))
                    return [
                        input.data(input.type),
                        // ... input.hack( context ),
                    ];
                // number
                if ($mol_tree2_js_is_number(input.type))
                    return [
                        input.data(input.type)
                    ];
                $mol_fail(new SyntaxError(`Wrong node type`));
            },
        }));
    }
    $.$mol_tree2_js_to_text = $mol_tree2_js_to_text;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_view_tree2_error extends Error {
        spans;
        constructor(message, spans) {
            super(message);
            this.spans = spans;
        }
        toJSON() {
            return {
                message: this.message,
                spans: this.spans
            };
        }
    }
    $.$mol_view_tree2_error = $mol_view_tree2_error;
    class $mol_view_tree2_error_suggestions {
        suggestions;
        constructor(suggestions) {
            this.suggestions = suggestions;
        }
        toString() {
            return this.suggestions.map(suggestion => `\`${suggestion}\``).join(', ');
        }
        toJSON() {
            return this.suggestions;
        }
    }
    $.$mol_view_tree2_error_suggestions = $mol_view_tree2_error_suggestions;
    function $mol_view_tree2_error_str(strings, ...parts) {
        const spans = [];
        for (const part of parts) {
            if (part instanceof $mol_span)
                spans.push(part);
            if (Array.isArray(part) && part.length > 0 && part[0] instanceof $mol_span)
                spans.push(...part);
        }
        return new $mol_view_tree2_error(join(strings, parts), spans);
    }
    $.$mol_view_tree2_error_str = $mol_view_tree2_error_str;
    function join(strings, objects) {
        let result = '';
        let obj_pos = 0;
        let obj_len = objects.length;
        for (const str of strings) {
            result += str;
            if (obj_pos < obj_len) {
                const obj = objects[obj_pos++];
                if (Array.isArray(obj))
                    result += obj.map(item => `\`${item}\``).join(', ');
                else
                    result += `\`${String(obj)}\``;
            }
        }
        return result;
    }
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_view_tree2_child(tree) {
        if (tree.kids.length === 0) {
            return this.$mol_fail($mol_view_tree2_error_str `Required one child at ${tree.span}`);
        }
        if (tree.kids.length > 1) {
            return this.$mol_fail($mol_view_tree2_error_str `Should be only one child at ${tree.span}`);
        }
        return tree.kids[0];
    }
    $.$mol_view_tree2_child = $mol_view_tree2_child;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_view_tree2_classes(defs) {
        return defs.clone(defs.hack({
            '-': () => []
        }));
    }
    $.$mol_view_tree2_classes = $mol_view_tree2_classes;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_view_tree2_normalize(defs) {
        return defs.clone($mol_view_tree2_classes(defs).kids.map(cl => cl.clone([
            this.$mol_view_tree2_class_super(cl).clone(this.$mol_view_tree2_class_props(cl))
        ])));
    }
    $.$mol_view_tree2_normalize = $mol_view_tree2_normalize;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const { begin, end, latin_only, or, optional, repeat_greedy } = $mol_regexp;
    $.$mol_view_tree2_prop_signature = $mol_regexp.from([
        begin,
        { name: repeat_greedy(latin_only, 1) },
        { key: optional(['*', repeat_greedy(latin_only, 0)]) },
        { next: optional(['?', repeat_greedy(latin_only, 0)]) },
        end,
    ]);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_view_tree2_prop_parts(prop) {
        const groups = [...prop.type.matchAll($mol_view_tree2_prop_signature)][0]?.groups;
        if (!groups) {
            this.$mol_fail($mol_view_tree2_error_str `Required prop like some*? at ${prop.span}`);
        }
        return {
            name: groups.name,
            key: groups.key,
            next: groups.next ? '?' : ''
        };
    }
    $.$mol_view_tree2_prop_parts = $mol_view_tree2_prop_parts;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const regular_regex = /^\w+$/;
    function $mol_view_tree2_prop_quote(name) {
        if (regular_regex.test(name.value))
            return name;
        return name.data(JSON.stringify(name.value));
    }
    $.$mol_view_tree2_prop_quote = $mol_view_tree2_prop_quote;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const class_regex = /^[$A-Z][$\w<>\[\]()"'?|,]+$/;
    function $mol_view_tree2_class_match(klass) {
        if (!klass?.type)
            return false;
        if (klass.type === 'NaN' || klass.type === 'Infinity')
            return false;
        return class_regex.test(klass.type);
    }
    $.$mol_view_tree2_class_match = $mol_view_tree2_class_match;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const err = $mol_view_tree2_error_str;
    function $mol_view_tree2_class_super(klass) {
        if (!$mol_view_tree2_class_match(klass))
            return this.$mol_fail(err `Wrong class name at ${klass.span}`);
        const superclass = klass.kids.length === 1 ? klass.kids[0] : undefined;
        if (!superclass)
            return this.$mol_fail(err `No super class at ${klass.span}`);
        if (!$mol_view_tree2_class_match(superclass))
            return this.$mol_fail(err `Wrong super class name ${JSON.stringify(superclass.type).replace(/(^"|"$)/g, "")} at ${superclass.span}`);
        return superclass;
    }
    $.$mol_view_tree2_class_super = $mol_view_tree2_class_super;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const err = $mol_view_tree2_error_str;
    const is_writable = (input) => input.type.includes('?');
    function $mol_view_tree2_class_props(klass) {
        let props = this.$mol_view_tree2_class_super(klass);
        // ! syntax to * and ?val syntax to ?
        props = props.clone(props.hack({
            '': (node, belt) => {
                const next = node.type.indexOf('?');
                const id = node.type.indexOf('!');
                let normal = node.type;
                const ch = node.type[id + 1];
                if (id !== -1 && ch?.toUpperCase() !== ch?.toLowerCase())
                    normal = `${normal.substring(0, id)}*${next === -1 ? '' : '?'}`;
                else if (next !== -1)
                    normal = normal.substring(0, next + 1);
                if (node.type === normal)
                    return [node.clone(node.hack(belt))];
                console.warn(`Syntax ${node.type} at ${node.span} is deprecated. Use ${normal} instead`);
                return [node.struct(normal, node.hack(belt))];
            }
        }));
        const props_inner = {};
        const add_inner = (prop) => {
            const { name } = this.$mol_view_tree2_prop_parts(prop);
            const prev = props_inner[name];
            if (prev && prev.kids[0]?.toString() !== prop.kids[0]?.toString()) {
                this.$mol_fail(err `Need an equal default values at ${prev.span} vs ${prop.span}`);
            }
            props_inner[name] = prop;
        };
        const upper = (operator, belt, context) => {
            const prop = this.$mol_view_tree2_child(operator);
            const defs = prop.hack(belt, { factory: prop });
            if (defs.length)
                add_inner(prop.clone(defs));
            return [operator.clone([prop.clone([])])];
        };
        const props_root = props.hack({
            '<=': upper,
            '<=>': upper,
            '^': (operator, belt, context) => {
                if (operator.kids.length === 0)
                    return [operator];
                return upper(operator, belt, context);
            },
            '': (left, belt, context) => {
                let right;
                const operator = left.kids[0];
                if (operator?.type === '=>' && context.factory) {
                    right = operator.kids[0];
                    if (!right)
                        this.$mol_fail(err `Need a child ${operator.span}`);
                    if (!context.factory)
                        this.$mol_fail(err `Need a parent ${left.span}`);
                    if (is_writable(left) !== is_writable(right))
                        this.$mol_fail(err `Left and right operands are not compatible at ${operator.span}`);
                    add_inner(right.clone([
                        right.struct('=', [
                            context.factory.struct(context.factory.type.replace(/\*.*/, '*'), [left.clone([])]),
                        ]),
                    ]));
                }
                else if (operator?.type === "<=>") {
                    const right = operator.kids[0];
                    if (!right)
                        this.$mol_fail(err `Need a child ${operator.span}`);
                    if (!is_writable(left))
                        this.$mol_fail(err `Expected writable at ${left.span}`);
                    if (!is_writable(right))
                        this.$mol_fail(err `Expected writable at ${right.span}`);
                }
                else if (context.factory && operator?.type === "<=" && is_writable(left)) {
                    this.$mol_fail(err `Expected readonly at ${left.span}`);
                }
                if (right)
                    context = { factory: right.clone([]) };
                else if (operator && !context.factory && $mol_view_tree2_class_match(operator)) {
                    context = { factory: left.clone([]) };
                }
                const hacked = left.clone(left.hack(belt, context));
                return [hacked];
            }
        }, { factory: undefined });
        for (const prop of props_root)
            add_inner(prop);
        return Object.values(props_inner);
    }
    $.$mol_view_tree2_class_props = $mol_view_tree2_class_props;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const err = $mol_view_tree2_error_str;
    function name_of(prop) {
        return this.$mol_view_tree2_prop_parts(prop).name;
    }
    function params_of(prop, bidi = true) {
        const { key, next } = this.$mol_view_tree2_prop_parts(prop);
        return prop.struct('(,)', [
            ...key
                ? [prop.struct('id')]
                : [],
            ...(bidi && next) ? [prop.struct('next')] : [],
        ]);
    }
    function args_of(prop, bidi = true) {
        const { key, next } = this.$mol_view_tree2_prop_parts(prop);
        return prop.struct('(,)', [
            ...key
                ? key.length > 1
                    ? [prop.data(key.slice(1))]
                    : [prop.struct('id')]
                : [],
            ...(bidi && next) ? [prop.struct('next')] : [],
        ]);
    }
    function call_method_name(child, optional) {
        return child.struct(optional ? '?.[]' : '[]', [
            child.data(name_of.call(this, child))
        ]);
    }
    function call_of(bind, bidi = true) {
        if (bind.kids.length === 0) {
            return this.$mol_fail(err `Required one child at ${bind.span}`);
        }
        const chain = [bind.struct('this')];
        for (const child of bind.kids) {
            chain.push(call_method_name.call(this, child, chain.length > 1), args_of.call(this, child, bidi));
        }
        return bind.struct('()', chain);
    }
    const localized_string = $$.$mol_tree2_from_string(`
		()
			this
			[] \\$
			[] \\$mol_locale
			[] \\text
			(,) #key
	`, 'localized_string');
    function klass_body(acc, prop) {
        const { klass, members, addons } = acc;
        const { name, key, next } = this.$mol_view_tree2_prop_parts(prop);
        const decorate = () => {
            return prop.struct('()', [
                prop.struct(key ? '$mol_mem_key' : '$mol_mem'),
                prop.struct('(,)', [
                    prop.struct('()', [
                        klass.struct('$'),
                        prop.struct('[]', [
                            klass.data(klass.type),
                        ]),
                        prop.struct('[]', [
                            prop.data('prototype'),
                        ]),
                    ]),
                    prop.data(name),
                ]),
            ]);
        };
        const op = prop.kids[0];
        const is_delegate = op?.type === '<=>' || op?.type === '=';
        if (!is_delegate && next)
            addons.push(decorate());
        const val = prop.hack({
            '@': (locale, belt, context) => {
                const chain = context.chain?.join('_');
                return localized_string.hack({
                    '#key': key => [locale.data(`${klass.type}_${name}${chain ? `_${chain}` : ''}`)],
                });
            },
            '<=': bind => [call_of.call(this, bind, false)],
            '<=>': bind => [call_of.call(this, bind, true)],
            '=>': bind => [],
            '^': (ref, belt, context) => [
                ref.struct('...', [
                    // prop ^ foo
                    ref.kids[0]?.type
                        ? ref.struct('()', [
                            ref.struct('this'),
                            ref.struct('[]', [ref.data(name_of.call(this, ref.kids[0]))]),
                            args_of.call(this, ref.kids[0])
                        ])
                        // Having $having foo / ^
                        : context.chain
                            ? ref.struct('()', [
                                ref.struct('this'),
                                ref.struct('[]', [ref.data('$')]),
                                ref.struct('[]', [ref.data(op.type)]),
                                ref.struct('[]', [ref.data('prototype')]),
                                ref.struct('[]', [ref.data(context.chain[0])]),
                                ref.struct('[]', [ref.data('call')]),
                                ref.struct('(,)', [ref.struct('obj')]),
                                ...context.chain.slice(1).map(field => ref.struct('[]', [ref.data(field)]))
                            ])
                            // prop ^
                            : ref.struct('()', [
                                ref.struct('super'),
                                ref.struct('[]', [ref.data(name)]),
                                ref.struct('(,)')
                            ]),
                ]),
            ],
            '=': bind => [bind.struct('()', [
                    bind.struct('this'),
                    ...bind.hack({ '': (method, belt, ctx) => [
                            call_method_name.call(this, method, (ctx.item_index++) > 0),
                            args_of.call(this, method),
                            ...method.hack(belt),
                        ] }, { item_index: 0 }),
                ])],
            '': (input, belt, context) => {
                if (input.type[0] === '*') {
                    return [
                        input.struct('{,}', input.kids.map(field => {
                            if (field.type === '^')
                                return field.list([field]).hack(belt, context)[0];
                            const field_name = (field.type || field.value).replace(/\?\w*$/, '');
                            return field.struct(':', [
                                field.data(field_name),
                                field.kids[0].type === '<=>'
                                    ? field.struct('=>', [
                                        params_of.call(this, field),
                                        ...field.hack(belt),
                                    ])
                                    : field.hack(belt, { ...context, chain: [...context.chain ?? [], field_name] })[0],
                            ]);
                        }).filter(this.$mol_guard_defined))
                    ];
                }
                if (input.type[0] === '/')
                    return [
                        input.struct('[,]', input.hack(belt, context)),
                    ];
                if (input.type && $mol_tree2_js_is_number(input.type))
                    return [
                        input
                    ];
                if ($mol_view_tree2_class_match(input)) {
                    if (!next)
                        addons.push(decorate());
                    const overrides = [];
                    for (const over of input.kids) {
                        if (over.type[0] === '/')
                            continue;
                        const bind = over.kids[0];
                        if (bind.type === '=>')
                            continue;
                        if ($mol_view_tree2_class_match(bind))
                            return this.$mol_fail(err `Sub component must be named at ${bind.span}, use ${over.type} <= Name ${bind.type}`);
                        const over_name = name_of.call(this, over);
                        const body = [
                            args_of.call(this, over),
                            over.struct('()', over.hack(belt, { chain: [over.type] })),
                        ];
                        overrides.push(over.struct('=', [
                            over.struct('()', [
                                over.struct('obj'),
                                over.struct('[]', [
                                    over.data(over_name),
                                ]),
                            ]),
                            over.struct('=>', body),
                        ]));
                    }
                    return [
                        input.struct('const', [
                            input.struct('obj'),
                            input.struct('new', [
                                input.struct('this'),
                                input.struct('[]', [
                                    input.data('$'),
                                ]),
                                input.struct('[]', [
                                    input.data(input.type.replace(/<.+>/g, '')),
                                ]),
                                input.struct('(,)', input.select('/', null).hack(belt)),
                            ]),
                        ]),
                        ...overrides,
                        input.struct('obj'),
                    ];
                }
                return [input];
            },
        });
        members.push(prop.struct('.', [
            prop.data(name),
            params_of.call(this, prop),
            prop.struct('{;}', [
                ...next && !is_delegate ? [
                    prop.struct('if', [
                        prop.struct('(!==)', [
                            prop.struct('next'),
                            prop.struct('undefined'),
                        ]),
                        prop.struct('return', [
                            prop.struct('next'),
                        ]),
                    ]),
                ] : [],
                ...val.slice(0, -1),
                prop.struct('return', val.slice(-1)),
            ]),
        ]));
        return acc;
    }
    function $mol_view_tree2_to_js(descr) {
        descr = $mol_view_tree2_classes(descr);
        const definitions = [];
        for (const klass of descr.kids) {
            const parent = klass.kids[0];
            const props = this.$mol_view_tree2_class_props(klass);
            const addons = [];
            const members = [];
            const acc = { klass, addons, members };
            for (const prop of props) {
                try {
                    klass_body.call(this, acc, prop);
                }
                catch (e) {
                    e.message += ` at ${prop.span}`;
                    $mol_fail_hidden(e);
                }
            }
            definitions.push(klass.struct('=', [
                klass.struct('()', [
                    klass.struct('$'),
                    klass.struct('[]', [
                        klass.data(klass.type),
                    ]),
                ]),
                klass.struct('class', [
                    klass.struct(klass.type),
                    parent.struct('extends', [
                        parent.struct('()', [
                            parent.struct('$'),
                            parent.struct('[]', [
                                parent.data(parent.type),
                            ]),
                        ]),
                    ]),
                    klass.struct('{}', members),
                ]),
            ]), ...addons);
        }
        return descr.list([
            descr.struct(';', definitions)
        ]);
    }
    $.$mol_view_tree2_to_js = $mol_view_tree2_to_js;
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($_1) {
    var $$;
    (function ($$) {
        class $eve_app_page_sb_playground extends $.$eve_app_page_sb_playground {
            // Имя динамического компонента (теперь берётся из view.tree)
            // component_name(): string - определено в view.tree
            // Дефолтный код (теперь берётся из view.tree)
            // default_source(): string - определено в view.tree
            // Active tab in code panel
            code_tab(next) {
                return next ?? 'source';
            }
            // spreads handled declaratively in view.tree
            // Tree editor mode (без URL синка)
            raw(next) {
                return next ?? true;
            }
            // Редактор: tree или text
            source_editor() {
                return this.raw()
                    ? [this.Source_text()]
                    : [this.Source_tree()];
            }
            // Исходный код (локально, без URL)
            source(next) {
                return next ?? this.default_source();
            }
            // Tree представление
            source_tree(next) {
                return this.$.$mol_tree2_from_string(this.source(next?.toString()));
            }
            // Компиляция view.tree → JS
            live_component_code() {
                const tree = this.source_tree();
                // Компилируем view.tree → JS (как в studio.hyoo.ru/studio.view.ts:197-207)
                const js_code = this.$.$mol_tree2_text_to_string_mapped_js(this.$.$mol_tree2_js_to_text(this.$.$mol_view_tree2_to_js(tree)));
                return js_code;
            }
            // Динамическая компиляция компонента через eval
            Live_component() {
                try {
                    // Выполняем скомпилированный код в контексте this.$
                    const $ = this.$;
                    eval(this.live_component_code());
                    // Получаем динамически созданный класс
                    const componentName = this.component_name();
                    const DynamicClass = this.$[componentName];
                    if (!DynamicClass) {
                        this.$.$mol_fail_hidden(new Error(`Failed to create dynamic component: ${componentName}`));
                        return new this.$.$eve_surface();
                    }
                    // Создаём экземпляр с правильным ambient контекстом
                    const instance = new DynamicClass();
                    instance[$mol_ambient_ref] = this.$;
                    // Хук для дополнительной настройки компонента (переопределяется в наследниках)
                    return this.customize_live_component(instance);
                }
                catch (error) {
                    // Обработка ошибок компиляции/выполнения
                    this.$.$mol_fail_log(error);
                    return new this.$.$eve_surface();
                }
            }
            // Хук для кастомизации динамического компонента (переопределяется в наследниках)
            customize_live_component(instance) {
                return instance;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_app_page_sb_playground.prototype, "code_tab", null);
        __decorate([
            $mol_mem
        ], $eve_app_page_sb_playground.prototype, "raw", null);
        __decorate([
            $mol_mem
        ], $eve_app_page_sb_playground.prototype, "source_editor", null);
        __decorate([
            $mol_mem
        ], $eve_app_page_sb_playground.prototype, "source", null);
        __decorate([
            $mol_mem
        ], $eve_app_page_sb_playground.prototype, "source_tree", null);
        __decorate([
            $mol_mem
        ], $eve_app_page_sb_playground.prototype, "live_component_code", null);
        __decorate([
            $mol_mem
        ], $eve_app_page_sb_playground.prototype, "Live_component", null);
        $$.$eve_app_page_sb_playground = $eve_app_page_sb_playground;
    })($$ = $_1.$$ || ($_1.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem, px, vh } = $mol_style_unit;
        $mol_style_define($eve_app_page_sb_playground, {
            flex: {
                grow: 1,
            },
            Demo_page: {
                flex: {
                    basis: rem(30),
                    grow: 1,
                },
            },
            Code_page: {
                flex: {
                    basis: rem(40),
                    grow: 1,
                },
                display: 'flex',
                flexDirection: 'column',
            },
            Source_panel: {
                flex: {
                    grow: 1,
                },
                display: 'flex',
                flexDirection: 'column',
                padding: rem(1),
            },
            Props_panel: {
                flex: {
                    grow: 1,
                },
                padding: rem(2),
            },
            Live_component_container: {
                maxWidth: '100%',
                minHeight: vh(50),
                maxHeight: vh(50),
                flex: {
                    grow: 1,
                },
            },
            Source_text: {
                width: '100%',
                flex: {
                    grow: 1,
                },
                fontFamily: 'monospace',
                fontSize: rem(0.875),
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_book2_catalog) = class $mol_book2_catalog extends ($.$mol_book2) {
		Menu_title(){
			return (this.Menu().Title());
		}
		menu_title(){
			return "";
		}
		Menu_tools(){
			return (this.Menu().Tools());
		}
		Menu_logo(){
			return null;
		}
		menu_head(){
			return [(this.Menu_title()), (this.Menu_tools())];
		}
		menu_filter(next){
			if(next !== undefined) return next;
			return "";
		}
		Menu_filter(){
			const obj = new this.$.$mol_search();
			(obj.query) = (next) => ((this.menu_filter(next)));
			return obj;
		}
		Menu_links_empty(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		arg(id){
			return {};
		}
		menu_link_arg(id){
			return (this.arg(id));
		}
		spread_title(id){
			return "";
		}
		Menu_link_title(id){
			const obj = new this.$.$mol_dimmer();
			(obj.needle) = () => ((this.menu_filter()));
			(obj.haystack) = () => ((this.spread_title(id)));
			return obj;
		}
		menu_link_content(id){
			return [(this.Menu_link_title(id))];
		}
		Menu_link(id){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ((this.menu_link_arg(id)));
			(obj.sub) = () => ((this.menu_link_content(id)));
			return obj;
		}
		menu_item_content(id){
			return [(this.Menu_link(id))];
		}
		Menu_item(id){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ((this.menu_item_content(id)));
			return obj;
		}
		menu_links(){
			return [(this.Menu_item("0"))];
		}
		Menu_links(){
			const obj = new this.$.$mol_list();
			(obj.Empty) = () => ((this.Menu_links_empty()));
			(obj.rows) = () => ((this.menu_links()));
			return obj;
		}
		menu_body(){
			return [(this.Menu_filter()), (this.Menu_links())];
		}
		menu_foot(){
			return [];
		}
		Menu(){
			const obj = new this.$.$mol_page();
			(obj.title) = () => ((this.menu_title()));
			(obj.Logo) = () => ((this.Menu_logo()));
			(obj.tools) = () => ([...(this.menu_tools()), ...(this.addon_tools())]);
			(obj.head) = () => ((this.menu_head()));
			(obj.body) = () => ((this.menu_body()));
			(obj.foot) = () => ((this.menu_foot()));
			return obj;
		}
		spread_close_arg(){
			return {};
		}
		Spread_close_icon(){
			const obj = new this.$.$mol_icon_close();
			return obj;
		}
		param(){
			return "";
		}
		spread(next){
			if(next !== undefined) return next;
			return "";
		}
		spreads(){
			return {};
		}
		Spread(id){
			const obj = new this.$.$mol_view();
			return obj;
		}
		Spread_default(){
			return null;
		}
		spread_ids(){
			return [];
		}
		menu_filter_enabled(){
			return false;
		}
		spread_ids_filtered(){
			return [];
		}
		spread_current(){
			return null;
		}
		menu_tools(){
			return [];
		}
		addon_tools(){
			return [];
		}
		pages(){
			return [(this.Menu())];
		}
		Spread_close(){
			const obj = new this.$.$mol_link();
			(obj.arg) = () => ((this.spread_close_arg()));
			(obj.hint) = () => ((this.$.$mol_locale.text("$mol_book2_catalog_Spread_close_hint")));
			(obj.sub) = () => ([(this.Spread_close_icon())]);
			return obj;
		}
	};
	($mol_mem(($.$mol_book2_catalog.prototype), "menu_filter"));
	($mol_mem(($.$mol_book2_catalog.prototype), "Menu_filter"));
	($mol_mem(($.$mol_book2_catalog.prototype), "Menu_links_empty"));
	($mol_mem_key(($.$mol_book2_catalog.prototype), "Menu_link_title"));
	($mol_mem_key(($.$mol_book2_catalog.prototype), "Menu_link"));
	($mol_mem_key(($.$mol_book2_catalog.prototype), "Menu_item"));
	($mol_mem(($.$mol_book2_catalog.prototype), "Menu_links"));
	($mol_mem(($.$mol_book2_catalog.prototype), "Menu"));
	($mol_mem(($.$mol_book2_catalog.prototype), "Spread_close_icon"));
	($mol_mem(($.$mol_book2_catalog.prototype), "spread"));
	($mol_mem_key(($.$mol_book2_catalog.prototype), "Spread"));
	($mol_mem(($.$mol_book2_catalog.prototype), "Spread_close"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Variant of [mol_book2](../book2.view.ts) which draws menu in side bar on opens one of taken spreads.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_book2_catalog_demo
         */
        class $mol_book2_catalog extends $.$mol_book2_catalog {
            spread_current() {
                return this.spread() === '' ? this.Spread_default() : this.Spread(this.spread());
            }
            pages() {
                const spread = this.spread_current();
                return [
                    this.Menu(),
                    ...spread
                        ? spread instanceof $mol_book2
                            ? spread.pages_deep()
                            : [spread]
                        : [],
                ];
            }
            auto() {
                const spread = this.spread_current();
                if (spread instanceof $mol_book2)
                    spread.auto();
                return [];
            }
            spread_ids() {
                return Object.keys(this.spreads());
            }
            menu_body() {
                return [
                    ...this.menu_filter_enabled() ? [this.Menu_filter()] : [],
                    this.Menu_links(),
                ];
            }
            menu_filter_enabled() {
                return this.spread_ids().length >= 10;
            }
            menu_links() {
                return this.spread_ids_filtered()
                    .map(spread => this.Menu_item(spread));
            }
            spread_ids_filtered() {
                return this.spread_ids()
                    .filter($mol_match_text(this.menu_filter(), spread => [this.spread_title(spread)]));
            }
            Spread(id) {
                return this.spreads()[id];
            }
            Spread_default() {
                return this.spreads()[''];
            }
            spread(next) {
                return this.$.$mol_state_arg.value(this.param(), next) ?? '';
            }
            arg(spread) {
                return { [this.param()]: spread || null };
            }
            spread_close_arg() {
                return { [this.param()]: null };
            }
            spread_title(spread) {
                const page = this.Spread(spread);
                return page instanceof $mol_book2
                    && page.menu_title()
                    || page.title()
                    || spread;
            }
            spread_current_book() {
                const spread = this.spread_current();
                return spread instanceof $mol_book2 ? spread : null;
            }
            placeholders() {
                const spread_placeholders = this.spread_current_book()?.placeholders() ?? [];
                return spread_placeholders.length ? spread_placeholders : super.placeholders();
            }
        }
        __decorate([
            $mol_mem
        ], $mol_book2_catalog.prototype, "pages", null);
        __decorate([
            $mol_mem
        ], $mol_book2_catalog.prototype, "spread_ids", null);
        __decorate([
            $mol_mem
        ], $mol_book2_catalog.prototype, "menu_body", null);
        __decorate([
            $mol_mem
        ], $mol_book2_catalog.prototype, "menu_links", null);
        __decorate([
            $mol_mem
        ], $mol_book2_catalog.prototype, "spread_ids_filtered", null);
        __decorate([
            $mol_mem
        ], $mol_book2_catalog.prototype, "spread", null);
        __decorate([
            $mol_mem
        ], $mol_book2_catalog.prototype, "placeholders", null);
        $$.$mol_book2_catalog = $mol_book2_catalog;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($mol_book2_catalog, {
            Menu_filter: {
                flex: {
                    shrink: 0,
                    grow: 0,
                },
                alignSelf: 'stretch',
            },
            Menu_item: {
                align: {
                    items: 'flex-start',
                },
            },
            Menu_link: {
                flex: {
                    grow: 1,
                    shrink: 1,
                    wrap: 'wrap',
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_menu_link) = class $eve_menu_link extends ($.$mol_link) {
		colors(next){
			if(next !== undefined) return next;
			return "medium";
		}
		size(next){
			if(next !== undefined) return next;
			return "m";
		}
		selected(next){
			if(next !== undefined) return next;
			return null;
		}
	};
	($mol_mem(($.$eve_menu_link.prototype), "colors"));
	($mol_mem(($.$eve_menu_link.prototype), "size"));
	($mol_mem(($.$eve_menu_link.prototype), "selected"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Пункт меню навигации. Ссылка остаётся ссылкой (семантика, адрес и текущее
         * состояние берутся от мол-овской части), но облик — поверхности Eve: покой и
         * состояния роли читаются из токенов палитры, а не из мол-овских цветов.
         */
        class $eve_menu_link extends $.$eve_menu_link {
            colors(next) {
                return next ?? 'medium';
            }
            size(next) {
                return next ?? 'm';
            }
            /**
             * Выбранный пункт меню: явный канал, иначе — ссылка, чей адрес совпал
             * с состоянием страницы (текущий разворот каталога).
             */
            selected(next) {
                if (next !== undefined)
                    return next;
                return this.current();
            }
            attr() {
                return {
                    ...super.attr(),
                    eve_menu_link_color: this.colors(),
                    eve_menu_link_size: this.size(),
                    // Признак выбора общий для виджетов Eve, как в selection
                    eve_selected: this.selected(),
                };
            }
        }
        __decorate([
            $mol_mem
        ], $eve_menu_link.prototype, "colors", null);
        __decorate([
            $mol_mem
        ], $eve_menu_link.prototype, "size", null);
        __decorate([
            $mol_mem
        ], $eve_menu_link.prototype, "selected", null);
        $$.$eve_menu_link = $eve_menu_link;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { px } = $mol_style_unit;
        /** Покойный вид и состояния призрачной поверхности роли — токены палитры */
        const ghost = (color, state) => ({
            background: {
                color: var_token($eve_surface_get_token_surface(color, 'ghost', 'bg', state)),
            },
            color: var_token($eve_surface_get_token_surface(color, 'ghost', 'text', state)),
        });
        /** Роль пункта меню: ghost в покое, наведение и нажатие — состояния той же роли */
        const color_styles = (color) => ({
            ...ghost(color, 'enabled'),
            ':hover': ghost(color, 'hovered'),
            ':active': ghost(color, 'pressed'),
            // Фокус видимый: кольцо цветом чернил роли поверх отмывки наведения
            ':focus-visible': {
                ...ghost(color, 'hovered'),
                outline: {
                    width: px(2),
                    style: 'solid',
                    color: var_token($eve_surface_get_token_surface(color, 'ghost', 'text', 'hovered')),
                },
                outlineOffset: px(-2),
            },
        });
        /** Геометрия пункта меню — в шкале размеров поверхностей */
        const size_styles = (size) => ({
            minHeight: var_token(get_token_size(size, 'height')),
            padding: [0, var_token(get_token_size(size, 'padding'))],
            borderRadius: var_token(get_token_radius(size)),
            fontSize: var_token(get_token_size(size, 'font')),
        });
        // TODO: подпись выбранного пункта переедет на состояние выбранности поверхности
        // (токены ..._ghost_*_selected); пока выбор остаётся на состояниях роли: отмывка
        // нажатия даёт усиленную подсветку, чернила наведения — усиленный текст
        const selected_styles = (color) => ({
            ...ghost(color, 'pressed'),
            color: var_token($eve_surface_get_token_surface(color, 'ghost', 'text', 'hovered')),
        });
        const colors_map = (make) => Object.fromEntries($eve_surface.COLORS.map(color => [color, make(color)]));
        const sizes_map = (make) => Object.fromEntries($eve_surface.SIZES.map(size => [size, make(size)]));
        // Правило выбора идёт последним и держит приоритет над наведением: нажатие
        // сильнее выбора, выбор устойчив к наведению
        const selected_rule = (make) => ({
            fontWeight: '600',
            '@': { eve_menu_link_color: colors_map(make) },
        });
        $mol_style_define($eve_menu_link, {
            // Ссылка остаётся ссылкой, но её облик задают токены Eve, а не мол-овские цвета
            alignItems: 'center',
            textDecoration: 'none',
            transition: `all ${var_token(get_token_surface_property('transition_duration'))} ${var_token(get_token_surface_property('transition_easing'))}`,
            '@': {
                eve_menu_link_color: colors_map(color_styles),
                eve_menu_link_size: sizes_map(size_styles),
            },
            // Признак выбора общий для виджетов Eve, как в selection
            [$eve_selection_attr]: {
                true: {
                    ...selected_rule(selected_styles),
                    ':hover': selected_rule(selected_styles),
                    ':active': selected_rule(color => ghost(color, 'pressed')),
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_sb_menu_group) = class $eve_app_page_sb_menu_group extends ($.$eve_text) {
		title(){
			return "";
		}
		text_role(){
			return "caption";
		}
		content(){
			return (this.title());
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_sb_menu_group extends $.$eve_app_page_sb_menu_group {
        }
        $$.$eve_app_page_sb_menu_group = $eve_app_page_sb_menu_group;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Заголовок группы в боковом меню витрины («delimiter» навигации из TODO.md):
         * мелкий неакцентный текст — роль `caption`, приглушение через прозрачность,
         * верхний отступ отделяет группу от предыдущей. Брендовых значений нет:
         * размер/шрифт приходят из текстовой роли идентики.
         */
        $mol_style_define($.$eve_app_page_sb_menu_group, {
            opacity: .6,
            margin: {
                top: $mol_gap.block,
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_sb_catalog) = class $eve_app_page_sb_catalog extends ($.$mol_book2_catalog) {
		Placeholder(){
			return null;
		}
		menu_group_of(id){
			return "";
		}
		Menu(){
			const obj = new this.$.$eve_page();
			(obj.title) = () => ((this.menu_title()));
			(obj.tools) = () => ([...(this.menu_tools()), ...(this.addon_tools())]);
			(obj.Head) = () => (null);
			(obj.body) = () => ((this.menu_body()));
			(obj.foot) = () => ((this.menu_foot()));
			return obj;
		}
		Menu_link(id){
			const obj = new this.$.$eve_menu_link();
			(obj.arg) = () => ((this.menu_link_arg(id)));
			(obj.sub) = () => ((this.menu_link_content(id)));
			return obj;
		}
		Menu_group(id){
			const obj = new this.$.$eve_app_page_sb_menu_group();
			(obj.title) = () => ((this.menu_group_of(id)));
			return obj;
		}
	};
	($mol_mem(($.$eve_app_page_sb_catalog.prototype), "Menu"));
	($mol_mem_key(($.$eve_app_page_sb_catalog.prototype), "Menu_link"));
	($mol_mem_key(($.$eve_app_page_sb_catalog.prototype), "Menu_group"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Каталог витрины: боковое меню `$mol_book2_catalog` поверх страницы Eve.
         * Локальный патч для навигации: пункты разбиваются группами с мелкими
         * неакцентными заголовками (`menu_group_of*` → `Menu_group*`, «разделитель»
         * из TODO.md). При активном поисковом фильтре заголовки прячем: смешение
         * отфильтрованных групп путает больше, чем помогает.
         */
        class $eve_app_page_sb_catalog extends $.$eve_app_page_sb_catalog {
            /** Имя группы пункта: пусто — пункт без заголовка группы. */
            menu_group_of(id) {
                return '';
            }
            /** Заголовок группы перед первым пунктом своей группы. */
            Menu_group(id) {
                return super.Menu_group(id);
            }
            menu_links() {
                const ids = this.spread_ids_filtered();
                if (this.menu_filter())
                    return ids.map(id => this.Menu_item(id));
                const rows = [];
                let group = null;
                for (const id of ids) {
                    const title = this.menu_group_of(id);
                    if (title && title !== group)
                        rows.push(this.Menu_group(id));
                    group = title || group;
                    rows.push(this.Menu_item(id));
                }
                return rows;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_app_page_sb_catalog.prototype, "menu_links", null);
        $$.$eve_app_page_sb_catalog = $eve_app_page_sb_catalog;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Каркас страницы-каталога на поверхностях и токенах Eve: фон меню — уровень
         * поверхности, текст — наши текстовые токены, граница вокруг меню — отмывка
         * роли вместо мол-овской линии.
         */
        $mol_style_define($eve_app_page_sb_catalog, {
            // Разделители разворотов книги (мол-овские полосы-специи) красим в свои тона
            '--mol_theme_special': var_token($eve_surface_get_token_surface('primary', 'ghost', 'text', 'enabled')),
            Menu: {
                background: {
                    color: $eve_surface_get_token_surface_level_var('low'),
                },
                color: var_token($eve_surface_get_token_surface('medium', 'text', 'text', 'enabled')),
                boxShadow: `inset -1px 0 0 ${var_token($eve_surface_get_token_surface('medium', 'soft', 'bg', 'enabled'))}`,
                Body: {
                    background: {
                        color: $eve_surface_get_token_surface_level_var('low'),
                    },
                    boxShadow: 'none',
                    color: 'inherit',
                },
                Body_content: {
                    color: 'inherit',
                },
                Foot: {
                    background: {
                        color: 'transparent',
                    },
                    boxShadow: 'none',
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_surface) = class $eve_app_page_components_surface extends ($.$eve_app_page_sb_page) {
		Playground_live(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_surface");
			(obj.default_source) = () => ("Live_surface $eve_surface\n\tcolors \\primary\n\tvariant \\solid\n\tsize \\m\n\tstate? null\n\tinteractive? null\n\tsub /\n\t\t<= Live_label $eve_text\n\t\t\tcontent \\Surface\n");
			return obj;
		}
		Playground_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Playground");
			(obj.body) = () => ([(this.Playground_live())]);
			return obj;
		}
		showcase_groups(){
			return [];
		}
		Showcase_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Showcase");
			(obj.body) = () => ((this.showcase_groups()));
			return obj;
		}
		Surface_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("surface");
			(obj.spreads) = () => ({"playground": (this.Playground_page()), "showcase": (this.Showcase_page())});
			return obj;
		}
		group_title(id){
			return "";
		}
		Group_title(id){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = () => ("high");
			(obj.text_role) = () => ("body");
			(obj.content) = () => ((this.group_title(id)));
			return obj;
		}
		group_cells(id){
			return [];
		}
		Group_grid(id){
			const obj = new this.$.$eve_surface();
			(obj.sub) = () => ((this.group_cells(id)));
			return obj;
		}
		grid_header_text(id){
			return "";
		}
		grid_row_text(id){
			return "";
		}
		grid_cell_variant(id){
			return "";
		}
		grid_cell_color(id){
			return "";
		}
		grid_cell_state(id){
			return "";
		}
		grid_cell_selected(id){
			return false;
		}
		grid_cell_caption(id){
			return "";
		}
		Cell_caption(id){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = (next) => (null);
			(obj.text_role) = () => ("caption");
			(obj.content) = () => ((this.grid_cell_caption(id)));
			return obj;
		}
		title(){
			return "Surface";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Surface_catalog())];
		}
		Showcase_group(id){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.sub) = () => ([(this.Group_title(id)), (this.Group_grid(id))]);
			return obj;
		}
		Grid_empty(id){
			const obj = new this.$.$mol_view();
			return obj;
		}
		Grid_column_header(id){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = () => ("medium");
			(obj.text_role) = () => ("caption");
			(obj.content) = () => ((this.grid_header_text(id)));
			return obj;
		}
		Grid_row_header(id){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = () => ("medium");
			(obj.text_role) = () => ("caption");
			(obj.content) = () => ((this.grid_row_text(id)));
			return obj;
		}
		Grid_cell(id){
			const obj = new this.$.$eve_surface();
			(obj.variant) = () => ((this.grid_cell_variant(id)));
			(obj.colors) = () => ((this.grid_cell_color(id)));
			(obj.state) = () => ((this.grid_cell_state(id)));
			(obj.attr) = () => ({...(this.$.$eve_surface.prototype.attr.call(obj)), "eve_selected": (this.grid_cell_selected(id))});
			(obj.sub) = () => ([(this.Cell_caption(id))]);
			return obj;
		}
	};
	($mol_mem(($.$eve_app_page_components_surface.prototype), "Playground_live"));
	($mol_mem(($.$eve_app_page_components_surface.prototype), "Playground_page"));
	($mol_mem(($.$eve_app_page_components_surface.prototype), "Showcase_page"));
	($mol_mem(($.$eve_app_page_components_surface.prototype), "Surface_catalog"));
	($mol_mem_key(($.$eve_app_page_components_surface.prototype), "Group_title"));
	($mol_mem_key(($.$eve_app_page_components_surface.prototype), "Group_grid"));
	($mol_mem_key(($.$eve_app_page_components_surface.prototype), "Cell_caption"));
	($mol_mem_key(($.$eve_app_page_components_surface.prototype), "Showcase_group"));
	($mol_mem_key(($.$eve_app_page_components_surface.prototype), "Grid_empty"));
	($mol_mem_key(($.$eve_app_page_components_surface.prototype), "Grid_column_header"));
	($mol_mem_key(($.$eve_app_page_components_surface.prototype), "Grid_row_header"));
	($mol_mem_key(($.$eve_app_page_components_surface.prototype), "Grid_cell"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_surface extends $.$eve_app_page_components_surface {
            // Группы витрины: по лечению, как в референсе гипотезы.
            // plain — вариант text, «только контент»; levels — уровни поверхностей.
            showcase_group_defs() {
                return [
                    { title: 'solid', variant: 'solid', colors: $eve_surface.COLORS_BRAND },
                    { title: 'soft', variant: 'soft', colors: $eve_surface.COLORS_BRAND },
                    { title: 'outline', variant: 'outline', colors: $eve_surface.COLORS_BRAND },
                    { title: 'ghost', variant: 'ghost', colors: $eve_surface.COLORS_BRAND },
                    { title: 'plain', variant: 'text', colors: $eve_surface.COLORS_BRAND },
                    { title: 'levels', variant: 'solid', colors: $eve_surface.COLORS_SURFACE_LEVELS },
                ];
            }
            showcase_group_def(group) {
                return this.showcase_group_defs()[group];
            }
            showcase_groups() {
                return this.showcase_group_defs().map((_, group) => this.Showcase_group(group));
            }
            group_title(group) {
                return this.showcase_group_def(group).title;
            }
            // Сетка группы: пустая ячейка + заголовки состояний,
            // затем строки «цвет + все состояния этого вида»
            group_cells(group) {
                const def = this.showcase_group_def(group);
                const states = $eve_surface.STATE_MODIFIERS;
                const cells = [this.Grid_empty(group)];
                for (const state of states) {
                    cells.push(this.Grid_column_header(`${group}:${state}`));
                }
                for (const color of def.colors) {
                    cells.push(this.Grid_row_header(`${group}:${color}`));
                    for (const state of states) {
                        cells.push(this.Grid_cell(`${group}:${color}:${state}`));
                    }
                }
                return cells;
            }
            // Текст заголовка состояния
            grid_header_text(id) {
                return id.split(':')[1];
            }
            // Текст названия вида: «primary solid» и т.п.
            grid_row_text(id) {
                const [group, color] = id.split(':');
                const def = this.showcase_group_def(Number(group));
                return def.title === 'levels' ? color : `${color} ${def.title}`;
            }
            grid_cell_color(id) {
                return id.split(':')[1];
            }
            grid_cell_variant(id) {
                const group = Number(id.split(':')[0]);
                return this.showcase_group_def(group).variant;
            }
            // Выбор показывается атрибутом, остальные состояния форсятся каналом
            grid_cell_state(id) {
                const state = id.split(':')[2];
                return (state === 'selected' ? 'enabled' : state);
            }
            grid_cell_selected(id) {
                return id.split(':')[2] === 'selected';
            }
            grid_cell_caption(id) {
                const state = id.split(':')[2];
                return state === 'selected' ? 'sel' : state.slice(0, 3);
            }
        }
        __decorate([
            $mol_mem
        ], $eve_app_page_components_surface.prototype, "showcase_groups", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_surface.prototype, "group_title", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_surface.prototype, "group_cells", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_surface.prototype, "grid_header_text", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_surface.prototype, "grid_row_text", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_surface.prototype, "grid_cell_color", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_surface.prototype, "grid_cell_variant", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_surface.prototype, "grid_cell_state", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_surface.prototype, "grid_cell_selected", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_surface.prototype, "grid_cell_caption", null);
        $$.$eve_app_page_components_surface = $eve_app_page_components_surface;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem, px } = $mol_style_unit;
        $mol_style_define($eve_app_page_components_surface, {
            Showcase_group: {
                gap: $mol_gap.block,
            },
            Group_grid: {
                display: 'grid',
                gridTemplateColumns: `11rem repeat(${$eve_surface.STATE_MODIFIERS.length}, max-content)`,
                gap: [rem(0.5), rem(1.25)],
                alignItems: 'center',
                padding: $mol_gap.block,
            },
            Grid_empty: {
                background: { color: 'transparent' },
            },
            Grid_column_header: {
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: $mol_gap.block,
            },
            Grid_row_header: {
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                padding: $mol_gap.block,
            },
            Grid_cell: {
                minHeight: rem(3),
                minWidth: rem(5.5),
                display: 'grid',
                placeItems: 'center',
                padding: [rem(0.5), rem(1)],
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_button_inline) = class $eve_button_inline extends ($.$eve_button) {
		variant(next){
			if(next !== undefined) return next;
			return "ghost";
		}
		colors(next){
			if(next !== undefined) return next;
			return "primary";
		}
		size(next){
			if(next !== undefined) return next;
			return "s";
		}
		label(){
			return "";
		}
	};
	($mol_mem(($.$eve_button_inline.prototype), "variant"));
	($mol_mem(($.$eve_button_inline.prototype), "colors"));
	($mol_mem(($.$eve_button_inline.prototype), "size"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /** Compact ghost button for inline toolbars / text flows (inherits `$eve_button`). */
        class $eve_button_inline extends $.$eve_button_inline {
        }
        $$.$eve_button_inline = $eve_button_inline;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_button_inline, {
            display: 'inline-flex',
            verticalAlign: 'baseline',
            padding: rem(0),
            borderRadius: rem(0.25),
            minHeight: 0,
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_text) = class $eve_app_page_components_text extends ($.$eve_app_page_sb_page) {
		Playground_live(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_text");
			(obj.default_source) = () => ("Live_text $eve_text\n\tcolors \\medium\n\ttext_role \\body\n\ttext_align \\start\n\tfont_weight_override? null\n\tvariable_font false\n\tmodifiers /\n\t\t\\underline\n\tcontent \\The quick brown fox jumps over the lazy dog.\n");
			return obj;
		}
		Playground_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Playground");
			(obj.body) = () => ([(this.Playground_live())]);
			return obj;
		}
		H1(){
			const obj = new this.$.$eve_text();
			(obj.colors) = () => ("primary");
			(obj.text_role) = () => ("heading");
			(obj.content) = () => ("Heading role");
			return obj;
		}
		H2(){
			const obj = new this.$.$eve_text();
			(obj.text_role) = () => ("subheading");
			(obj.content) = () => ("Subheading role");
			return obj;
		}
		H_stack(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("row");
			(obj.gap) = () => ("1.5rem");
			(obj.wrap) = () => ("wrap");
			(obj.align_items) = () => ("flex-start");
			(obj.sub) = () => ([(this.H1()), (this.H2())]);
			return obj;
		}
		B_md(){
			const obj = new this.$.$eve_text();
			(obj.text_role) = () => ("body");
			(obj.content) = () => ("Body role — quick brown fox");
			return obj;
		}
		B_sm(){
			const obj = new this.$.$eve_text();
			(obj.text_role) = () => ("caption");
			(obj.content) = () => ("Caption role — quick brown fox");
			return obj;
		}
		Body_stack(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.gap) = () => ("0.5rem");
			(obj.sub) = () => ([(this.B_md()), (this.B_sm())]);
			return obj;
		}
		Scale_title(){
			const obj = new this.$.$eve_text();
			(obj.text_role) = () => ("subheading");
			(obj.content) = () => ("Brand scale (active identity catalog)");
			return obj;
		}
		style_variant(id){
			return "";
		}
		style_label(id){
			return "";
		}
		Style_row(id){
			const obj = new this.$.$eve_text();
			(obj.text_variant) = () => ((this.style_variant(id)));
			(obj.content) = () => ((this.style_label(id)));
			return obj;
		}
		style_rows(){
			return [(this.Style_row(id))];
		}
		Style_list(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.gap) = () => ("0.25rem");
			(obj.sub) = () => ((this.style_rows()));
			return obj;
		}
		Brand_scale(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.gap) = () => ("0.5rem");
			(obj.sub) = () => ([(this.Scale_title()), (this.Style_list())]);
			return obj;
		}
		Align_demo(){
			const obj = new this.$.$eve_text();
			(obj.colors) = () => ("high");
			(obj.text_role) = () => ("body");
			(obj.content) = () => ("Centered body (text_align)");
			return obj;
		}
		Weight_demo(){
			const obj = new this.$.$eve_text();
			(obj.text_role) = () => ("body");
			(obj.font_weight_override) = () => ("bold");
			(obj.content) = () => ("Bold override on body role");
			return obj;
		}
		Variable_hint(){
			const obj = new this.$.$eve_text();
			(obj.colors) = () => ("low");
			(obj.text_role) = () => ("caption");
			(obj.content) = () => ("Toggle variable_font in Playground for variable fonts (wght axis); static fonts ignore it.");
			return obj;
		}
		Mod_upper(){
			const obj = new this.$.$eve_text();
			(obj.text_role) = () => ("body");
			(obj.modifiers) = () => (["uppercase"]);
			(obj.content) = () => ("uppercase");
			return obj;
		}
		Mod_strike(){
			const obj = new this.$.$eve_text();
			(obj.text_role) = () => ("body");
			(obj.modifiers) = () => (["strikethrough"]);
			(obj.content) = () => ("strikethrough");
			return obj;
		}
		Mod_under(){
			const obj = new this.$.$eve_text();
			(obj.text_role) = () => ("body");
			(obj.modifiers) = () => (["underline"]);
			(obj.content) = () => ("underline");
			return obj;
		}
		Mod_combo(){
			const obj = new this.$.$eve_text();
			(obj.text_role) = () => ("body");
			(obj.modifiers) = () => (["underline", "strikethrough"]);
			(obj.content) = () => ("underline + strikethrough");
			return obj;
		}
		Modifiers_row(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("row");
			(obj.gap) = () => ("1rem");
			(obj.align_items) = () => ("center");
			(obj.wrap) = () => ("wrap");
			(obj.sub) = () => ([
				(this.Mod_upper()), 
				(this.Mod_strike()), 
				(this.Mod_under()), 
				(this.Mod_combo())
			]);
			return obj;
		}
		Demo_link(){
			const obj = new this.$.$eve_link();
			(obj.content) = () => ("Eve link (see Components → Link)");
			return obj;
		}
		Demo_btn(){
			const obj = new this.$.$eve_button_inline();
			(obj.label) = () => ("Button inline");
			return obj;
		}
		Interactive_row(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("row");
			(obj.gap) = () => ("1rem");
			(obj.align_items) = () => ("center");
			(obj.wrap) = () => ("wrap");
			(obj.sub) = () => ([(this.Demo_link()), (this.Demo_btn())]);
			return obj;
		}
		Samples(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.gap) = () => ("1rem");
			(obj.sub) = () => ([
				(this.H_stack()), 
				(this.Body_stack()), 
				(this.Brand_scale()), 
				(this.Align_demo()), 
				(this.Weight_demo()), 
				(this.Variable_hint()), 
				(this.Modifiers_row()), 
				(this.Interactive_row())
			]);
			return obj;
		}
		Samples_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Samples");
			(obj.body) = () => ([(this.Samples())]);
			return obj;
		}
		Text_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("text");
			(obj.spreads) = () => ({"playground": (this.Playground_page()), "samples": (this.Samples_page())});
			return obj;
		}
		title(){
			return "Text";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Text_catalog())];
		}
	};
	($mol_mem(($.$eve_app_page_components_text.prototype), "Playground_live"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Playground_page"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "H1"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "H2"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "H_stack"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "B_md"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "B_sm"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Body_stack"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Scale_title"));
	($mol_mem_key(($.$eve_app_page_components_text.prototype), "Style_row"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Style_list"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Brand_scale"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Align_demo"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Weight_demo"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Variable_hint"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Mod_upper"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Mod_strike"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Mod_under"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Mod_combo"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Modifiers_row"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Demo_link"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Demo_btn"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Interactive_row"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Samples"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Samples_page"));
	($mol_mem(($.$eve_app_page_components_text.prototype), "Text_catalog"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Витрина текста. Семантические образцы — по ролям (переносимы между
         * брендами); секция Brand scale динамически перечисляет КАТАЛОГ активной
         * идентики — имена стилей строго из её пака.
         */
        class $eve_app_page_components_text extends $.$eve_app_page_components_text {
            style_names() {
                return Object.keys($eve_identity_active().text_styles);
            }
            style_rows() {
                return this.style_names().map(name => this.Style_row(name));
            }
            style_variant(name) {
                return name;
            }
            style_label(name) {
                return name;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_app_page_components_text.prototype, "style_names", null);
        __decorate([
            $mol_mem
        ], $eve_app_page_components_text.prototype, "style_rows", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_text.prototype, "style_variant", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components_text.prototype, "style_label", null);
        $$.$eve_app_page_components_text = $eve_app_page_components_text;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_flex) = class $eve_app_page_components_flex extends ($.$eve_app_page_sb_page) {
		Playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_flex");
			(obj.default_source) = () => ("Live_flex $eve_flex\n\t- Edit values of Flex component\n\tjustify_content \\center\n\talign_items \\center\n\t- TODO: узнать как стилизовать .view.css.ts для этого компонента\n\tstyle *\n\t\twidth \\30%\n\t\theight \\30%\n\t\tposition \\relative\n\twrap \\wrap\n\tsub /\n\t\t<= Demo_item $eve_surface\n\t\t\tcolors \\medium\n\t\t\tstyle *\n\t\t\t\twidth \\10%\n\t\t\t\theight \\10%\n\t\t\t\tposition \\absolute\n");
			return obj;
		}
		title(){
			return "Flex";
		}
		body(){
			return [(this.Playground())];
		}
		Showcase_cell(id){
			const obj = new this.$.$eve_surface();
			(obj.colors) = () => ("lowest");
			return obj;
		}
	};
	($mol_mem(($.$eve_app_page_components_flex.prototype), "Playground"));
	($mol_mem_key(($.$eve_app_page_components_flex.prototype), "Showcase_cell"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_flex extends $.$eve_app_page_components_flex {
        }
        $$.$eve_app_page_components_flex = $eve_app_page_components_flex;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { vh } = $mol_style_unit;
        $mol_style_define($eve_app_page_components_flex, {});
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_icon_karate) = class $mol_icon_karate extends ($.$mol_icon) {
		path(){
			return "M19.8 2L11.6 8.7L10.39 7.66L14 5.58L9.41 1L8 2.41L10.74 5.15L5 8.46L3.81 12.75L6.27 17L8 16L5.97 12.5L6.32 11.18L9.5 13L10 22H12L12.5 12L21 3.4L19.8 2M5 3C6.11 3 7 3.9 7 5S6.11 7 5 7 3 6.11 3 5 3.9 3 5 3Z";
		}
	};


;
"use strict";


;
	($.$eve_app_page_components_button) = class $eve_app_page_components_button extends ($.$eve_app_page_sb_page) {
		Playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_button");
			(obj.default_source) = () => ("Live_button $eve_button\n\t- Edit values of Button component\n\tcolors \\primary\n\tvariant \\solid\n\tsize \\m\n\tlabel \\Click Me!\n\tsub /\n\t\t<= Icon $mol_icon_karate\n\t\t^\n");
			return obj;
		}
		Overview_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.body) = () => ([(this.Playground())]);
			return obj;
		}
		Inline_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_button_inline");
			(obj.default_source) = () => ("Live_button_inline $eve_button_inline\n\tcolors \\primary\n\tvariant \\ghost\n\tsize \\s\n\tlabel \\Action\n\tsub /\n\t\t^\n");
			return obj;
		}
		Inline_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Inline");
			(obj.body) = () => ([(this.Inline_playground())]);
			return obj;
		}
		Button_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("button");
			(obj.spreads) = () => ({"overview": (this.Overview_page()), "inline": (this.Inline_page())});
			return obj;
		}
		title(){
			return "Button";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Button_catalog())];
		}
	};
	($mol_mem(($.$eve_app_page_components_button.prototype), "Playground"));
	($mol_mem(($.$eve_app_page_components_button.prototype), "Overview_page"));
	($mol_mem(($.$eve_app_page_components_button.prototype), "Inline_playground"));
	($mol_mem(($.$eve_app_page_components_button.prototype), "Inline_page"));
	($mol_mem(($.$eve_app_page_components_button.prototype), "Button_catalog"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_button extends $.$eve_app_page_components_button {
        }
        $$.$eve_app_page_components_button = $eve_app_page_components_button;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($eve_app_page_components_button, {
        // Styles moved to playground
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_link) = class $eve_app_page_components_link extends ($.$eve_app_page_sb_page) {
		Playground_live(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_link");
			(obj.default_source) = () => ("Live_link $eve_link\n\tcontent \\Follow link\n\ttext_align \\start\n\tfont_weight_override? null\n\tvariable_font false\n");
			return obj;
		}
		title(){
			return "Link";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Playground_live())];
		}
	};
	($mol_mem(($.$eve_app_page_components_link.prototype), "Playground_live"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_link extends $.$eve_app_page_components_link {
        }
        $$.$eve_app_page_components_link = $eve_app_page_components_link;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_icon_check) = class $mol_icon_check extends ($.$mol_icon) {
		path(){
			return "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";
		}
	};


;
"use strict";


;
	($.$eve_checkbox) = class $eve_checkbox extends ($.$eve_button) {
		checked(next){
			if(next !== undefined) return next;
			return false;
		}
		aria_checked(){
			return "false";
		}
		aria_role(){
			return "checkbox";
		}
		event_click(next){
			if(next !== undefined) return next;
			return null;
		}
		Icon(){
			const obj = new this.$.$mol_icon_check();
			return obj;
		}
		indeterminate(next){
			if(next !== undefined) return next;
			return null;
		}
		disabled(next){
			if(next !== undefined) return next;
			return null;
		}
		colors(next){
			if(next !== undefined) return next;
			return "primary";
		}
		size(){
			return null;
		}
		click_toggle(next){
			if(next !== undefined) return next;
			return true;
		}
		attr(){
			return {
				...(super.attr()), 
				"mol_check_checked": (this.checked()), 
				"aria-checked": (this.aria_checked()), 
				"role": (this.aria_role())
			};
		}
		event(){
			return {...(super.event()), "click": (next) => (this.event_click(next))};
		}
		sub(){
			return [(this.Icon())];
		}
	};
	($mol_mem(($.$eve_checkbox.prototype), "checked"));
	($mol_mem(($.$eve_checkbox.prototype), "event_click"));
	($mol_mem(($.$eve_checkbox.prototype), "Icon"));
	($mol_mem(($.$eve_checkbox.prototype), "indeterminate"));
	($mol_mem(($.$eve_checkbox.prototype), "disabled"));
	($mol_mem(($.$eve_checkbox.prototype), "colors"));
	($mol_mem(($.$eve_checkbox.prototype), "click_toggle"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_checkbox extends $.$eve_checkbox {
            checked(next) {
                return next ?? false;
            }
            disabled(next) {
                return next ?? false;
            }
            indeterminate(next) {
                return next ?? false;
            }
            /**
             * When false, click does not toggle `checked` (parent drives state, e.g. checkbox group).
             */
            click_toggle(next) {
                return next ?? true;
            }
            variant() {
                return this.checked() ? 'solid' : 'outline';
            }
            event_click(next) {
                if (this.disabled()) {
                    next?.preventDefault();
                    return;
                }
                if (next?.defaultPrevented)
                    return;
                if (this.click_toggle())
                    this.checked(!this.checked());
                if (next)
                    next.preventDefault();
            }
            aria_checked() {
                if (this.indeterminate())
                    return 'mixed';
                return String(this.checked());
            }
        }
        __decorate([
            $mol_mem
        ], $eve_checkbox.prototype, "checked", null);
        __decorate([
            $mol_mem
        ], $eve_checkbox.prototype, "disabled", null);
        __decorate([
            $mol_mem
        ], $eve_checkbox.prototype, "indeterminate", null);
        __decorate([
            $mol_mem
        ], $eve_checkbox.prototype, "click_toggle", null);
        $$.$eve_checkbox = $eve_checkbox;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_checkbox, {
            // Override button defaults to make it square
            minHeight: rem(1),
            width: rem(1),
            height: rem(1),
            padding: 0,
            flex: {
                shrink: 0,
            },
            border: {
                radius: rem(0.25),
            },
            Icon: {
                // Icon is hidden by default
                visibility: 'hidden',
                opacity: 0,
                transition: 'opacity 0.15s ease, transform 0.2s ease',
                transform: 'translateY(-0.125rem)',
                width: rem(0.625),
                height: rem(0.625),
                // Color is inherited from eve_surface text color token
            },
            // Checked state: show icon with animation
            '[mol_check_checked]': {
                true: {
                    Icon: {
                        visibility: 'visible',
                        opacity: 1,
                        transform: 'translateY(0)',
                    },
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_checkbox_labelled) = class $eve_checkbox_labelled extends ($.$eve_button) {
		checked(next){
			if(next !== undefined) return next;
			return false;
		}
		disabled(next){
			if(next !== undefined) return next;
			return false;
		}
		indeterminate(next){
			if(next !== undefined) return next;
			return false;
		}
		Checkbox(){
			const obj = new this.$.$eve_checkbox();
			(obj.checked) = (next) => ((this.checked(next)));
			(obj.disabled) = (next) => ((this.disabled(next)));
			(obj.indeterminate) = (next) => ((this.indeterminate(next)));
			return obj;
		}
		label(){
			return "";
		}
		Label(){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = (next) => (null);
			(obj.text_role) = () => ("field_label");
			(obj.content) = () => ((this.label()));
			return obj;
		}
		variant(next){
			if(next !== undefined) return next;
			return "ghost";
		}
		size(next){
			if(next !== undefined) return next;
			return "m";
		}
		justify_content(next){
			if(next !== undefined) return next;
			return "flex-start";
		}
		sub(){
			return [(this.Checkbox()), (this.Label())];
		}
	};
	($mol_mem(($.$eve_checkbox_labelled.prototype), "checked"));
	($mol_mem(($.$eve_checkbox_labelled.prototype), "disabled"));
	($mol_mem(($.$eve_checkbox_labelled.prototype), "indeterminate"));
	($mol_mem(($.$eve_checkbox_labelled.prototype), "Checkbox"));
	($mol_mem(($.$eve_checkbox_labelled.prototype), "Label"));
	($mol_mem(($.$eve_checkbox_labelled.prototype), "variant"));
	($mol_mem(($.$eve_checkbox_labelled.prototype), "size"));
	($mol_mem(($.$eve_checkbox_labelled.prototype), "justify_content"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Checkbox with label - based on eve_button ghost variant
         * Checkbox size is fixed at 1rem, button size controls padding/spacing
         */
        class $eve_checkbox_labelled extends $.$eve_checkbox_labelled {
            dom_name() {
                return 'label';
            }
            click(event) {
                if (this.disabled()) {
                    event?.preventDefault();
                    return;
                }
            }
        }
        $$.$eve_checkbox_labelled = $eve_checkbox_labelled;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_selection_multiple) = class $eve_selection_multiple extends ($.$eve_collection) {
		options(){
			return {};
		}
		option_ids(){
			return [];
		}
		option_value(id){
			return "";
		}
		option_label(id){
			return "";
		}
		option_selected(id){
			return false;
		}
		option_disabled(id){
			return false;
		}
		option_indeterminate(id){
			return false;
		}
		option_click(id, next){
			if(next !== undefined) return next;
			return null;
		}
	};
	($mol_mem_key(($.$eve_selection_multiple.prototype), "option_click"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Multi-select option list: `selected()` holds chosen option ids (from `options()` keys).
         */
        class $eve_selection_multiple extends $.$eve_selection_multiple {
            options() {
                return {};
            }
            selected(next) {
                return next ? [...next] : [];
            }
            option_ids() {
                return Object.keys(this.options());
            }
            option_value(id) {
                return id;
            }
            option_label(id) {
                return this.options()[id] || id;
            }
            option_selected(id) {
                return this.selected().includes(id);
            }
            option_disabled(id) {
                return false;
            }
            option_indeterminate(id) {
                return false;
            }
            option_typeahead(id) {
                return this.option_label(id);
            }
            option_click(id, event) {
                if (!event)
                    return null;
                if (this.option_disabled(id))
                    return event;
                const cur = new Set(this.selected());
                if (cur.has(id))
                    cur.delete(id);
                else
                    cur.add(id);
                this.selected([...cur]);
                return event;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_selection_multiple.prototype, "selected", null);
        __decorate([
            $mol_mem
        ], $eve_selection_multiple.prototype, "option_ids", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_multiple.prototype, "option_value", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_multiple.prototype, "option_label", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_multiple.prototype, "option_selected", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_multiple.prototype, "option_disabled", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_multiple.prototype, "option_indeterminate", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_multiple.prototype, "option_typeahead", null);
        __decorate([
            $mol_mem_key
        ], $eve_selection_multiple.prototype, "option_click", null);
        $$.$eve_selection_multiple = $eve_selection_multiple;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_checkbox_group_labelled) = class $eve_checkbox_group_labelled extends ($.$eve_checkbox_labelled) {
		checked(next){
			if(next !== undefined) return next;
			return false;
		}
		disabled(next){
			if(next !== undefined) return next;
			return false;
		}
		indeterminate(next){
			if(next !== undefined) return next;
			return false;
		}
		option_click(next){
			if(next !== undefined) return next;
			return null;
		}
		Checkbox(){
			const obj = new this.$.$eve_checkbox();
			(obj.click_toggle) = (next) => (false);
			(obj.checked) = (next) => ((this.checked(next)));
			(obj.disabled) = (next) => ((this.disabled(next)));
			(obj.indeterminate) = (next) => ((this.indeterminate(next)));
			(obj.event_click) = (next) => ((this.option_click(next)));
			return obj;
		}
		label(){
			return "";
		}
		Label(){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = (next) => (null);
			(obj.text_role) = () => ("field_label");
			(obj.content) = () => ((this.label()));
			return obj;
		}
		sub(){
			return [(this.Checkbox()), (this.Label())];
		}
	};
	($mol_mem(($.$eve_checkbox_group_labelled.prototype), "checked"));
	($mol_mem(($.$eve_checkbox_group_labelled.prototype), "disabled"));
	($mol_mem(($.$eve_checkbox_group_labelled.prototype), "indeterminate"));
	($mol_mem(($.$eve_checkbox_group_labelled.prototype), "option_click"));
	($mol_mem(($.$eve_checkbox_group_labelled.prototype), "Checkbox"));
	($mol_mem(($.$eve_checkbox_group_labelled.prototype), "Label"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_checkbox_group_labelled extends $.$eve_checkbox_group_labelled {
        }
        $$.$eve_checkbox_group_labelled = $eve_checkbox_group_labelled;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_checkbox_group) = class $eve_checkbox_group extends ($.$eve_selection_multiple) {
		group_aria_label(next){
			if(next !== undefined) return next;
			return "Options";
		}
		Option(id){
			const obj = new this.$.$eve_checkbox_group_labelled();
			(obj.checked) = () => ((this.option_selected(id)));
			(obj.disabled) = () => ((this.option_disabled(id)));
			(obj.indeterminate) = () => ((this.option_indeterminate(id)));
			(obj.label) = () => ((this.option_label(id)));
			(obj.event_click) = (next) => ((this.option_click(id, next)));
			return obj;
		}
		Options(){
			return [(this.Option(id))];
		}
		Layout(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.sub) = () => ((this.Options()));
			return obj;
		}
		attr(){
			return {"role": "group", "aria-label": (this.group_aria_label())};
		}
		sub(){
			return [(this.Layout())];
		}
	};
	($mol_mem(($.$eve_checkbox_group.prototype), "group_aria_label"));
	($mol_mem_key(($.$eve_checkbox_group.prototype), "Option"));
	($mol_mem(($.$eve_checkbox_group.prototype), "Layout"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_checkbox_group extends $.$eve_checkbox_group {
            /** Доступное имя группы: данные, а не зашитая константа (может быть выставлено формой). */
            group_aria_label(next) {
                return next ?? 'Options';
            }
            Options() {
                return this.option_ids().map(id => this.Option(id));
            }
        }
        __decorate([
            $mol_mem
        ], $eve_checkbox_group.prototype, "group_aria_label", null);
        __decorate([
            $mol_mem
        ], $eve_checkbox_group.prototype, "Options", null);
        $$.$eve_checkbox_group = $eve_checkbox_group;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_checkbox) = class $eve_app_page_components_checkbox extends ($.$eve_app_page_sb_page) {
		Bare_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_checkbox");
			(obj.default_source) = () => ("Live_checkbox $eve_checkbox\n\tcolors \\primary\n\tchecked? true\n\tdisabled? false\n\tindeterminate? false\n");
			return obj;
		}
		Bare_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Bare");
			(obj.body) = () => ([(this.Bare_playground())]);
			return obj;
		}
		Labelled_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_checkbox_labelled");
			(obj.default_source) = () => ("Live_checkbox_labelled $eve_checkbox_labelled\n\t- Checkbox with label (based on eve_button ghost)\n\tsize? \\m\n\tchecked? true\n\tdisabled? false\n\tindeterminate? false\n\tlabel \\Accept terms and conditions\n");
			return obj;
		}
		Labelled_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Labelled");
			(obj.body) = () => ([(this.Labelled_playground())]);
			return obj;
		}
		Group_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_checkbox_group");
			(obj.default_source) = () => ("Live_checkbox_group $eve_checkbox_group\n\toptions *\n\t\ta \\First\n\t\tb \\Second\n\t\tc \\Third\n");
			return obj;
		}
		Group_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Checkbox Group");
			(obj.body) = () => ([(this.Group_playground())]);
			return obj;
		}
		Check_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("checkbox");
			(obj.spreads) = () => ({
				"bare": (this.Bare_page()), 
				"labelled": (this.Labelled_page()), 
				"group": (this.Group_page())
			});
			return obj;
		}
		title(){
			return "Checkbox";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Check_catalog())];
		}
	};
	($mol_mem(($.$eve_app_page_components_checkbox.prototype), "Bare_playground"));
	($mol_mem(($.$eve_app_page_components_checkbox.prototype), "Bare_page"));
	($mol_mem(($.$eve_app_page_components_checkbox.prototype), "Labelled_playground"));
	($mol_mem(($.$eve_app_page_components_checkbox.prototype), "Labelled_page"));
	($mol_mem(($.$eve_app_page_components_checkbox.prototype), "Group_playground"));
	($mol_mem(($.$eve_app_page_components_checkbox.prototype), "Group_page"));
	($mol_mem(($.$eve_app_page_components_checkbox.prototype), "Check_catalog"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_checkbox extends $.$eve_app_page_components_checkbox {
        }
        $$.$eve_app_page_components_checkbox = $eve_app_page_components_checkbox;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_radio) = class $eve_radio extends ($.$eve_button) {
		checked(next){
			if(next !== undefined) return next;
			return false;
		}
		aria_checked(){
			return "false";
		}
		aria_role(){
			return "radio";
		}
		event_click(next){
			if(next !== undefined) return next;
			return null;
		}
		dom_id(){
			return "";
		}
		name(){
			return "";
		}
		value(){
			return "";
		}
		input_checked(next){
			if(next !== undefined) return next;
			return false;
		}
		Input(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("input");
			(obj.attr) = () => ({
				"type": "radio", 
				"id": (this.dom_id()), 
				"name": (this.name()), 
				"value": (this.value()), 
				"checked": (this.input_checked()), 
				"tabindex": "-1"
			});
			return obj;
		}
		Disc(){
			const obj = new this.$.$eve_surface();
			(obj.colors) = (next) => ("primary");
			return obj;
		}
		disabled(next){
			if(next !== undefined) return next;
			return null;
		}
		colors(next){
			if(next !== undefined) return next;
			return "primary";
		}
		justify_content(next){
			if(next !== undefined) return next;
			return "center";
		}
		align_items(next){
			if(next !== undefined) return next;
			return "center";
		}
		size(next){
			if(next !== undefined) return next;
			return null;
		}
		attr(){
			return {
				...(super.attr()), 
				"mol_check_checked": (this.checked()), 
				"aria-checked": (this.aria_checked()), 
				"role": (this.aria_role())
			};
		}
		event(){
			return {...(super.event()), "click": (next) => (this.event_click(next))};
		}
		sub(){
			return [(this.Input()), (this.Disc())];
		}
	};
	($mol_mem(($.$eve_radio.prototype), "checked"));
	($mol_mem(($.$eve_radio.prototype), "event_click"));
	($mol_mem(($.$eve_radio.prototype), "input_checked"));
	($mol_mem(($.$eve_radio.prototype), "Input"));
	($mol_mem(($.$eve_radio.prototype), "Disc"));
	($mol_mem(($.$eve_radio.prototype), "disabled"));
	($mol_mem(($.$eve_radio.prototype), "colors"));
	($mol_mem(($.$eve_radio.prototype), "justify_content"));
	($mol_mem(($.$eve_radio.prototype), "align_items"));
	($mol_mem(($.$eve_radio.prototype), "size"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_radio extends $.$eve_radio {
            dom_id() {
                return `${this}:radio`;
            }
            checked(next) {
                return next ?? false;
            }
            input_checked() {
                return this.checked();
            }
            disabled(next) {
                return next ?? false;
            }
            variant() {
                return this.checked() ? 'solid' : 'outline';
            }
            event_click(next) {
                if (this.disabled()) {
                    next?.preventDefault();
                    return;
                }
                if (next?.defaultPrevented)
                    return;
                this.checked(true);
                if (next)
                    next.preventDefault();
            }
            aria_checked() {
                return String(this.checked());
            }
        }
        __decorate([
            $mol_mem
        ], $eve_radio.prototype, "dom_id", null);
        __decorate([
            $mol_mem
        ], $eve_radio.prototype, "checked", null);
        __decorate([
            $mol_mem
        ], $eve_radio.prototype, "input_checked", null);
        __decorate([
            $mol_mem
        ], $eve_radio.prototype, "disabled", null);
        $$.$eve_radio = $eve_radio;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_radio, {
            // Override button defaults to make it circular
            minHeight: rem(1),
            width: rem(1),
            height: rem(1),
            padding: 0,
            margin: 0,
            flex: {
                shrink: 0,
            },
            border: {
                radius: '50%', // Circular shape
            },
            position: 'relative',
            Input: {
                // Hide native input but keep it functional for accessibility
                position: 'absolute',
                opacity: 0,
                width: 0,
                height: 0,
                margin: 0,
                padding: 0,
                pointerEvents: 'none',
            },
            Disc: {
                // Inner disc indicator (hidden by default)
                border: {
                    radius: '50%',
                },
                background: {
                    color: $mol_theme.back,
                },
                opacity: 0,
                transition: 'opacity 0.15s ease, transform 0.2s ease',
                width: rem(0.375),
                height: rem(0.375),
            },
            // Checked state: show disc with animation
            '[mol_check_checked]': {
                true: {
                    Disc: {
                        opacity: 1,
                    },
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_radio_labelled) = class $eve_radio_labelled extends ($.$eve_button) {
		radio_id(){
			return "";
		}
		name(){
			return "";
		}
		value(){
			return "";
		}
		checked(next){
			if(next !== undefined) return next;
			return false;
		}
		disabled(next){
			if(next !== undefined) return next;
			return false;
		}
		Radio(){
			const obj = new this.$.$eve_radio();
			(obj.dom_id) = () => ((this.radio_id()));
			(obj.name) = () => ((this.name()));
			(obj.value) = () => ((this.value()));
			(obj.checked) = (next) => ((this.checked(next)));
			(obj.disabled) = (next) => ((this.disabled(next)));
			return obj;
		}
		label(){
			return "";
		}
		Label(){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = (next) => (null);
			(obj.text_role) = () => ("field_label");
			(obj.content) = () => ((this.label()));
			return obj;
		}
		variant(next){
			if(next !== undefined) return next;
			return "ghost";
		}
		size(next){
			if(next !== undefined) return next;
			return "m";
		}
		justify_content(next){
			if(next !== undefined) return next;
			return "flex-start";
		}
		attr(){
			return {...(super.attr()), "for": (this.radio_id())};
		}
		sub(){
			return [(this.Radio()), (this.Label())];
		}
	};
	($mol_mem(($.$eve_radio_labelled.prototype), "checked"));
	($mol_mem(($.$eve_radio_labelled.prototype), "disabled"));
	($mol_mem(($.$eve_radio_labelled.prototype), "Radio"));
	($mol_mem(($.$eve_radio_labelled.prototype), "Label"));
	($mol_mem(($.$eve_radio_labelled.prototype), "variant"));
	($mol_mem(($.$eve_radio_labelled.prototype), "size"));
	($mol_mem(($.$eve_radio_labelled.prototype), "justify_content"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Radio with label - based on eve_button ghost variant
         * Radio size is fixed at 1rem, button size controls padding/spacing
         * Uses native <label for="..."> to link with <input id="...">
         */
        class $eve_radio_labelled extends $.$eve_radio_labelled {
            dom_name() {
                return 'label';
            }
            radio_id() {
                return `${this}:radio`;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_radio_labelled.prototype, "radio_id", null);
        $$.$eve_radio_labelled = $eve_radio_labelled;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_radio_labelled, {
            justifyContent: 'flex-start',
            gap: rem(0.5),
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_radio_group) = class $eve_radio_group extends ($.$eve_selection_single) {
		group_name(){
			return "";
		}
		Option(id){
			const obj = new this.$.$eve_radio_labelled();
			(obj.name) = () => ((this.group_name()));
			(obj.value) = () => ((this.option_value(id)));
			(obj.checked) = () => ((this.option_selected(id)));
			(obj.label) = () => ((this.option_label(id)));
			(obj.event_click) = (next) => ((this.option_click(id, next)));
			return obj;
		}
		Options(){
			return [(this.Option(id))];
		}
		Layout(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.sub) = () => ((this.Options()));
			return obj;
		}
		name(){
			return (this.group_name());
		}
		attr(){
			return {...(super.attr()), "role": "radiogroup"};
		}
		event(){
			return {...(super.event()), "keydown": null};
		}
		sub(){
			return [(this.Layout())];
		}
	};
	($mol_mem_key(($.$eve_radio_group.prototype), "Option"));
	($mol_mem(($.$eve_radio_group.prototype), "Layout"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_radio_group extends $.$eve_radio_group {
            /** Имя группы: данные, а не зашитая производная (форма задаёт своё имя радиогруппы). */
            group_name(next) {
                return next ?? `${this}.${this.value()}`;
            }
            Options() {
                return this.option_ids().map(id => this.Option(id));
            }
        }
        __decorate([
            $mol_mem
        ], $eve_radio_group.prototype, "group_name", null);
        __decorate([
            $mol_mem
        ], $eve_radio_group.prototype, "Options", null);
        $$.$eve_radio_group = $eve_radio_group;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_radio) = class $eve_app_page_components_radio extends ($.$eve_app_page_sb_page) {
		Bare_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_radio");
			(obj.default_source) = () => ("Live_radio $eve_radio\n\tcolors \\primary\n\tchecked? true\n\tdisabled? false\n");
			return obj;
		}
		Bare_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Bare");
			(obj.body) = () => ([(this.Bare_playground())]);
			return obj;
		}
		Labelled_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_radio_labelled");
			(obj.default_source) = () => ("Live_radio_labelled $eve_radio_labelled\n\t- Radio with label (based on eve_button ghost)\n\tsize? \\m\n\tchecked? true\n\tdisabled? false\n\tlabel \\Select this option\n");
			return obj;
		}
		Labelled_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Labelled");
			(obj.body) = () => ([(this.Labelled_playground())]);
			return obj;
		}
		Group_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_radio_group");
			(obj.default_source) = () => ("Live_radio_group $eve_radio_group\n\toptions *\n\t\toption1 \\First Option\n\t\toption2 \\Second Option\n\t\toption3 \\Third Option\n\tvalue? \\option1\n");
			return obj;
		}
		Group_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Radio Group");
			(obj.body) = () => ([(this.Group_playground())]);
			return obj;
		}
		Radio_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("radio");
			(obj.spreads) = () => ({
				"bare": (this.Bare_page()), 
				"labelled": (this.Labelled_page()), 
				"group": (this.Group_page())
			});
			return obj;
		}
		title(){
			return "Radio";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Radio_catalog())];
		}
	};
	($mol_mem(($.$eve_app_page_components_radio.prototype), "Bare_playground"));
	($mol_mem(($.$eve_app_page_components_radio.prototype), "Bare_page"));
	($mol_mem(($.$eve_app_page_components_radio.prototype), "Labelled_playground"));
	($mol_mem(($.$eve_app_page_components_radio.prototype), "Labelled_page"));
	($mol_mem(($.$eve_app_page_components_radio.prototype), "Group_playground"));
	($mol_mem(($.$eve_app_page_components_radio.prototype), "Group_page"));
	($mol_mem(($.$eve_app_page_components_radio.prototype), "Radio_catalog"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_radio extends $.$eve_app_page_components_radio {
        }
        $$.$eve_app_page_components_radio = $eve_app_page_components_radio;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_field) = class $eve_field extends ($.$eve_surface) {
		label_for(){
			return null;
		}
		label(next){
			if(next !== undefined) return next;
			return "";
		}
		Label(){
			const obj = new this.$.$eve_field_label();
			(obj.attr) = () => ({...(this.$.$eve_field_label.prototype.attr.call(obj)), "for": (this.label_for())});
			(obj.sub) = () => ([(this.label())]);
			return obj;
		}
		describedby(){
			return null;
		}
		aria_invalid(){
			return null;
		}
		required_attr(){
			return null;
		}
		disabled_attr(){
			return null;
		}
		Contract(){
			const obj = new this.$.$eve_field_contract();
			(obj.Sub) = () => ((this.control()));
			(obj.attr) = () => ({
				...(this.$.$eve_field_contract.prototype.attr.call(obj)), 
				"aria-describedby": (this.describedby()), 
				"aria-invalid": (this.aria_invalid()), 
				"aria-required": (this.required_attr()), 
				"aria-disabled": (this.disabled_attr())
			});
			return obj;
		}
		content(){
			return [(this.Contract())];
		}
		Body(){
			const obj = new this.$.$eve_field_body();
			(obj.sub) = () => ((this.content()));
			return obj;
		}
		descr(next){
			if(next !== undefined) return next;
			return "";
		}
		Descr(){
			const obj = new this.$.$eve_field_descr();
			(obj.sub) = () => ([(this.descr())]);
			return obj;
		}
		error_shown(){
			return "";
		}
		Error(){
			const obj = new this.$.$eve_field_error();
			(obj.sub) = () => ([(this.error_shown())]);
			return obj;
		}
		dom_name(){
			return "div";
		}
		error(next){
			if(next !== undefined) return next;
			return "";
		}
		error_visible(next){
			if(next !== undefined) return next;
			return false;
		}
		required(next){
			if(next !== undefined) return next;
			return false;
		}
		disabled(next){
			if(next !== undefined) return next;
			return false;
		}
		control(){
			return null;
		}
		sub(){
			return [
				(this.Label()), 
				(this.Body()), 
				(this.Descr()), 
				(this.Error())
			];
		}
	};
	($mol_mem(($.$eve_field.prototype), "label"));
	($mol_mem(($.$eve_field.prototype), "Label"));
	($mol_mem(($.$eve_field.prototype), "Contract"));
	($mol_mem(($.$eve_field.prototype), "Body"));
	($mol_mem(($.$eve_field.prototype), "descr"));
	($mol_mem(($.$eve_field.prototype), "Descr"));
	($mol_mem(($.$eve_field.prototype), "Error"));
	($mol_mem(($.$eve_field.prototype), "error"));
	($mol_mem(($.$eve_field.prototype), "error_visible"));
	($mol_mem(($.$eve_field.prototype), "required"));
	($mol_mem(($.$eve_field.prototype), "disabled"));
	($.$eve_field_label) = class $eve_field_label extends ($.$mol_view) {
		dom_name(){
			return "label";
		}
	};
	($.$eve_field_body) = class $eve_field_body extends ($.$eve_surface) {};
	($.$eve_field_descr) = class $eve_field_descr extends ($.$mol_view) {};
	($.$eve_field_error) = class $eve_field_error extends ($.$mol_view) {};
	($.$eve_field_contract) = class $eve_field_contract extends ($.$mol_ghost) {};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Field contract (Ariakit Form/Field, Reka Field): label ↔ control link,
         * `aria-describedby` for description + error, `aria-invalid` only for a
         * visible error, `required?` and `disabled?` as plain channels.
         *
         * Contract attributes reach the control node through the `$eve_field_contract`
         * ghost (a `$mol_ghost` mixin over `control()`), so widgets consume the
         * contract by just binding their control: `control <= Edit $mol_string`.
         */
        class $eve_field extends $.$eve_field {
            /** Empty control placeholder so the contract works without a widget. */
            control() {
                return new this.$.$mol_view();
            }
            /** Error text shown (and announced) only when the error is visible. */
            error_shown() {
                const error = this.error();
                return this.error_visible() && error ? error : '';
            }
            /** `for` of the label points to the real DOM id of the control. */
            label_for() {
                const control = this.control();
                return control?.dom_id() ?? null;
            }
            /** Ids of visible description and error nodes. */
            describedby() {
                const ids = [];
                if (this.descr())
                    ids.push(this.Descr().dom_id());
                if (this.error_shown())
                    ids.push(this.Error().dom_id());
                return ids.length ? ids.join(' ') : null;
            }
            aria_invalid() {
                return this.error_shown() ? 'true' : null;
            }
            required_attr() {
                return this.required() ? 'true' : null;
            }
            disabled_attr() {
                return this.disabled() ? 'true' : null;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_field.prototype, "control", null);
        $$.$eve_field = $eve_field;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_input) = class $eve_input extends ($.$eve_field) {
		Edit(){
			const obj = new this.$.$mol_string();
			(obj.value) = (next) => ((this.value(next)));
			(obj.hint) = () => ((this.hint()));
			(obj.type) = () => ((this.type()));
			(obj.keyboard) = () => ((this.keyboard()));
			(obj.length_max) = () => ((this.length_max()));
			(obj.field) = () => ({
				...(this.$.$mol_string.prototype.field.call(obj)), 
				"disabled": (this.disabled()), 
				"readOnly": (this.readonly())
			});
			return obj;
		}
		clear_enabled(){
			return false;
		}
		value(next){
			if(next !== undefined) return next;
			return "";
		}
		hint(next){
			if(next !== undefined) return next;
			return "";
		}
		clearable(next){
			if(next !== undefined) return next;
			return false;
		}
		readonly(next){
			if(next !== undefined) return next;
			return false;
		}
		length_max(next){
			if(next !== undefined) return next;
			return +Infinity;
		}
		type(next){
			if(next !== undefined) return next;
			return "text";
		}
		keyboard(next){
			if(next !== undefined) return next;
			return "text";
		}
		clear(next){
			if(next !== undefined) return next;
			return null;
		}
		control(){
			return (this.Edit());
		}
		Clear(){
			const obj = new this.$.$eve_button();
			(obj.size) = () => ("xs");
			(obj.variant) = () => ("ghost");
			(obj.colors) = () => (null);
			(obj.label) = () => ("×");
			(obj.hint) = () => ((this.$.$mol_locale.text("$eve_input_Clear_hint")));
			(obj.enabled) = () => ((this.clear_enabled()));
			(obj.click) = (next) => ((this.clear(next)));
			return obj;
		}
	};
	($mol_mem(($.$eve_input.prototype), "Edit"));
	($mol_mem(($.$eve_input.prototype), "value"));
	($mol_mem(($.$eve_input.prototype), "hint"));
	($mol_mem(($.$eve_input.prototype), "clearable"));
	($mol_mem(($.$eve_input.prototype), "readonly"));
	($mol_mem(($.$eve_input.prototype), "length_max"));
	($mol_mem(($.$eve_input.prototype), "type"));
	($mol_mem(($.$eve_input.prototype), "keyboard"));
	($mol_mem(($.$eve_input.prototype), "clear"));
	($mol_mem(($.$eve_input.prototype), "Clear"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Text input: thin stock `$mol_string` control wrapped into the `$eve_field`
         * contract (label/descr/error) and `$eve_surface` material. Ant Design Input
         * parity: value round trip via `value?`, allowClear (`clearable?` + `clear?event`),
         * maxlength (`length_max?`), placeholder (`hint?`), `disabled?` and `readonly?`.
         */
        class $eve_input extends $.$eve_input {
            /** Clear affordance only for non-empty, editable, clearable inputs. */
            clear_enabled() {
                return this.clearable() && !this.disabled() && !this.readonly() && this.value() !== '';
            }
            content() {
                return [
                    ...super.content(),
                    ...(this.clear_enabled() ? [this.Clear()] : []),
                ];
            }
            /** `clear?event` is an event channel: preventDefault keeps the value. */
            clear(next) {
                if (!next)
                    return null;
                if (next.defaultPrevented)
                    return next;
                this.value('');
                next.preventDefault();
                return next;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_input.prototype, "content", null);
        $$.$eve_input = $eve_input;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_input_logical_switch) = class $eve_input_logical_switch extends ($.$eve_button) {
		switch_colors(){
			return "primary";
		}
		switch_direction(){
			return "row";
		}
		checked(next){
			if(next !== undefined) return next;
			return false;
		}
		aria_checked(){
			return "false";
		}
		aria_role(){
			return "switch";
		}
		event_click(next){
			if(next !== undefined) return next;
			return null;
		}
		Slider(){
			const obj = new this.$.$eve_surface();
			return obj;
		}
		disabled(next){
			if(next !== undefined) return next;
			return null;
		}
		size(){
			return null;
		}
		colors(){
			return (this.switch_colors());
		}
		direction(){
			return (this.switch_direction());
		}
		align_items(){
			return "center";
		}
		justify_content(){
			return "flex-start";
		}
		attr(){
			return {
				...(super.attr()), 
				"mol_check_checked": (this.checked()), 
				"aria-checked": (this.aria_checked()), 
				"role": (this.aria_role()), 
				"type": "checkbox"
			};
		}
		event(){
			return {...(super.event()), "click": (next) => (this.event_click(next))};
		}
		sub(){
			return [(this.Slider())];
		}
	};
	($mol_mem(($.$eve_input_logical_switch.prototype), "checked"));
	($mol_mem(($.$eve_input_logical_switch.prototype), "event_click"));
	($mol_mem(($.$eve_input_logical_switch.prototype), "Slider"));
	($mol_mem(($.$eve_input_logical_switch.prototype), "disabled"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Switch control - based on eve_button
         * Uses eve_surface token system for consistent styling
         *
         * Fixed size: 2rem × 1rem (slider 0.75rem)
         * Uses variant system: outline (unchecked) → solid (checked)
         * Uses flex direction: row (unchecked) → row-reverse (checked)
         *
         * For labeled version use $eve_input_logical_switch_labelled
         */
        class $eve_input_logical_switch extends $.$eve_input_logical_switch {
            dom_name() {
                return 'button';
            }
            variant() {
                return this.checked() ? 'solid' : 'outline';
            }
            direction(next) {
                return this.checked() ? 'row-reverse' : 'row';
            }
            switch_colors(next) {
                return this.checked() ? 'primary' : 'low';
            }
            checked(next) {
                return next ?? false;
            }
            disabled(next) {
                return next ?? false;
            }
            event_click(next) {
                if (this.disabled()) {
                    next?.preventDefault();
                    return;
                }
                if (next?.defaultPrevented)
                    return;
                this.checked(!this.checked());
                if (next)
                    next.preventDefault();
            }
            aria_checked() {
                return String(this.checked());
            }
        }
        __decorate([
            $mol_mem
        ], $eve_input_logical_switch.prototype, "variant", null);
        __decorate([
            $mol_mem
        ], $eve_input_logical_switch.prototype, "direction", null);
        __decorate([
            $mol_mem
        ], $eve_input_logical_switch.prototype, "switch_colors", null);
        __decorate([
            $mol_mem
        ], $eve_input_logical_switch.prototype, "checked", null);
        __decorate([
            $mol_mem
        ], $eve_input_logical_switch.prototype, "disabled", null);
        $$.$eve_input_logical_switch = $eve_input_logical_switch;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_input_logical_switch, {
            boxSizing: 'border-box',
            // Fixed size switch: 2rem × 1rem
            minHeight: rem(1),
            width: rem(2),
            height: rem(1),
            padding: rem(0.125),
            flex: { shrink: 0 },
            border: { radius: rem(0.5) },
            // transition: 'all 0.5s ease',
            // Slider (inner circle)
            Slider: {
                background: { color: 'currentColor' },
                border: { radius: '50%' },
                // Animation for smooth movement
                // transition: 'all 0.5s ease',
                // Size
                width: rem(0.75),
                height: rem(0.75),
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_switch) = class $eve_switch extends ($.$eve_input_logical_switch) {};


;
	($.$eve_input_logical_switch_labelled) = class $eve_input_logical_switch_labelled extends ($.$eve_button) {
		checked(next){
			if(next !== undefined) return next;
			return false;
		}
		disabled(next){
			if(next !== undefined) return next;
			return false;
		}
		Switch(){
			const obj = new this.$.$eve_input_logical_switch();
			(obj.checked) = (next) => ((this.checked(next)));
			(obj.disabled) = (next) => ((this.disabled(next)));
			return obj;
		}
		variant(next){
			if(next !== undefined) return next;
			return "ghost";
		}
		size(next){
			if(next !== undefined) return next;
			return "m";
		}
		justify_content(next){
			if(next !== undefined) return next;
			return "flex-start";
		}
		sub(){
			return [(this.Switch()), (this.Label())];
		}
	};
	($mol_mem(($.$eve_input_logical_switch_labelled.prototype), "checked"));
	($mol_mem(($.$eve_input_logical_switch_labelled.prototype), "disabled"));
	($mol_mem(($.$eve_input_logical_switch_labelled.prototype), "Switch"));
	($mol_mem(($.$eve_input_logical_switch_labelled.prototype), "variant"));
	($mol_mem(($.$eve_input_logical_switch_labelled.prototype), "size"));
	($mol_mem(($.$eve_input_logical_switch_labelled.prototype), "justify_content"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Switch with label - based on eve_button with ghost variant
         * Inherits size system from eve_surface through eve_button
         *
         * Props:
         * - size: from eve_surface (xs, s, m, l, xl) - affects button height and label
         * - checked: boolean
         * - disabled: boolean
         * - label: string (button label text)
         *
         * Note: Switch itself has fixed 2rem × 1rem size
         */
        class $eve_input_logical_switch_labelled extends $.$eve_input_logical_switch_labelled {
            dom_name() {
                return 'label';
            }
        }
        $$.$eve_input_logical_switch_labelled = $eve_input_logical_switch_labelled;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_input_logical_switch_labelled, {
            justifyContent: 'flex-start',
            gap: rem(0.5),
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";


;
	($.$eve_switch_labelled) = class $eve_switch_labelled extends ($.$eve_input_logical_switch_labelled) {};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Switch with label - combines switch control with text label
         * Based on eve_flex for proper layout
         * Inherits size from eve_surface
         *
         * Props:
         * - size: 's' | 'm' | 'l' (from eve_surface)
         * - checked: boolean
         * - disabled: boolean
         * - title: string (label text)
         */
        class $eve_switch_labelled extends $.$eve_switch_labelled {
            dom_name() {
                return 'label';
            }
            event_click(next) {
                if (this.disabled()) {
                    next?.preventDefault();
                    return;
                }
                // Click is handled by the switch itself
            }
        }
        $$.$eve_switch_labelled = $eve_switch_labelled;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($eve_switch_labelled, {
            cursor: 'pointer',
            userSelect: 'none',
            Label: {
                cursor: 'pointer',
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_switch) = class $eve_app_page_components_switch extends ($.$eve_app_page_sb_page) {
		Bare_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_switch");
			(obj.default_source) = () => ("Live_switch $eve_switch\n\tchecked? true\n\tdisabled? false\n");
			return obj;
		}
		Bare_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Bare");
			(obj.body) = () => ([(this.Bare_playground())]);
			return obj;
		}
		Labelled_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_switch_labelled");
			(obj.default_source) = () => ("Live_switch_labelled $eve_switch_labelled\n\tsize? \\m\n\tchecked? true\n\tdisabled? false\n\tlabel \\Enable notifications\n");
			return obj;
		}
		Labelled_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Labelled");
			(obj.body) = () => ([(this.Labelled_playground())]);
			return obj;
		}
		Switch_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("switch");
			(obj.spreads) = () => ({"bare": (this.Bare_page()), "labelled": (this.Labelled_page())});
			return obj;
		}
		title(){
			return "Switch";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Switch_catalog())];
		}
	};
	($mol_mem(($.$eve_app_page_components_switch.prototype), "Bare_playground"));
	($mol_mem(($.$eve_app_page_components_switch.prototype), "Bare_page"));
	($mol_mem(($.$eve_app_page_components_switch.prototype), "Labelled_playground"));
	($mol_mem(($.$eve_app_page_components_switch.prototype), "Labelled_page"));
	($mol_mem(($.$eve_app_page_components_switch.prototype), "Switch_catalog"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_switch extends $.$eve_app_page_components_switch {
        }
        $$.$eve_app_page_components_switch = $eve_app_page_components_switch;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_tab) = class $eve_app_page_components_tab extends ($.$eve_app_page_sb_page) {
		Group_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_tab_group");
			(obj.default_source) = () => ("Live_tab_group $eve_tab_group\n\toptions *\n\t\thome \\Home\n\t\tprofile \\Profile\n\t\tsettings \\Settings\n\t\tabout \\About\n\tvalue? \\home\n");
			return obj;
		}
		Group_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Tab Group");
			(obj.body) = () => ([(this.Group_playground())]);
			return obj;
		}
		Single_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_tab");
			(obj.default_source) = () => ("Live_tab $eve_tab\n\tlabel \\Tab Label\n\tchecked? true\n");
			return obj;
		}
		Single_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Single Tab");
			(obj.body) = () => ([(this.Single_playground())]);
			return obj;
		}
		Tab_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("tab_variant");
			(obj.spreads) = () => ({"group": (this.Group_page()), "single": (this.Single_page())});
			return obj;
		}
		title(){
			return "Tabs";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Tab_catalog())];
		}
	};
	($mol_mem(($.$eve_app_page_components_tab.prototype), "Group_playground"));
	($mol_mem(($.$eve_app_page_components_tab.prototype), "Group_page"));
	($mol_mem(($.$eve_app_page_components_tab.prototype), "Single_playground"));
	($mol_mem(($.$eve_app_page_components_tab.prototype), "Single_page"));
	($mol_mem(($.$eve_app_page_components_tab.prototype), "Tab_catalog"));


;
"use strict";


;
	($.$eve_segmented_option) = class $eve_segmented_option extends ($.$eve_button) {
		selected(){
			return false;
		}
		aria_checked(){
			return "false";
		}
		variant(next){
			if(next !== undefined) return next;
			return "text";
		}
		size(next){
			if(next !== undefined) return next;
			return "s";
		}
		label_text_role(){
			return "option_text";
		}
		label(){
			return "";
		}
		attr(){
			return {
				...(super.attr()), 
				"eve_selected": (this.selected()), 
				"aria-checked": (this.aria_checked()), 
				"role": "radio"
			};
		}
	};
	($mol_mem(($.$eve_segmented_option.prototype), "variant"));
	($mol_mem(($.$eve_segmented_option.prototype), "size"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_segmented_option extends $.$eve_segmented_option {
            aria_checked() {
                return String(this.selected());
            }
        }
        $$.$eve_segmented_option = $eve_segmented_option;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_segmented_option, {
            position: 'relative',
            zIndex: 1,
            padding: {
                top: rem(0.375),
                bottom: rem(0.375),
                left: rem(0.75),
                right: rem(0.75),
            },
            borderRadius: rem(0.375),
            cursor: 'pointer',
            userSelect: 'none',
            textAlign: 'center',
            transition: 'none', // Disable transitions for instant color change
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_segmented) = class $eve_segmented extends ($.$eve_selection_single) {
		substrate_variant(){
			return "solid";
		}
		substrate_color(){
			return "low";
		}
		plate_color(){
			return "lowest";
		}
		plate_variant(){
			return "solid";
		}
		Plate(){
			const obj = new this.$.$eve_surface();
			(obj.interactive) = (next) => (false);
			(obj.colors) = () => ((this.plate_color()));
			(obj.variant) = () => ((this.plate_variant()));
			(obj.style) = () => ({"width": (this.plate_width()), "insetInlineStart": (this.plate_inset_start())});
			return obj;
		}
		option_variant(){
			return "text";
		}
		option_color(){
			return "text";
		}
		option_label_text_role(){
			return "option_text";
		}
		Segment(id){
			const obj = new this.$.$eve_segmented_option();
			(obj.variant) = () => ((this.option_variant()));
			(obj.colors) = () => ((this.option_color()));
			(obj.label_text_role) = () => ((this.option_label_text_role()));
			(obj.selected) = () => ((this.option_selected(id)));
			(obj.label) = () => ((this.option_label(id)));
			(obj.tab_index) = () => ((this.option_tab_index(id)));
			(obj.event_click) = (next) => ((this.option_click(id, next)));
			return obj;
		}
		segments(){
			return [(this.Segment(id))];
		}
		Options_container(){
			const obj = new this.$.$eve_flex();
			(obj.sub) = () => ([(this.Plate()), ...(this.segments())]);
			return obj;
		}
		variant(){
			return (this.substrate_variant());
		}
		colors(){
			return (this.substrate_color());
		}
		size(next){
			if(next !== undefined) return next;
			return "m";
		}
		orientation(next){
			if(next !== undefined) return next;
			return "horizontal";
		}
		focus_select(next){
			if(next !== undefined) return next;
			return true;
		}
		plate_width(next){
			if(next !== undefined) return next;
			return "";
		}
		plate_inset_start(next){
			if(next !== undefined) return next;
			return "";
		}
		plate_border_radius(next){
			if(next !== undefined) return next;
			return "";
		}
		attr(){
			return {...(super.attr()), "role": "radiogroup"};
		}
		sub(){
			return [(this.Options_container())];
		}
	};
	($mol_mem(($.$eve_segmented.prototype), "Plate"));
	($mol_mem_key(($.$eve_segmented.prototype), "Segment"));
	($mol_mem(($.$eve_segmented.prototype), "Options_container"));
	($mol_mem(($.$eve_segmented.prototype), "size"));
	($mol_mem(($.$eve_segmented.prototype), "orientation"));
	($mol_mem(($.$eve_segmented.prototype), "focus_select"));
	($mol_mem(($.$eve_segmented.prototype), "plate_width"));
	($mol_mem(($.$eve_segmented.prototype), "plate_inset_start"));
	($mol_mem(($.$eve_segmented.prototype), "plate_border_radius"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Сегментированный контрол с агрегирующей «пробой»: подложка, опции и
         * плашка получают рецептуры из component bindings активной идентики
         * ($eve_identity_part), а не зашиты литералами. Мнение unstyled-ядра —
         * $eve_identity_part_defaults.segmented, бренд с собственными наборами
         * (как Wildberries) перекрывает слот целиком.
         */
        class $eve_segmented extends $.$eve_segmented {
            substrate_binding() {
                return $eve_identity_part('segmented', 'substrate');
            }
            plate_binding() {
                return $eve_identity_part('segmented', 'plate');
            }
            option_binding() {
                return $eve_identity_part('segmented', 'option');
            }
            substrate_color() {
                return this.substrate_binding().surface.color;
            }
            substrate_variant() {
                return this.substrate_binding().surface.variant;
            }
            plate_color() {
                return this.plate_binding().surface.color;
            }
            plate_variant() {
                return this.plate_binding().surface.variant;
            }
            option_color() {
                return this.option_binding().surface.color;
            }
            option_variant() {
                return this.option_binding().surface.variant;
            }
            option_label_text_role() {
                return this.option_binding().text ?? 'option_text';
            }
            segments() {
                return this.option_ids().map(id => this.Segment(id));
            }
            plate_width() {
                return `calc(100% / ${this.option_ids().length})`;
            }
            plate_inset_start() {
                return `calc(${this.option_ids().indexOf(this.value())} * ${this.plate_width()})`;
            }
            /** DOM id сегмента — для фокус-поиска и `aria-activedescendant`. */
            option_dom_id(id) {
                return this.Segment(id).dom_id();
            }
            /** Фокус переносится на реальный узел сегмента. */
            focus_option(id) {
                ;
                this.Segment(id).dom_node().focus();
            }
        }
        __decorate([
            $mol_mem
        ], $eve_segmented.prototype, "substrate_binding", null);
        __decorate([
            $mol_mem
        ], $eve_segmented.prototype, "plate_binding", null);
        __decorate([
            $mol_mem
        ], $eve_segmented.prototype, "option_binding", null);
        __decorate([
            $mol_mem
        ], $eve_segmented.prototype, "segments", null);
        __decorate([
            $mol_mem
        ], $eve_segmented.prototype, "plate_width", null);
        __decorate([
            $mol_mem
        ], $eve_segmented.prototype, "plate_inset_start", null);
        __decorate([
            $mol_mem_key
        ], $eve_segmented.prototype, "option_dom_id", null);
        $$.$eve_segmented = $eve_segmented;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_segmented, {
            // TODO потом доверстать
            padding: '0rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            Options_container: {
                height: 'calc(100% - 0.375rem)',
                width: 'calc(100% - 0.375rem)',
                position: 'relative',
            },
            Segment: {
                height: '100%',
            },
            Plate: {
                position: 'absolute',
                margin: '0.375rem',
                inset: '0',
                zIndex: 0,
                transition: `left var(--eve_a_slide_duration) var(--eve_a_slide_timing_func), width var(--eve_a_slide_duration) var(--eve_a_slide_timing_func)`
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_segmented) = class $eve_app_page_components_segmented extends ($.$eve_app_page_sb_page) {
		Basic_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_segmented");
			(obj.default_source) = () => ("Live_segmented $eve_segmented\n\tvalue? \\home\n\toptions *\n\t\thome \\home\n\t\tprofile \\profile\n\t\tsettings \\settings\n\t\tabout \\about\n");
			return obj;
		}
		Basic_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Basic");
			(obj.body) = () => ([(this.Basic_playground())]);
			return obj;
		}
		Segmented_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("segmented");
			(obj.spreads) = () => ({"basic": (this.Basic_page())});
			return obj;
		}
		title(){
			return "Segmented Control";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Segmented_catalog())];
		}
	};
	($mol_mem(($.$eve_app_page_components_segmented.prototype), "Basic_playground"));
	($mol_mem(($.$eve_app_page_components_segmented.prototype), "Basic_page"));
	($mol_mem(($.$eve_app_page_components_segmented.prototype), "Segmented_catalog"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_segmented extends $.$eve_app_page_components_segmented {
        }
        $$.$eve_app_page_components_segmented = $eve_app_page_components_segmented;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($eve_app_page_components_segmented, {});
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_input_textarea) = class $eve_input_textarea extends ($.$eve_input) {
		Edit(){
			const obj = new this.$.$mol_textarea_edit();
			(obj.value) = (next) => ((this.value(next)));
			(obj.hint) = () => ((this.hint()));
			(obj.keyboard) = () => ((this.keyboard()));
			(obj.length_max) = () => ((this.length_max()));
			(obj.attr) = () => ({...(this.$.$mol_textarea_edit.prototype.attr.call(obj)), "type": null});
			(obj.field) = () => ({
				...(this.$.$mol_textarea_edit.prototype.field.call(obj)), 
				"disabled": (this.disabled()), 
				"readOnly": (this.readonly())
			});
			return obj;
		}
	};
	($mol_mem(($.$eve_input_textarea.prototype), "Edit"));


;
"use strict";


;
	($.$eve_app_page_components_input) = class $eve_app_page_components_input extends ($.$eve_app_page_sb_page) {
		Basic_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_input");
			(obj.default_source) = () => ("Live_input $eve_input\n\t- Text input: stock $mol_string control inside the field contract\n\tlabel \\E-mail\n\thint \\name@domain.com\n\tvalue? \\me@example.com\n\tclearable? true\n");
			return obj;
		}
		Basic_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Basic");
			(obj.body) = () => ([(this.Basic_playground())]);
			return obj;
		}
		States_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_input_states");
			(obj.default_source) = () => ("Live_input_states $eve_input\n\t- Validation contract: describe, visible error, required, limits\n\tlabel \\Password\n\tdescr \\At least 8 characters\n\terror? \\Too short\n\terror_visible? true\n\trequired? true\n\tlength_max? +32\n\ttype \\password\n\tclearable? true\n");
			return obj;
		}
		States_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("States");
			(obj.body) = () => ([(this.States_playground())]);
			return obj;
		}
		Disabled_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_input_disabled");
			(obj.default_source) = () => ("Live_input_disabled $eve_input\n\t- Disabled and readonly in two forms\n\tlabel \\Nickname\n\tvalue? \\eve_user\n\tdisabled? false\n\treadonly? false\n");
			return obj;
		}
		Disabled_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Disabled and ReadOnly");
			(obj.body) = () => ([(this.Disabled_playground())]);
			return obj;
		}
		Textarea_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_input_textarea");
			(obj.default_source) = () => ("Live_input_textarea $eve_input_textarea\n\t- Multiline variant on stock $mol_textarea_edit\n\tlabel \\Comment\n\thint \\Say something\n\tvalue? \\\n\tdescr \\Three rows tall\n");
			return obj;
		}
		Textarea_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Textarea");
			(obj.body) = () => ([(this.Textarea_playground())]);
			return obj;
		}
		Input_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("input");
			(obj.spreads) = () => ({
				"basic": (this.Basic_page()), 
				"states": (this.States_page()), 
				"disabled": (this.Disabled_page()), 
				"textarea": (this.Textarea_page())
			});
			return obj;
		}
		title(){
			return "Input";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Input_catalog())];
		}
	};
	($mol_mem(($.$eve_app_page_components_input.prototype), "Basic_playground"));
	($mol_mem(($.$eve_app_page_components_input.prototype), "Basic_page"));
	($mol_mem(($.$eve_app_page_components_input.prototype), "States_playground"));
	($mol_mem(($.$eve_app_page_components_input.prototype), "States_page"));
	($mol_mem(($.$eve_app_page_components_input.prototype), "Disabled_playground"));
	($mol_mem(($.$eve_app_page_components_input.prototype), "Disabled_page"));
	($mol_mem(($.$eve_app_page_components_input.prototype), "Textarea_playground"));
	($mol_mem(($.$eve_app_page_components_input.prototype), "Textarea_page"));
	($mol_mem(($.$eve_app_page_components_input.prototype), "Input_catalog"));


;
"use strict";


;
	($.$eve_slider) = class $eve_slider extends ($.$eve_flex) {
		label(){
			return "";
		}
		Label(){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = (next) => (null);
			(obj.text_role) = () => ("field_label");
			(obj.content) = () => ((this.label()));
			return obj;
		}
		event_input(next){
			if(next !== undefined) return next;
			return null;
		}
		Input(){
			const obj = new this.$.$mol_view();
			(obj.dom_name) = () => ("input");
			(obj.attr) = () => ({
				"type": "range", 
				"min": (this.min_str()), 
				"max": (this.max_str()), 
				"step": (this.step_str()), 
				"aria_valuetext": (this.value_text())
			});
			(obj.field) = () => ({"value": (this.value_str())});
			(obj.event) = () => ({"input": (next) => (this.event_input(next))});
			return obj;
		}
		direction(){
			return "column";
		}
		gap(){
			return "0.5rem";
		}
		min_str(){
			return "";
		}
		max_str(){
			return "";
		}
		step_str(){
			return "";
		}
		value_str(){
			return "";
		}
		value_text(){
			return "";
		}
		sub(){
			return [(this.Label()), (this.Input())];
		}
	};
	($mol_mem(($.$eve_slider.prototype), "Label"));
	($mol_mem(($.$eve_slider.prototype), "event_input"));
	($mol_mem(($.$eve_slider.prototype), "Input"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Native range input; semantics: https://www.w3.org/WAI/ARIA/apg/patterns/slider/
         */
        class $eve_slider extends $.$eve_slider {
            label() {
                return '';
            }
            value(next) {
                const min = this.min();
                const max = this.max();
                const cur = next ?? min;
                return Math.min(max, Math.max(min, cur));
            }
            min() {
                return 0;
            }
            max() {
                return 100;
            }
            step() {
                return 1;
            }
            min_str() {
                return String(this.min());
            }
            max_str() {
                return String(this.max());
            }
            step_str() {
                return String(this.step());
            }
            value_str() {
                return String(this.value());
            }
            value_text() {
                return this.value_str();
            }
            event_input(next) {
                const t = next?.target;
                if (!t)
                    return;
                const v = Number(t.value);
                if (Number.isFinite(v))
                    this.value(v);
            }
        }
        __decorate([
            $mol_mem
        ], $eve_slider.prototype, "label", null);
        __decorate([
            $mol_mem
        ], $eve_slider.prototype, "value", null);
        __decorate([
            $mol_mem
        ], $eve_slider.prototype, "min", null);
        __decorate([
            $mol_mem
        ], $eve_slider.prototype, "max", null);
        __decorate([
            $mol_mem
        ], $eve_slider.prototype, "step", null);
        $$.$eve_slider = $eve_slider;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_slider, {
            alignItems: 'stretch',
            maxWidth: rem(24),
            Label: {
                fontSize: rem(0.875),
            },
            Input: {
                width: '100%',
                accentColor: 'currentColor',
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_slider) = class $eve_app_page_components_slider extends ($.$eve_app_page_sb_page) {
		Playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_slider");
			(obj.default_source) = () => ("Live_slider $eve_slider\n\tlabel \\Volume\n\tvalue? 40\n\tmin 0\n\tmax 100\n\tstep 5\n");
			return obj;
		}
		Overview_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => (null);
			(obj.body) = () => ([(this.Playground())]);
			return obj;
		}
		title(){
			return "Slider";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Overview_page())];
		}
	};
	($mol_mem(($.$eve_app_page_components_slider.prototype), "Playground"));
	($mol_mem(($.$eve_app_page_components_slider.prototype), "Overview_page"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_slider extends $.$eve_app_page_components_slider {
        }
        $$.$eve_app_page_components_slider = $eve_app_page_components_slider;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_card) = class $eve_card extends ($.$eve_flex) {
		title(){
			return "";
		}
		Title(){
			const obj = new this.$.$mol_paragraph();
			(obj.title) = () => ((this.title()));
			return obj;
		}
		Head(){
			const obj = new this.$.$eve_surface();
			(obj.variant) = () => ("ghost");
			(obj.sub) = () => ([(this.Title())]);
			return obj;
		}
		content(){
			return [];
		}
		Body(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.sub) = () => ((this.content()));
			return obj;
		}
		direction(next){
			if(next !== undefined) return next;
			return "column";
		}
		sub(){
			return [(this.Head()), (this.Body())];
		}
	};
	($mol_mem(($.$eve_card.prototype), "Title"));
	($mol_mem(($.$eve_card.prototype), "Head"));
	($mol_mem(($.$eve_card.prototype), "Body"));
	($mol_mem(($.$eve_card.prototype), "direction"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Eve Card component
         *
         * Simple card with title and content
         * Based on eve_surface for consistent styling
         *
         * @example
         * ```tree
         * <= My_card $eve_card
         *     title \My Card Title
         *     content /
         *         <= Some_text $mol_paragraph
         *             title \Card content goes here
         * ```
         */
        class $eve_card extends $.$eve_card {
        }
        $$.$eve_card = $eve_card;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_card, {
            border: {
                radius: rem(0.5),
            },
            overflow: 'hidden',
            Title: {
                fontWeight: '600',
                fontSize: rem(1),
            },
            Body: {
                flex: {
                    grow: 1,
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_card) = class $eve_app_page_components_card extends ($.$eve_app_page_sb_page) {
		Playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_card");
			(obj.default_source) = () => ("Live_card $eve_card\n\ttitle \\My Card Title\n\tcontent /\n\t\t<= Content_text $mol_paragraph\n\t\t\ttitle \\This is the card content. You can put any components here.\n\t\t<= Content_button $eve_button\n\t\t\tsub /\n\t\t\t\t<= Button_label $mol_paragraph\n\t\t\t\t\ttitle \\Action Button\n");
			return obj;
		}
		title(){
			return "Card";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Playground())];
		}
	};
	($mol_mem(($.$eve_app_page_components_card.prototype), "Playground"));


;
"use strict";


;
	($.$eve_avatar) = class $eve_avatar extends ($.$eve_surface) {
		variant(next){
			if(next !== undefined) return next;
			return "solid";
		}
		colors(next){
			if(next !== undefined) return next;
			return "medium";
		}
		size(next){
			if(next !== undefined) return next;
			return "m";
		}
		name(){
			return "";
		}
		uri(){
			return "";
		}
	};
	($mol_mem(($.$eve_avatar.prototype), "variant"));
	($mol_mem(($.$eve_avatar.prototype), "colors"));
	($mol_mem(($.$eve_avatar.prototype), "size"));


;
"use strict";


;
"use strict";
var $;
(function ($_1) {
    var $$;
    (function ($$) {
        /**
         * Image with required textual name, or initials fallback.
         * Images: https://www.w3.org/WAI/tutorials/images/decision/
         */
        class $eve_avatar extends $.$eve_avatar {
            uri() {
                return '';
            }
            name() {
                return '';
            }
            initials() {
                const n = this.name().trim();
                if (!n)
                    return '?';
                const parts = n.split(/\s+/u);
                const a = parts[0]?.[0] ?? '';
                const b = parts[1]?.[0] ?? '';
                return (a + b).toUpperCase();
            }
            sub() {
                const $ = this.$;
                if (this.uri()) {
                    const self = this;
                    const Img = class extends $.$mol_image {
                        uri() {
                            return self.uri();
                        }
                        title() {
                            return self.name();
                        }
                    };
                    const img = new Img();
                    img.$ = $;
                    return [img];
                }
                const self = this;
                const Fallback = class extends $.$mol_paragraph {
                    title() {
                        return self.initials();
                    }
                };
                const fb = new Fallback();
                fb.$ = $;
                return [fb];
            }
            attr() {
                const base = super.attr();
                if (this.uri())
                    return base;
                const label = this.name() || this.initials();
                return {
                    ...base,
                    role: 'img',
                    ...(label ? { 'aria-label': label } : {}),
                };
            }
        }
        __decorate([
            $mol_mem
        ], $eve_avatar.prototype, "uri", null);
        __decorate([
            $mol_mem
        ], $eve_avatar.prototype, "name", null);
        __decorate([
            $mol_mem
        ], $eve_avatar.prototype, "initials", null);
        __decorate([
            $mol_mem
        ], $eve_avatar.prototype, "sub", null);
        __decorate([
            $mol_mem
        ], $eve_avatar.prototype, "attr", null);
        $$.$eve_avatar = $eve_avatar;
    })($$ = $_1.$$ || ($_1.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        /* $mol_image is the <img>; fill the circular frame (SVGs often lack intrinsic size for flex). */
        $mol_style_attach('eve/avatar/avatar.view.css', `[eve_avatar] > [mol_image] {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
}
`);
        $mol_style_define($eve_avatar, {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: rem(2.5),
            height: rem(2.5),
            borderRadius: '50%',
            overflow: 'hidden',
            flex: {
                shrink: 0,
            },
            boxSizing: 'border-box',
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_avatar_group) = class $eve_avatar_group extends ($.$eve_flex) {
		group_aria_label(){
			return "";
		}
		Avatar(id){
			const obj = new this.$.$eve_avatar();
			(obj.name) = () => ((this.avatar_name(id)));
			(obj.uri) = () => ((this.avatar_uri(id)));
			return obj;
		}
		Avatars(){
			return [(this.Avatar(id))];
		}
		direction(next){
			if(next !== undefined) return next;
			return "row";
		}
		align_items(next){
			if(next !== undefined) return next;
			return "center";
		}
		wrap(next){
			if(next !== undefined) return next;
			return "nowrap";
		}
		gap(next){
			if(next !== undefined) return next;
			return null;
		}
		avatars(){
			return {};
		}
		avatar_ids(){
			return [];
		}
		avatar_name(id){
			return "";
		}
		avatar_uri(id){
			return "";
		}
		attr(){
			return {"role": "group", "aria-label": (this.group_aria_label())};
		}
		sub(){
			return (this.Avatars());
		}
	};
	($mol_mem_key(($.$eve_avatar_group.prototype), "Avatar"));
	($mol_mem(($.$eve_avatar_group.prototype), "direction"));
	($mol_mem(($.$eve_avatar_group.prototype), "align_items"));
	($mol_mem(($.$eve_avatar_group.prototype), "wrap"));
	($mol_mem(($.$eve_avatar_group.prototype), "gap"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Stacked avatars; APG group pattern: https://www.w3.org/WAI/ARIA/apg/patterns/group/
         */
        class $eve_avatar_group extends $.$eve_avatar_group {
            group_aria_label() {
                return 'People';
            }
            avatars() {
                return {};
            }
            Avatars() {
                return this.avatar_ids().map(id => this.Avatar(id));
            }
            avatar_ids() {
                return Object.keys(this.avatars());
            }
            avatar_name(id) {
                return this.avatars()[id] || id;
            }
            avatar_uri(id) {
                return '';
            }
        }
        __decorate([
            $mol_mem
        ], $eve_avatar_group.prototype, "group_aria_label", null);
        __decorate([
            $mol_mem
        ], $eve_avatar_group.prototype, "avatars", null);
        __decorate([
            $mol_mem
        ], $eve_avatar_group.prototype, "Avatars", null);
        __decorate([
            $mol_mem
        ], $eve_avatar_group.prototype, "avatar_ids", null);
        __decorate([
            $mol_mem_key
        ], $eve_avatar_group.prototype, "avatar_name", null);
        __decorate([
            $mol_mem_key
        ], $eve_avatar_group.prototype, "avatar_uri", null);
        $$.$eve_avatar_group = $eve_avatar_group;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        /* Ring via border: box-shadow on the same node as overflow:hidden can paint incorrectly with overlapping avatars. */
        $mol_style_attach('eve/avatar/group/group.view.css', `[eve_avatar_group] > [eve_avatar]:not(:first-child) {
	margin-inline-start: ${rem(-0.5)};
}
[eve_avatar_group] > [eve_avatar] {
	position: relative;
	border: ${rem(0.125)} solid var(--mol_theme_back);
}
`);
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_avatar) = class $eve_app_page_components_avatar extends ($.$eve_app_page_sb_page) {
		Playground_photo(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_avatar_photo");
			(obj.default_source) = () => ("Live_avatar_photo $eve_avatar\n\tname \\W3C\n\turi \\https://www.w3.org/assets/logos/w3c/w3c-no-bars.svg\n");
			return obj;
		}
		Row(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("row");
			(obj.gap) = () => ("1rem");
			(obj.align_items) = () => ("center");
			(obj.sub) = () => ([(this.Playground_photo())]);
			return obj;
		}
		Single_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Single");
			(obj.body) = () => ([(this.Row())]);
			return obj;
		}
		Group_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_avatar_group");
			(obj.default_source) = () => ("Live_avatar_group $eve_avatar_group\n\tgroup_aria_label \\Team\n\tavatars *\n\t\ta \\Alice\n\t\tb \\Bob\n\t\tc \\Carol\n\t- Аватары без картинок: uri пустой, имена из avatars\n");
			return obj;
		}
		Group_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Avatar Group");
			(obj.body) = () => ([(this.Group_playground())]);
			return obj;
		}
		Avatar_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("avatar");
			(obj.spreads) = () => ({"single": (this.Single_page()), "group": (this.Group_page())});
			return obj;
		}
		title(){
			return "Avatar";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Avatar_catalog())];
		}
	};
	($mol_mem(($.$eve_app_page_components_avatar.prototype), "Playground_photo"));
	($mol_mem(($.$eve_app_page_components_avatar.prototype), "Row"));
	($mol_mem(($.$eve_app_page_components_avatar.prototype), "Single_page"));
	($mol_mem(($.$eve_app_page_components_avatar.prototype), "Group_playground"));
	($mol_mem(($.$eve_app_page_components_avatar.prototype), "Group_page"));
	($mol_mem(($.$eve_app_page_components_avatar.prototype), "Avatar_catalog"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_avatar extends $.$eve_app_page_components_avatar {
        }
        $$.$eve_app_page_components_avatar = $eve_app_page_components_avatar;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_badge) = class $eve_badge extends ($.$eve_surface) {
		value(){
			return "";
		}
		Text(){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = (next) => (null);
			(obj.text_role) = () => ("badge_text");
			(obj.content) = () => ((this.value()));
			return obj;
		}
		variant(next){
			if(next !== undefined) return next;
			return "solid";
		}
		colors(next){
			if(next !== undefined) return next;
			return "danger";
		}
		size(next){
			if(next !== undefined) return next;
			return "xs";
		}
		attr(){
			return {...(super.attr()), "role": "status"};
		}
		sub(){
			return [(this.Text())];
		}
	};
	($mol_mem(($.$eve_badge.prototype), "Text"));
	($mol_mem(($.$eve_badge.prototype), "variant"));
	($mol_mem(($.$eve_badge.prototype), "colors"));
	($mol_mem(($.$eve_badge.prototype), "size"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /** Numeric or textual count; role="status" for a static indicator. */
        class $eve_badge extends $.$eve_badge {
            value() {
                return '';
            }
        }
        __decorate([
            $mol_mem
        ], $eve_badge.prototype, "value", null);
        $$.$eve_badge = $eve_badge;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_badge, {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: rem(1.125),
            height: rem(1.125),
            padding: {
                left: rem(0.375),
                right: rem(0.375),
                top: 0,
                bottom: 0,
            },
            borderRadius: rem(62.4375),
            boxSizing: 'border-box',
            Text: {
                fontSize: rem(0.6875),
                fontWeight: '600',
                lineHeight: '1',
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_badge) = class $eve_app_page_components_badge extends ($.$eve_app_page_sb_page) {
		Playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_badge");
			(obj.default_source) = () => ("Live_badge $eve_badge\n\tvalue \\7\n\tcolors \\danger\n");
			return obj;
		}
		Overview_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => (null);
			(obj.body) = () => ([(this.Playground())]);
			return obj;
		}
		title(){
			return "Badge";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Overview_page())];
		}
	};
	($mol_mem(($.$eve_app_page_components_badge.prototype), "Playground"));
	($mol_mem(($.$eve_app_page_components_badge.prototype), "Overview_page"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_badge extends $.$eve_app_page_components_badge {
        }
        $$.$eve_app_page_components_badge = $eve_app_page_components_badge;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_chip) = class $eve_chip extends ($.$eve_flex) {
		label(){
			return "";
		}
		Label(){
			const obj = new this.$.$eve_text();
			(obj.variant) = () => ("text");
			(obj.colors) = (next) => (null);
			(obj.text_role) = () => ("chip_label");
			(obj.content) = () => ((this.label()));
			return obj;
		}
		remove_hint(){
			return "Remove";
		}
		remove_click(next){
			if(next !== undefined) return next;
			return null;
		}
		Remove_icon(){
			const obj = new this.$.$mol_icon_close();
			return obj;
		}
		Remove(){
			const obj = new this.$.$eve_button();
			(obj.variant) = () => ("ghost");
			(obj.colors) = (next) => ("lowest");
			(obj.size) = (next) => ("xs");
			(obj.hint) = () => ((this.remove_hint()));
			(obj.click) = (next) => ((this.remove_click(next)));
			(obj.sub) = () => ([(this.Remove_icon())]);
			return obj;
		}
		direction(){
			return "row";
		}
		align_items(){
			return "center";
		}
		justify_content(){
			return "flex-start";
		}
		colors(next){
			if(next !== undefined) return next;
			return "low";
		}
		variant(next){
			if(next !== undefined) return next;
			return "soft";
		}
		size(next){
			if(next !== undefined) return next;
			return "s";
		}
		attr(){
			return {...(super.attr()), "role": "group"};
		}
		sub(){
			return [(this.Label()), (this.Remove())];
		}
	};
	($mol_mem(($.$eve_chip.prototype), "Label"));
	($mol_mem(($.$eve_chip.prototype), "remove_click"));
	($mol_mem(($.$eve_chip.prototype), "Remove_icon"));
	($mol_mem(($.$eve_chip.prototype), "Remove"));
	($mol_mem(($.$eve_chip.prototype), "colors"));
	($mol_mem(($.$eve_chip.prototype), "variant"));
	($mol_mem(($.$eve_chip.prototype), "size"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /** Removable label; APG button pattern for the remove control: https://www.w3.org/WAI/ARIA/apg/patterns/button/ */
        class $eve_chip extends $.$eve_chip {
            label() {
                return '';
            }
            remove_hint() {
                return 'Remove';
            }
            remove_click(event) {
                void event;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_chip.prototype, "label", null);
        __decorate([
            $mol_mem
        ], $eve_chip.prototype, "remove_hint", null);
        $$.$eve_chip = $eve_chip;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_chip, {
            display: 'inline-flex',
            maxWidth: '100%',
            padding: {
                left: rem(0.5),
                right: rem(0.5),
                top: rem(0.125),
                bottom: rem(0.125),
            },
            borderRadius: rem(62.4375),
            gap: rem(0.25),
            boxSizing: 'border-box',
            Label: {
                fontSize: rem(0.8125),
                lineHeight: '1.25',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
            },
            Remove: {
                minHeight: rem(1.25),
                minWidth: rem(1.25),
                padding: 0,
            },
            Remove_icon: {
                fontSize: rem(0.75),
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_chip) = class $eve_app_page_components_chip extends ($.$eve_app_page_sb_page) {
		Playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_chip");
			(obj.default_source) = () => ("Live_chip $eve_chip\n\tlabel \\Filter\n");
			return obj;
		}
		Overview_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => (null);
			(obj.body) = () => ([(this.Playground())]);
			return obj;
		}
		title(){
			return "Chip";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Overview_page())];
		}
	};
	($mol_mem(($.$eve_app_page_components_chip.prototype), "Playground"));
	($mol_mem(($.$eve_app_page_components_chip.prototype), "Overview_page"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_chip extends $.$eve_app_page_components_chip {
        }
        $$.$eve_app_page_components_chip = $eve_app_page_components_chip;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_icon_inbox) = class $mol_icon_inbox extends ($.$mol_icon) {
		path(){
			return "M19,15H15A3,3 0 0,1 12,18A3,3 0 0,1 9,15H5V5H19M19,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3Z";
		}
	};


;
"use strict";


;
	($.$eve_empty) = class $eve_empty extends ($.$eve_flex) {
		Icon(){
			const obj = new this.$.$mol_icon_inbox();
			return obj;
		}
		Icon_wrap(){
			const obj = new this.$.$eve_surface();
			(obj.variant) = () => ("ghost");
			(obj.colors) = () => ("lowest");
			(obj.sub) = () => ([(this.Icon())]);
			return obj;
		}
		title(){
			return "";
		}
		Title(){
			const obj = new this.$.$mol_paragraph();
			(obj.title) = () => ((this.title()));
			return obj;
		}
		description(){
			return "";
		}
		Description(){
			const obj = new this.$.$mol_paragraph();
			(obj.title) = () => ((this.description()));
			return obj;
		}
		action(){
			return [];
		}
		Actions(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("row");
			(obj.gap) = () => ("0.5rem");
			(obj.sub) = () => ((this.action()));
			return obj;
		}
		direction(){
			return "column";
		}
		align_items(){
			return "center";
		}
		justify_content(){
			return "center";
		}
		gap(){
			return "1rem";
		}
		colors(next){
			if(next !== undefined) return next;
			return "low";
		}
		variant(next){
			if(next !== undefined) return next;
			return "ghost";
		}
		attr(){
			return {...(super.attr()), "role": "region"};
		}
		sub(){
			return [
				(this.Icon_wrap()), 
				(this.Title()), 
				(this.Description()), 
				(this.Actions())
			];
		}
	};
	($mol_mem(($.$eve_empty.prototype), "Icon"));
	($mol_mem(($.$eve_empty.prototype), "Icon_wrap"));
	($mol_mem(($.$eve_empty.prototype), "Title"));
	($mol_mem(($.$eve_empty.prototype), "Description"));
	($mol_mem(($.$eve_empty.prototype), "Actions"));
	($mol_mem(($.$eve_empty.prototype), "colors"));
	($mol_mem(($.$eve_empty.prototype), "variant"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /** Empty state region; label the block for SRs: https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/ */
        class $eve_empty extends $.$eve_empty {
            title() {
                return 'Nothing here';
            }
            description() {
                return '';
            }
            attr() {
                return {
                    ...super.attr(),
                    'aria-label': this.title(),
                };
            }
        }
        __decorate([
            $mol_mem
        ], $eve_empty.prototype, "title", null);
        __decorate([
            $mol_mem
        ], $eve_empty.prototype, "description", null);
        __decorate([
            $mol_mem
        ], $eve_empty.prototype, "attr", null);
        $$.$eve_empty = $eve_empty;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_empty, {
            padding: rem(2),
            textAlign: 'center',
            maxWidth: rem(28),
            margin: {
                top: 0,
                bottom: 0,
                left: 'auto',
                right: 'auto',
            },
            boxSizing: 'border-box',
            Icon_wrap: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: rem(4),
                height: rem(4),
                borderRadius: '50%',
            },
            Icon: {
                fontSize: rem(2),
                opacity: 0.45,
            },
            Title: {
                fontSize: rem(1.125),
                fontWeight: '600',
                margin: 0,
            },
            Description: {
                fontSize: rem(0.875),
                opacity: 0.8,
                margin: 0,
            },
            Actions: {
                justifyContent: 'center',
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_empty) = class $eve_app_page_components_empty extends ($.$eve_app_page_sb_page) {
		Playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_empty");
			(obj.default_source) = () => ("Live_empty $eve_empty\n\ttitle \\No items\n\tdescription /\n\t\t\\Try adjusting filters or add new data.\n\taction /\n\t\t<= Retry $eve_button\n\t\t\tlabel \\Refresh\n\t\t\tcolors \\primary\n\t\t\tvariant \\outline\n");
			return obj;
		}
		Overview_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => (null);
			(obj.body) = () => ([(this.Playground())]);
			return obj;
		}
		title(){
			return "Empty";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Overview_page())];
		}
	};
	($mol_mem(($.$eve_app_page_components_empty.prototype), "Playground"));
	($mol_mem(($.$eve_app_page_components_empty.prototype), "Overview_page"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_empty extends $.$eve_app_page_components_empty {
        }
        $$.$eve_app_page_components_empty = $eve_app_page_components_empty;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_menu) = class $eve_app_page_components_menu extends ($.$eve_app_page_sb_page) {
		Bare_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_menu_link");
			(obj.default_source) = () => ("Live_menu_link $eve_menu_link\n\t- Пункт меню: роль и размер берутся из осей поверхностей\n\tcolors \\medium\n\tsize \\m\n\ttitle \\Bare item\n\targ *\n\t\tcomponent \\link\n");
			return obj;
		}
		Bare_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Bare");
			(obj.body) = () => ([(this.Bare_playground())]);
			return obj;
		}
		Roles_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_menu_link_roles");
			(obj.default_source) = () => ("Live_menu_link_roles $eve_flex\n\t- Пункты меню в ролях поверхностей\n\tdirection \\column\n\tsub /\n\t\t<= Primary_item $eve_menu_link\n\t\t\tcolors \\primary\n\t\t\ttitle \\Primary item\n\t\t\targ *\n\t\t\t\tcomponent \\link\n\t\t<= Danger_item $eve_menu_link\n\t\t\tcolors \\danger\n\t\t\ttitle \\Danger item\n\t\t\targ *\n\t\t\t\tcomponent \\link\n\t\t<= High_item $eve_menu_link\n\t\t\tcolors \\high\n\t\t\ttitle \\High item\n\t\t\targ *\n\t\t\t\tcomponent \\link\n");
			return obj;
		}
		Roles_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Roles");
			(obj.body) = () => ([(this.Roles_playground())]);
			return obj;
		}
		Sizes_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_menu_link_sizes");
			(obj.default_source) = () => ("Live_menu_link_sizes $eve_flex\n\t- Пункты меню в размерах поверхностей\n\tdirection \\column\n\tsub /\n\t\t<= Small_item $eve_menu_link\n\t\t\tsize \\s\n\t\t\ttitle \\Small item\n\t\t\targ *\n\t\t\t\tcomponent \\link\n\t\t<= Medium_item $eve_menu_link\n\t\t\tsize \\m\n\t\t\ttitle \\Medium item\n\t\t\targ *\n\t\t\t\tcomponent \\link\n\t\t<= Large_item $eve_menu_link\n\t\t\tsize \\l\n\t\t\ttitle \\Large item\n\t\t\targ *\n\t\t\t\tcomponent \\link\n");
			return obj;
		}
		Sizes_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Sizes");
			(obj.body) = () => ([(this.Sizes_playground())]);
			return obj;
		}
		Selected_playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_menu_link_selected");
			(obj.default_source) = () => ("Live_menu_link_selected $eve_flex\n\t- Подпись выбранного пункта пока держится на состояниях роли\n\tdirection \\column\n\tsub /\n\t\t<= First_item $eve_menu_link\n\t\t\ttitle \\First item\n\t\t\targ *\n\t\t\t\tcomponent \\link\n\t\t<= Second_item $eve_menu_link\n\t\t\tselected true\n\t\t\ttitle \\Selected item\n\t\t\targ *\n\t\t\t\tcomponent \\link\n\t\t<= Third_item $eve_menu_link\n\t\t\ttitle \\Third item\n\t\t\targ *\n\t\t\t\tcomponent \\link\n");
			return obj;
		}
		Selected_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ("Selected");
			(obj.body) = () => ([(this.Selected_playground())]);
			return obj;
		}
		Menu_catalog(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("menu");
			(obj.spreads) = () => ({
				"bare": (this.Bare_page()), 
				"roles": (this.Roles_page()), 
				"sizes": (this.Sizes_page()), 
				"selected": (this.Selected_page())
			});
			return obj;
		}
		title(){
			return "Menu";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Menu_catalog())];
		}
	};
	($mol_mem(($.$eve_app_page_components_menu.prototype), "Bare_playground"));
	($mol_mem(($.$eve_app_page_components_menu.prototype), "Bare_page"));
	($mol_mem(($.$eve_app_page_components_menu.prototype), "Roles_playground"));
	($mol_mem(($.$eve_app_page_components_menu.prototype), "Roles_page"));
	($mol_mem(($.$eve_app_page_components_menu.prototype), "Sizes_playground"));
	($mol_mem(($.$eve_app_page_components_menu.prototype), "Sizes_page"));
	($mol_mem(($.$eve_app_page_components_menu.prototype), "Selected_playground"));
	($mol_mem(($.$eve_app_page_components_menu.prototype), "Selected_page"));
	($mol_mem(($.$eve_app_page_components_menu.prototype), "Menu_catalog"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_menu extends $.$eve_app_page_components_menu {
        }
        $$.$eve_app_page_components_menu = $eve_app_page_components_menu;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_pagination) = class $eve_pagination extends ($.$eve_flex) {
		direction(next){
			if(next !== undefined) return next;
			return "row";
		}
		align_items(next){
			if(next !== undefined) return next;
			return "center";
		}
		gap(next){
			if(next !== undefined) return next;
			return "0.25rem";
		}
		flex_wrap(){
			return "wrap";
		}
		attr(){
			return {...(super.attr()), "role": "navigation"};
		}
	};
	($mol_mem(($.$eve_pagination.prototype), "direction"));
	($mol_mem(($.$eve_pagination.prototype), "align_items"));
	($mol_mem(($.$eve_pagination.prototype), "gap"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Page navigation; pattern: https://www.w3.org/WAI/ARIA/apg/patterns/pagination/
         */
        class $eve_pagination extends $.$eve_pagination {
            pagination_label() {
                return 'Pagination';
            }
            attr() {
                return {
                    ...super.attr(),
                    'aria-label': this.pagination_label(),
                };
            }
            page(next) {
                const max = this.page_count();
                const v = next ?? 1;
                return Math.min(max, Math.max(1, v));
            }
            page_count() {
                return 1;
            }
            prev_label() {
                return 'Previous';
            }
            next_label() {
                return 'Next';
            }
            prev_disabled() {
                return this.page() <= 1;
            }
            next_disabled() {
                return this.page() >= this.page_count();
            }
            prev_click(event) {
                event?.preventDefault();
                if (this.prev_disabled())
                    return;
                this.page(this.page() - 1);
            }
            next_click(event) {
                event?.preventDefault();
                if (this.next_disabled())
                    return;
                this.page(this.page() + 1);
            }
            page_ids() {
                const n = this.page_count();
                return Array.from({ length: n }, (_, i) => String(i + 1));
            }
            page_click(id, event) {
                event?.preventDefault();
                const num = Number(id);
                if (!Number.isFinite(num))
                    return;
                this.page(num);
            }
            Page(id) {
                const self = this;
                const num = Number(id);
                const current = self.page();
                const Btn = class extends self.$.$eve_button {
                    label() {
                        return id;
                    }
                    variant() {
                        return num === current ? 'solid' : 'outline';
                    }
                    colors() {
                        return 'low';
                    }
                    size() {
                        return 's';
                    }
                    enabled() {
                        return num !== current;
                    }
                    event_activate(event) {
                        self.page_click(id, event);
                    }
                };
                const b = new Btn();
                b.$ = this.$;
                return b;
            }
            Prev() {
                const self = this;
                const Btn = class extends self.$.$eve_button {
                    label() {
                        return self.prev_label();
                    }
                    enabled() {
                        return !self.prev_disabled();
                    }
                    variant() {
                        return 'outline';
                    }
                    colors() {
                        return 'low';
                    }
                    size() {
                        return 's';
                    }
                    event_activate(event) {
                        self.prev_click(event);
                    }
                };
                const b = new Btn();
                b.$ = this.$;
                return b;
            }
            Next() {
                const self = this;
                const Btn = class extends self.$.$eve_button {
                    label() {
                        return self.next_label();
                    }
                    enabled() {
                        return !self.next_disabled();
                    }
                    variant() {
                        return 'outline';
                    }
                    colors() {
                        return 'low';
                    }
                    size() {
                        return 's';
                    }
                    event_activate(event) {
                        self.next_click(event);
                    }
                };
                const b = new Btn();
                b.$ = this.$;
                return b;
            }
            sub() {
                return [
                    this.Prev(),
                    ...this.page_ids().map(id => this.Page(id)),
                    this.Next(),
                ];
            }
        }
        __decorate([
            $mol_mem
        ], $eve_pagination.prototype, "pagination_label", null);
        __decorate([
            $mol_mem
        ], $eve_pagination.prototype, "attr", null);
        __decorate([
            $mol_mem
        ], $eve_pagination.prototype, "page", null);
        __decorate([
            $mol_mem
        ], $eve_pagination.prototype, "page_count", null);
        __decorate([
            $mol_mem
        ], $eve_pagination.prototype, "prev_label", null);
        __decorate([
            $mol_mem
        ], $eve_pagination.prototype, "next_label", null);
        __decorate([
            $mol_mem
        ], $eve_pagination.prototype, "page_ids", null);
        __decorate([
            $mol_mem_key
        ], $eve_pagination.prototype, "page_click", null);
        __decorate([
            $mol_mem_key
        ], $eve_pagination.prototype, "Page", null);
        __decorate([
            $mol_mem
        ], $eve_pagination.prototype, "Prev", null);
        __decorate([
            $mol_mem
        ], $eve_pagination.prototype, "Next", null);
        __decorate([
            $mol_mem
        ], $eve_pagination.prototype, "sub", null);
        $$.$eve_pagination = $eve_pagination;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($eve_pagination, {
            display: 'inline-flex',
            alignItems: 'center',
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_pagination) = class $eve_app_page_components_pagination extends ($.$eve_app_page_sb_page) {
		Playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_pagination");
			(obj.default_source) = () => ("Live_pagination $eve_pagination\n\tpage_count 7\n\tpage? 2\n");
			return obj;
		}
		Overview_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => (null);
			(obj.body) = () => ([(this.Playground())]);
			return obj;
		}
		title(){
			return "Pagination";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Overview_page())];
		}
	};
	($mol_mem(($.$eve_app_page_components_pagination.prototype), "Playground"));
	($mol_mem(($.$eve_app_page_components_pagination.prototype), "Overview_page"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_pagination extends $.$eve_app_page_components_pagination {
        }
        $$.$eve_app_page_components_pagination = $eve_app_page_components_pagination;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_alert) = class $eve_alert extends ($.$eve_flex) {
		Icon(){
			const obj = new this.$.$mol_icon();
			return obj;
		}
		message(){
			return [];
		}
		Message(){
			const obj = new this.$.$eve_surface();
			(obj.sub) = () => ((this.message()));
			return obj;
		}
		description(){
			return [];
		}
		Description(){
			const obj = new this.$.$eve_surface();
			(obj.sub) = () => ((this.description()));
			return obj;
		}
		Content(){
			const obj = new this.$.$eve_surface();
			(obj.sub) = () => ([(this.Message()), (this.Description())]);
			return obj;
		}
		Close_icon(){
			const obj = new this.$.$mol_icon_close();
			return obj;
		}
		Close_button(){
			const obj = new this.$.$eve_button();
			(obj.variant) = () => ("ghost");
			(obj.click) = (next) => ((this.close(next)));
			(obj.sub) = () => ([(this.Close_icon())]);
			return obj;
		}
		colors(next){
			if(next !== undefined) return next;
			return "info";
		}
		variant(next){
			if(next !== undefined) return next;
			return "soft";
		}
		enabled(next){
			if(next !== undefined) return next;
			return true;
		}
		close(next){
			if(next !== undefined) return next;
			return null;
		}
		attr(){
			return {...(super.attr()), "role": "alert"};
		}
		sub(){
			return [
				(this.Icon()), 
				(this.Content()), 
				(this.Close_button())
			];
		}
	};
	($mol_mem(($.$eve_alert.prototype), "Icon"));
	($mol_mem(($.$eve_alert.prototype), "Message"));
	($mol_mem(($.$eve_alert.prototype), "Description"));
	($mol_mem(($.$eve_alert.prototype), "Content"));
	($mol_mem(($.$eve_alert.prototype), "Close_icon"));
	($mol_mem(($.$eve_alert.prototype), "Close_button"));
	($mol_mem(($.$eve_alert.prototype), "colors"));
	($mol_mem(($.$eve_alert.prototype), "variant"));
	($mol_mem(($.$eve_alert.prototype), "enabled"));
	($mol_mem(($.$eve_alert.prototype), "close"));


;
	($.$mol_icon_check_circle) = class $mol_icon_check_circle extends ($.$mol_icon) {
		path(){
			return "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z";
		}
	};


;
"use strict";


;
	($.$mol_icon_information) = class $mol_icon_information extends ($.$mol_icon) {
		path(){
			return "M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z";
		}
	};


;
"use strict";


;
	($.$mol_icon_alert) = class $mol_icon_alert extends ($.$mol_icon) {
		path(){
			return "M13 14H11V9H13M13 18H11V16H13M1 21H23L12 2L1 21Z";
		}
	};


;
"use strict";


;
	($.$mol_icon_close_circle) = class $mol_icon_close_circle extends ($.$mol_icon) {
		path(){
			return "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z";
		}
	};


;
"use strict";


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Icon mapping for alert colors
         */
        const ALERT_ICONS = {
            success: $mol_icon_check_circle,
            info: $mol_icon_information,
            warning: $mol_icon_alert,
            danger: $mol_icon_close_circle,
        };
        class $eve_alert extends $.$eve_alert {
            // ===============================
            // State
            // ===============================
            /**
             * Whether alert is closed (hidden)
             */
            enabled(next) {
                return next ?? true;
            }
            /**
             * Handle close action
             */
            close(event) {
                this.enabled(false);
            }
            // ===============================
            // Internal implementation
            // ===============================
            /**
             * Override Icon to use color-based icon
             */
            Icon() {
                const color = this.colors();
                const IconClass = ALERT_ICONS[color] ?? $mol_icon_information;
                return new IconClass();
            }
            /**
             * Override attr to add with_description and colors attributes
             */
            attr() {
                return {
                    ...super.attr(),
                    eve_alert_with_description: this.description().length > 0 || undefined,
                    eve_alert_colors: this.colors(),
                };
            }
        }
        __decorate([
            $mol_mem
        ], $eve_alert.prototype, "enabled", null);
        __decorate([
            $mol_mem
        ], $eve_alert.prototype, "Icon", null);
        __decorate([
            $mol_mem
        ], $eve_alert.prototype, "attr", null);
        $$.$eve_alert = $eve_alert;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_alert, {
            position: 'relative',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            gap: rem(0.75),
            padding: rem(1),
            width: '100%',
            maxWidth: '100%',
            boxSizing: 'border-box',
            textAlign: 'left',
            Icon: {
                flex: {
                    shrink: 0,
                },
                fontSize: rem(1.25),
                lineHeight: '1',
                marginTop: rem(0.125),
                marginRight: 'fit-content',
            },
            Content: {
                flex: {
                    grow: 1,
                    shrink: 1,
                },
                minWidth: rem(0),
                maxWidth: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: rem(0.5),
                overflow: 'hidden',
            },
            Message: {
                fontSize: rem(0.875),
                fontWeight: '500',
                lineHeight: '1.5',
                maxWidth: '100%',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
            },
            Description: {
                fontSize: rem(0.875),
                lineHeight: '1.5',
                opacity: 0.85,
                maxWidth: '100%',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
                whiteSpace: 'pre-wrap',
            },
            Close_button: {
                flex: {
                    shrink: 0,
                },
                padding: rem(0.25),
                opacity: 0.6,
                transition: 'opacity 0.2s',
                ':hover': {
                    opacity: 1,
                },
            },
            Close_icon: {
                fontSize: rem(0.875),
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components_alert) = class $eve_app_page_components_alert extends ($.$eve_app_page_sb_page) {
		Playground(){
			const obj = new this.$.$eve_app_page_sb_playground();
			(obj.component_name) = () => ("Live_alert");
			(obj.default_source) = () => ("Live_alert $eve_alert\n\t- Edit values of Alert component\n\tcolors \\info\n\tvariant \\soft\n\tmessage /\n\t\t\\This is an alert message\n\tdescription /\n\t\t\\This is a detailed description providing additional context.\n\t- Icon null\n\t- Close_button null\n");
			return obj;
		}
		Overview(){
			const obj = new this.$.$eve_surface();
			(obj.sub) = () => ([(this.Playground())]);
			return obj;
		}
		Overview_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => (null);
			(obj.body) = () => ([(this.Overview())]);
			return obj;
		}
		Info_alert(){
			const obj = new this.$.$eve_alert();
			(obj.colors) = () => ("info");
			(obj.message) = () => (["Info alert message"]);
			return obj;
		}
		Success_alert(){
			const obj = new this.$.$eve_alert();
			(obj.colors) = () => ("success");
			(obj.message) = () => (["Success alert message"]);
			return obj;
		}
		Warning_alert(){
			const obj = new this.$.$eve_alert();
			(obj.colors) = () => ("warning");
			(obj.message) = () => (["Warning alert message"]);
			return obj;
		}
		Error_alert(){
			const obj = new this.$.$eve_alert();
			(obj.colors) = () => ("danger");
			(obj.message) = () => (["Error alert message"]);
			return obj;
		}
		Variants(){
			const obj = new this.$.$eve_surface();
			(obj.sub) = () => ([
				(this.Info_alert()), 
				(this.Success_alert()), 
				(this.Warning_alert()), 
				(this.Error_alert())
			]);
			return obj;
		}
		Variants_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ((this.$.$mol_locale.text("$eve_app_page_components_alert_Variants_page_title")));
			(obj.body) = () => ([(this.Variants())]);
			return obj;
		}
		Description_alert(){
			const obj = new this.$.$eve_alert();
			(obj.colors) = () => ("info");
			(obj.message) = () => (["Alert with description"]);
			(obj.description) = () => (["This is a detailed description of the alert. It provides additional context and information."]);
			return obj;
		}
		With_description(){
			const obj = new this.$.$eve_surface();
			(obj.sub) = () => ([(this.Description_alert())]);
			return obj;
		}
		With_description_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ((this.$.$mol_locale.text("$eve_app_page_components_alert_With_description_page_title")));
			(obj.body) = () => ([(this.With_description())]);
			return obj;
		}
		Closable_alert(){
			const obj = new this.$.$eve_alert();
			(obj.colors) = () => ("warning");
			(obj.message) = () => (["Closable alert"]);
			(obj.description) = () => (["You can close this alert by clicking the close button."]);
			return obj;
		}
		Closable(){
			const obj = new this.$.$eve_surface();
			(obj.sub) = () => ([(this.Closable_alert())]);
			return obj;
		}
		Closable_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ((this.$.$mol_locale.text("$eve_app_page_components_alert_Closable_page_title")));
			(obj.body) = () => ([(this.Closable())]);
			return obj;
		}
		Without_icon_alert(){
			const obj = new this.$.$eve_alert();
			(obj.colors) = () => ("info");
			(obj.Icon) = () => (null);
			(obj.message) = () => (["Alert without icon"]);
			return obj;
		}
		No_close_button_alert(){
			const obj = new this.$.$eve_alert();
			(obj.colors) = () => ("success");
			(obj.Close_button) = () => (null);
			(obj.message) = () => (["Alert without close button"]);
			return obj;
		}
		Without_icon(){
			const obj = new this.$.$eve_surface();
			(obj.sub) = () => ([(this.Without_icon_alert()), (this.No_close_button_alert())]);
			return obj;
		}
		Without_icon_page(){
			const obj = new this.$.$eve_app_page_sb_page();
			(obj.title) = () => ((this.$.$mol_locale.text("$eve_app_page_components_alert_Without_icon_page_title")));
			(obj.body) = () => ([(this.Without_icon())]);
			return obj;
		}
		Head(){
			return null;
		}
		title(){
			return (this.$.$mol_locale.text("$eve_app_page_components_alert_title"));
		}
		body(){
			return [
				(this.Overview_page()), 
				(this.Variants_page()), 
				(this.With_description_page()), 
				(this.Closable_page()), 
				(this.Without_icon_page())
			];
		}
	};
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Playground"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Overview"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Overview_page"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Info_alert"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Success_alert"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Warning_alert"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Error_alert"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Variants"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Variants_page"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Description_alert"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "With_description"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "With_description_page"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Closable_alert"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Closable"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Closable_page"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Without_icon_alert"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "No_close_button_alert"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Without_icon"));
	($mol_mem(($.$eve_app_page_components_alert.prototype), "Without_icon_page"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components_alert extends $.$eve_app_page_components_alert {
        }
        $$.$eve_app_page_components_alert = $eve_app_page_components_alert;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem } = $mol_style_unit;
        $mol_style_define($eve_app_page_components_alert, {
            Variants: {
                display: 'flex',
                flexDirection: 'column',
                gap: rem(1),
            },
            With_description: {
                display: 'flex',
                flexDirection: 'column',
                gap: rem(1),
            },
            Closable: {
                display: 'flex',
                flexDirection: 'column',
                gap: rem(1),
            },
            Without_icon: {
                display: 'flex',
                flexDirection: 'column',
                gap: rem(1),
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_components) = class $eve_app_page_components extends ($.$eve_page) {
		Surfaces(){
			const obj = new this.$.$eve_app_page_components_surface();
			return obj;
		}
		Text(){
			const obj = new this.$.$eve_app_page_components_text();
			return obj;
		}
		Flex(){
			const obj = new this.$.$eve_app_page_components_flex();
			return obj;
		}
		Button(){
			const obj = new this.$.$eve_app_page_components_button();
			return obj;
		}
		Link(){
			const obj = new this.$.$eve_app_page_components_link();
			return obj;
		}
		Checkbox(){
			const obj = new this.$.$eve_app_page_components_checkbox();
			return obj;
		}
		Radio(){
			const obj = new this.$.$eve_app_page_components_radio();
			return obj;
		}
		Switch(){
			const obj = new this.$.$eve_app_page_components_switch();
			return obj;
		}
		Tab(){
			const obj = new this.$.$eve_app_page_components_tab();
			return obj;
		}
		Segmented(){
			const obj = new this.$.$eve_app_page_components_segmented();
			return obj;
		}
		Input(){
			const obj = new this.$.$eve_app_page_components_input();
			return obj;
		}
		Slider(){
			const obj = new this.$.$eve_app_page_components_slider();
			return obj;
		}
		Card(){
			const obj = new this.$.$eve_app_page_components_card();
			return obj;
		}
		Avatar(){
			const obj = new this.$.$eve_app_page_components_avatar();
			return obj;
		}
		Badge(){
			const obj = new this.$.$eve_app_page_components_badge();
			return obj;
		}
		Chip(){
			const obj = new this.$.$eve_app_page_components_chip();
			return obj;
		}
		Empty(){
			const obj = new this.$.$eve_app_page_components_empty();
			return obj;
		}
		Menu(){
			const obj = new this.$.$eve_app_page_components_menu();
			return obj;
		}
		Pagination(){
			const obj = new this.$.$eve_app_page_components_pagination();
			return obj;
		}
		Alert(){
			const obj = new this.$.$eve_app_page_components_alert();
			return obj;
		}
		Nav_menu(){
			const obj = new this.$.$eve_app_page_sb_catalog();
			(obj.param) = () => ("component");
			(obj.menu_filter_enabled) = () => (true);
			(obj.menu_group_of) = (id) => ((this.spread_group(id)));
			(obj.spreads) = () => ({
				"surfaces": (this.Surfaces()), 
				"text": (this.Text()), 
				"flex": (this.Flex()), 
				"button": (this.Button()), 
				"link": (this.Link()), 
				"checkbox": (this.Checkbox()), 
				"radio": (this.Radio()), 
				"switch": (this.Switch()), 
				"tab": (this.Tab()), 
				"segmented": (this.Segmented()), 
				"input": (this.Input()), 
				"slider": (this.Slider()), 
				"card": (this.Card()), 
				"avatar": (this.Avatar()), 
				"badge": (this.Badge()), 
				"chip": (this.Chip()), 
				"empty": (this.Empty()), 
				"menu": (this.Menu()), 
				"pagination": (this.Pagination()), 
				"alert": (this.Alert())
			});
			return obj;
		}
		title(){
			return "Components";
		}
		Head(){
			return null;
		}
		spread_group(id){
			return "";
		}
		body(){
			return [(this.Nav_menu())];
		}
	};
	($mol_mem(($.$eve_app_page_components.prototype), "Surfaces"));
	($mol_mem(($.$eve_app_page_components.prototype), "Text"));
	($mol_mem(($.$eve_app_page_components.prototype), "Flex"));
	($mol_mem(($.$eve_app_page_components.prototype), "Button"));
	($mol_mem(($.$eve_app_page_components.prototype), "Link"));
	($mol_mem(($.$eve_app_page_components.prototype), "Checkbox"));
	($mol_mem(($.$eve_app_page_components.prototype), "Radio"));
	($mol_mem(($.$eve_app_page_components.prototype), "Switch"));
	($mol_mem(($.$eve_app_page_components.prototype), "Tab"));
	($mol_mem(($.$eve_app_page_components.prototype), "Segmented"));
	($mol_mem(($.$eve_app_page_components.prototype), "Input"));
	($mol_mem(($.$eve_app_page_components.prototype), "Slider"));
	($mol_mem(($.$eve_app_page_components.prototype), "Card"));
	($mol_mem(($.$eve_app_page_components.prototype), "Avatar"));
	($mol_mem(($.$eve_app_page_components.prototype), "Badge"));
	($mol_mem(($.$eve_app_page_components.prototype), "Chip"));
	($mol_mem(($.$eve_app_page_components.prototype), "Empty"));
	($mol_mem(($.$eve_app_page_components.prototype), "Menu"));
	($mol_mem(($.$eve_app_page_components.prototype), "Pagination"));
	($mol_mem(($.$eve_app_page_components.prototype), "Alert"));
	($mol_mem(($.$eve_app_page_components.prototype), "Nav_menu"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_components extends $.$eve_app_page_components {
            spread_title(id) {
                const titles = {
                    surfaces: 'Surfaces',
                    text: 'Text',
                    flex: 'Flex',
                    button: 'Button',
                    link: 'Link',
                    card: 'Card',
                    radio: 'Radio',
                    input: 'Input',
                    checkbox: 'Checkbox',
                    switch: 'Switch',
                    tab: 'Tabs',
                    segmented: 'Segmented Control',
                    slider: 'Slider',
                    menu: 'Menu',
                    pagination: 'Pagination',
                    avatar: 'Avatar',
                    badge: 'Badge',
                    chip: 'Chip',
                    empty: 'Empty',
                    alert: 'Alert',
                };
                return titles[id] || id;
            }
            // Группы навигации витрины: перед первым пунктом каждой группы боковое меню
            // рисует мелкий неакцентный заголовок (см. app/page/sb/catalog).
            spread_group(id) {
                const groups = {
                    surfaces: 'General',
                    text: 'General',
                    flex: 'General',
                    button: 'Buttons',
                    link: 'Buttons',
                    checkbox: 'Inputs: Logical',
                    radio: 'Inputs: Logical',
                    switch: 'Inputs: Logical',
                    tab: 'Inputs: Logical',
                    segmented: 'Inputs: Logical',
                    input: 'Inputs: Field',
                    slider: 'Inputs: Field',
                    card: 'Data Display',
                    avatar: 'Data Display',
                    badge: 'Data Display',
                    chip: 'Data Display',
                    empty: 'Data Display',
                    menu: 'Navigation',
                    pagination: 'Navigation',
                    alert: 'Feedback',
                };
                return groups[id] || '';
            }
        }
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components.prototype, "spread_title", null);
        __decorate([
            $mol_mem_key
        ], $eve_app_page_components.prototype, "spread_group", null);
        $$.$eve_app_page_components = $eve_app_page_components;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_design) = class $eve_app_page_design extends ($.$eve_page) {
		Content(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Design page - Coming soon...");
			return obj;
		}
		title(){
			return "Design";
		}
		Head(){
			return null;
		}
		body(){
			return [(this.Content())];
		}
	};
	($mol_mem(($.$eve_app_page_design.prototype), "Content"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_design extends $.$eve_app_page_design {
        }
        $$.$eve_app_page_design = $eve_app_page_design;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_row) = class $mol_row extends ($.$mol_view) {};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/row/row.view.css", "[mol_row] {\n\tdisplay: flex;\n\tflex-wrap: wrap;\n\talign-items: flex-start;\n\talign-content: flex-start;\n\tjustify-content: flex-start;\n\tpadding: var(--mol_gap_block);\n\tgap: var(--mol_gap_block);\n\tflex: 0 0 auto;\n\tbox-sizing: border-box;\n\tmax-width: 100%;\n}\n\n[mol_row] > * {\n\tmax-width: 100%;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$eve_app_color) = class $eve_app_color extends ($.$mol_view) {
		Input(){
			const obj = new this.$.$mol_string();
			(obj.value) = (next) => ((this.value(next)));
			return obj;
		}
		picker_input(next){
			if(next !== undefined) return next;
			return null;
		}
		Picker(){
			const obj = new this.$.$mol_view();
			(obj.attr) = () => ({"type": "color"});
			(obj.dom_name) = () => ("input");
			(obj.event) = () => ({"input": (next) => (this.picker_input(next))});
			return obj;
		}
		Picker_wrapper(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Picker())]);
			return obj;
		}
		value(next){
			if(next !== undefined) return next;
			return "";
		}
		attr(){
			return {...(super.attr()), "eve_themer_color": ""};
		}
		sub(){
			return [(this.Input()), (this.Picker_wrapper())];
		}
	};
	($mol_mem(($.$eve_app_color.prototype), "Input"));
	($mol_mem(($.$eve_app_color.prototype), "picker_input"));
	($mol_mem(($.$eve_app_color.prototype), "Picker"));
	($mol_mem(($.$eve_app_color.prototype), "Picker_wrapper"));
	($mol_mem(($.$eve_app_color.prototype), "value"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_color extends $.$eve_app_color {
            // Convert any color format to hex for native picker
            hex_value() {
                const val = this.value();
                if (!val)
                    return '#3b82f6';
                // If already hex
                if (val.startsWith('#'))
                    return val;
                // Try to convert from oklch/rgb/hsl
                return this.color_to_hex(val) || '#3b82f6';
            }
            // Convert color to hex using canvas
            color_to_hex(color) {
                try {
                    const ctx = document.createElement('canvas').getContext('2d');
                    if (!ctx)
                        return null;
                    ctx.fillStyle = color;
                    return ctx.fillStyle;
                }
                catch (e) {
                    return null;
                }
            }
            // Convert hex to oklch (approximate)
            hex_to_oklch(hex) {
                // Remove # if present
                hex = hex.replace('#', '');
                // Parse RGB
                const r = parseInt(hex.slice(0, 2), 16) / 255;
                const g = parseInt(hex.slice(2, 4), 16) / 255;
                const b = parseInt(hex.slice(4, 6), 16) / 255;
                // Simple approximation: convert to lightness and chroma
                const max = Math.max(r, g, b);
                const min = Math.min(r, g, b);
                const l = (max + min) / 2;
                let h = 0;
                let c = 0;
                if (max !== min) {
                    c = max - min;
                    if (max === r) {
                        h = ((g - b) / c + (g < b ? 6 : 0)) * 60;
                    }
                    else if (max === g) {
                        h = ((b - r) / c + 2) * 60;
                    }
                    else {
                        h = ((r - g) / c + 4) * 60;
                    }
                }
                // Convert to oklch format (approximation)
                const lightness = Math.round(l * 100);
                const chroma = (c * 0.2).toFixed(2);
                const hue = Math.round(h);
                return `oklch(${lightness}% ${chroma} ${hue}deg)`;
            }
            // Handle picker input
            picker_input() {
                const input = this.Picker().dom_node();
                const hex = input.value;
                // Try to keep the current format
                const current = this.value();
                if (current.startsWith('oklch')) {
                    // Convert hex to oklch
                    this.value(this.hex_to_oklch(hex));
                }
                else if (current.startsWith('rgb')) {
                    // Convert hex to rgb
                    const r = parseInt(hex.slice(1, 3), 16);
                    const g = parseInt(hex.slice(3, 5), 16);
                    const b = parseInt(hex.slice(5, 7), 16);
                    this.value(`rgb(${r}, ${g}, ${b})`);
                }
                else {
                    // Use hex
                    this.value(hex);
                }
            }
            Picker() {
                const picker = new this.$.$mol_view();
                picker.dom_name = () => 'input';
                picker.attr = () => ({
                    type: 'color',
                    value: this.hex_value(),
                });
                picker.event = () => ({
                    input: (e) => {
                        const target = e.target;
                        const hex = target.value;
                        // Try to preserve format
                        const current = this.value();
                        if (current.startsWith('oklch')) {
                            this.value(this.hex_to_oklch(hex));
                        }
                        else if (current.startsWith('rgb')) {
                            const r = parseInt(hex.slice(1, 3), 16);
                            const g = parseInt(hex.slice(3, 5), 16);
                            const b = parseInt(hex.slice(5, 7), 16);
                            this.value(`rgb(${r}, ${g}, ${b})`);
                        }
                        else {
                            this.value(hex);
                        }
                    },
                });
                return picker;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_app_color.prototype, "hex_value", null);
        __decorate([
            $mol_mem
        ], $eve_app_color.prototype, "Picker", null);
        $$.$eve_app_color = $eve_app_color;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem, px } = $mol_style_unit;
        $mol_style_define($eve_app_color, {
            display: 'flex',
            flex: {
                direction: 'row',
                wrap: 'nowrap',
            },
            gap: $mol_gap.text,
            alignItems: 'center',
            Input: {
                flex: {
                    grow: 1,
                },
            },
            Picker_wrapper: {
                flex: {
                    shrink: 0,
                },
            },
            Picker: {
                width: px(40),
                height: px(40),
                border: {
                    width: 0,
                },
                borderRadius: px(4),
                cursor: 'pointer',
                padding: 0,
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_labeler) = class $mol_labeler extends ($.$mol_list) {
		label(){
			return [(this.title())];
		}
		Label(){
			const obj = new this.$.$mol_view();
			(obj.minimal_height) = () => (32);
			(obj.sub) = () => ((this.label()));
			return obj;
		}
		content(){
			return [];
		}
		Content(){
			const obj = new this.$.$mol_view();
			(obj.minimal_height) = () => (24);
			(obj.sub) = () => ((this.content()));
			return obj;
		}
		rows(){
			return [(this.Label()), (this.Content())];
		}
	};
	($mol_mem(($.$mol_labeler.prototype), "Label"));
	($mol_mem(($.$mol_labeler.prototype), "Content"));


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/labeler/labeler.view.css", "[mol_labeler] {\n\tdisplay: flex;\n\tflex-direction: column;\n\talign-items: stretch;\n\tcursor: inherit;\n}\n\n[mol_labeler_label] {\n\tmin-height: 2rem;\n\tcolor: var(--mol_theme_shade);\n\tpadding: 0;\n\tpadding-top: .5rem;\n\tpadding-inline: .75rem;\n\tgap: 0 var(--mol_gap_block);\n\tflex-wrap: wrap;\n}\n\n[mol_labeler_content] {\n\tdisplay: flex;\n\tpadding: var(--mol_gap_text);\n\tmin-height: 2.5rem;\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_form_field) = class $mol_form_field extends ($.$mol_labeler) {
		state(){
			return null;
		}
		name(){
			return "";
		}
		bid(){
			return "";
		}
		Bid(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.bid())]);
			return obj;
		}
		control(){
			return null;
		}
		attr(){
			return {...(super.attr()), "mol_form_field_state": (this.state())};
		}
		bids(){
			return [];
		}
		label(){
			return [(this.name()), (this.Bid())];
		}
		content(){
			return [(this.control())];
		}
	};
	($mol_mem(($.$mol_form_field.prototype), "Bid"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_form_demo
         */
        class $mol_form_field extends $.$mol_form_field {
            state() {
                return $mol_error_fence(() => this.bid() ? 'bid' : null, e => e, p => null // do not flash all form field if bid is async
                );
            }
            label() {
                // flash label if bids async
                // bid handles error - prevent hiding label on first fetch error
                this.bid();
                return super.label();
            }
            bid() {
                return $mol_error_fence(() => this.bids().filter(Boolean)[0] ?? '', e => ($mol_fail_log(e), this.$.$mol_error_message(e)));
            }
        }
        __decorate([
            $mol_mem
        ], $mol_form_field.prototype, "bid", null);
        $$.$mol_form_field = $mol_form_field;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/form/field/field.view.css", "[mol_form_field] {\n\talign-items: stretch;\n}\n\n[mol_form_field_bid] {\n\tcolor: var(--mol_theme_focus);\n\tdisplay: inline-block;\n\ttext-shadow: 0 0;\n}\n\n[mol_form_field_content] {\n\tborder-radius: var(--mol_gap_round);\n}\n");
})($ || ($ = {}));

;
	($.$mol_icon_tick) = class $mol_icon_tick extends ($.$mol_icon) {
		path(){
			return "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z";
		}
	};


;
"use strict";


;
	($.$mol_check_box) = class $mol_check_box extends ($.$mol_check) {
		Icon(){
			const obj = new this.$.$mol_icon_tick();
			return obj;
		}
	};
	($mol_mem(($.$mol_check_box.prototype), "Icon"));


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/check/box/box.view.css", "[mol_check_box_icon] {\n\tborder-radius: var(--mol_gap_round);\n\tbox-shadow: inset 0 0 0 1px var(--mol_theme_line);\n\tcolor: var(--mol_theme_shade);\n\theight: 1rem;\n\talign-self: center;\n}\n\n[mol_check]:not([mol_check_checked]) > [mol_check_box_icon] {\n\tfill: transparent;\n}\n\n[mol_check]:not([disabled]) > [mol_check_box_icon] {\n\tbackground: var(--mol_theme_field);\n\tcolor: var(--mol_theme_text);\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$mol_button_major) = class $mol_button_major extends ($.$mol_button_minor) {
		theme(){
			return "$mol_theme_base";
		}
	};


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/button/major/major.view.css", "[mol_button_major] {\n\tbackground-color: var(--mol_theme_back);\n\tcolor: var(--mol_theme_text);\n}\n");
})($ || ($ = {}));

;
"use strict";


;
	($.$eve_app_demo) = class $eve_app_demo extends ($.$eve_page) {
		Settings(){
			const obj = new this.$.$mol_button_minor();
			(obj.title) = () => ("Settings");
			return obj;
		}
		Profile(){
			const obj = new this.$.$mol_button_minor();
			(obj.title) = () => ("Profile");
			return obj;
		}
		Welcome_title_text(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Welcome to Theme Editor");
			return obj;
		}
		Welcome_title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Welcome_title_text())]);
			return obj;
		}
		Welcome_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("This is a complete preview of your theme. \nAll components are rendered with your custom colors.\nTry changing the colors in the editor to see live updates!");
			return obj;
		}
		Welcome_section(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Welcome_title()), (this.Welcome_text())]);
			return obj;
		}
		Careve_title_text(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Cards Preview");
			return obj;
		}
		Careve_title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Careve_title_text())]);
			return obj;
		}
		Card1_title(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Card 1");
			return obj;
		}
		Card1_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("This is a sample card with some text content.");
			return obj;
		}
		Card1(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Card1_title()), (this.Card1_text())]);
			return obj;
		}
		Card2_title(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Card 2");
			return obj;
		}
		Card2_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Another card to show how themes apply.");
			return obj;
		}
		Card2(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Card2_title()), (this.Card2_text())]);
			return obj;
		}
		Card3_title(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Card 3");
			return obj;
		}
		Card3_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Cards can have different content and styles.");
			return obj;
		}
		Card3(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Card3_title()), (this.Card3_text())]);
			return obj;
		}
		Careve_row(){
			const obj = new this.$.$mol_row();
			(obj.sub) = () => ([
				(this.Card1()), 
				(this.Card2()), 
				(this.Card3())
			]);
			return obj;
		}
		Careve_section(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([(this.Careve_title()), (this.Careve_row())]);
			return obj;
		}
		Forms_title_text(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Forms & Inputs");
			return obj;
		}
		Forms_title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Forms_title_text())]);
			return obj;
		}
		demo_name(next){
			if(next !== undefined) return next;
			return "";
		}
		Name_input(){
			const obj = new this.$.$mol_string();
			(obj.hint) = () => ("Enter your name");
			(obj.value) = (next) => ((this.demo_name(next)));
			return obj;
		}
		Name_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Name");
			(obj.Content) = () => ((this.Name_input()));
			return obj;
		}
		demo_email(next){
			if(next !== undefined) return next;
			return "";
		}
		Email_input(){
			const obj = new this.$.$mol_string();
			(obj.hint) = () => ("your@email.com");
			(obj.value) = (next) => ((this.demo_email(next)));
			return obj;
		}
		Email_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Email");
			(obj.Content) = () => ((this.Email_input()));
			return obj;
		}
		demo_message(next){
			if(next !== undefined) return next;
			return "";
		}
		Message_input(){
			const obj = new this.$.$mol_textarea();
			(obj.hint) = () => ("Your message...");
			(obj.value) = (next) => ((this.demo_message(next)));
			return obj;
		}
		Message_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Message");
			(obj.Content) = () => ((this.Message_input()));
			return obj;
		}
		demo_check1(next){
			if(next !== undefined) return next;
			return false;
		}
		Check1(){
			const obj = new this.$.$mol_check_box();
			(obj.title) = () => ("Option 1");
			(obj.checked) = (next) => ((this.demo_check1(next)));
			return obj;
		}
		demo_check2(next){
			if(next !== undefined) return next;
			return false;
		}
		Check2(){
			const obj = new this.$.$mol_check_box();
			(obj.title) = () => ("Option 2");
			(obj.checked) = (next) => ((this.demo_check2(next)));
			return obj;
		}
		demo_check3(next){
			if(next !== undefined) return next;
			return false;
		}
		Check3(){
			const obj = new this.$.$mol_check_box();
			(obj.title) = () => ("Option 3");
			(obj.checked) = (next) => ((this.demo_check3(next)));
			return obj;
		}
		Options_row(){
			const obj = new this.$.$mol_row();
			(obj.sub) = () => ([
				(this.Check1()), 
				(this.Check2()), 
				(this.Check3())
			]);
			return obj;
		}
		Submit_button(){
			const obj = new this.$.$mol_button_major();
			(obj.title) = () => ("Submit");
			return obj;
		}
		Cancel_button(){
			const obj = new this.$.$mol_button_minor();
			(obj.title) = () => ("Cancel");
			return obj;
		}
		Buttons_row(){
			const obj = new this.$.$mol_row();
			(obj.sub) = () => ([(this.Submit_button()), (this.Cancel_button())]);
			return obj;
		}
		Form_demo(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([
				(this.Name_field()), 
				(this.Email_field()), 
				(this.Message_field()), 
				(this.Options_row()), 
				(this.Buttons_row())
			]);
			return obj;
		}
		Forms_section(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([(this.Forms_title()), (this.Form_demo())]);
			return obj;
		}
		Table_title_text(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Table Example");
			return obj;
		}
		Table_title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Table_title_text())]);
			return obj;
		}
		Header1(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Name");
			return obj;
		}
		Header2(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Status");
			return obj;
		}
		Header3(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Value");
			return obj;
		}
		Table_header(){
			const obj = new this.$.$mol_row();
			(obj.sub) = () => ([
				(this.Header1()), 
				(this.Header2()), 
				(this.Header3())
			]);
			return obj;
		}
		Row1_col1_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Item 1");
			return obj;
		}
		Row1_col1(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Row1_col1_text())]);
			return obj;
		}
		Row1_col2_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Active");
			return obj;
		}
		Row1_col2(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Row1_col2_text())]);
			return obj;
		}
		Row1_col3_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("100");
			return obj;
		}
		Row1_col3(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Row1_col3_text())]);
			return obj;
		}
		Table_row1(){
			const obj = new this.$.$mol_row();
			(obj.sub) = () => ([
				(this.Row1_col1()), 
				(this.Row1_col2()), 
				(this.Row1_col3())
			]);
			return obj;
		}
		Row2_col1_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Item 2");
			return obj;
		}
		Row2_col1(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Row2_col1_text())]);
			return obj;
		}
		Row2_col2_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Pending");
			return obj;
		}
		Row2_col2(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Row2_col2_text())]);
			return obj;
		}
		Row2_col3_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("250");
			return obj;
		}
		Row2_col3(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Row2_col3_text())]);
			return obj;
		}
		Table_row2(){
			const obj = new this.$.$mol_row();
			(obj.sub) = () => ([
				(this.Row2_col1()), 
				(this.Row2_col2()), 
				(this.Row2_col3())
			]);
			return obj;
		}
		Row3_col1_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Item 3");
			return obj;
		}
		Row3_col1(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Row3_col1_text())]);
			return obj;
		}
		Row3_col2_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Complete");
			return obj;
		}
		Row3_col2(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Row3_col2_text())]);
			return obj;
		}
		Row3_col3_text(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("500");
			return obj;
		}
		Row3_col3(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Row3_col3_text())]);
			return obj;
		}
		Table_row3(){
			const obj = new this.$.$mol_row();
			(obj.sub) = () => ([
				(this.Row3_col1()), 
				(this.Row3_col2()), 
				(this.Row3_col3())
			]);
			return obj;
		}
		Table_demo(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([
				(this.Table_header()), 
				(this.Table_row1()), 
				(this.Table_row2()), 
				(this.Table_row3())
			]);
			return obj;
		}
		Table_section(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([(this.Table_title()), (this.Table_demo())]);
			return obj;
		}
		Demo_content(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([
				(this.Welcome_section()), 
				(this.Careve_section()), 
				(this.Forms_section()), 
				(this.Table_section())
			]);
			return obj;
		}
		title(){
			return "Demo Website";
		}
		tools(){
			return [(this.Settings()), (this.Profile())];
		}
		body(){
			return [(this.Demo_content())];
		}
	};
	($mol_mem(($.$eve_app_demo.prototype), "Settings"));
	($mol_mem(($.$eve_app_demo.prototype), "Profile"));
	($mol_mem(($.$eve_app_demo.prototype), "Welcome_title_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Welcome_title"));
	($mol_mem(($.$eve_app_demo.prototype), "Welcome_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Welcome_section"));
	($mol_mem(($.$eve_app_demo.prototype), "Careve_title_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Careve_title"));
	($mol_mem(($.$eve_app_demo.prototype), "Card1_title"));
	($mol_mem(($.$eve_app_demo.prototype), "Card1_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Card1"));
	($mol_mem(($.$eve_app_demo.prototype), "Card2_title"));
	($mol_mem(($.$eve_app_demo.prototype), "Card2_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Card2"));
	($mol_mem(($.$eve_app_demo.prototype), "Card3_title"));
	($mol_mem(($.$eve_app_demo.prototype), "Card3_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Card3"));
	($mol_mem(($.$eve_app_demo.prototype), "Careve_row"));
	($mol_mem(($.$eve_app_demo.prototype), "Careve_section"));
	($mol_mem(($.$eve_app_demo.prototype), "Forms_title_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Forms_title"));
	($mol_mem(($.$eve_app_demo.prototype), "demo_name"));
	($mol_mem(($.$eve_app_demo.prototype), "Name_input"));
	($mol_mem(($.$eve_app_demo.prototype), "Name_field"));
	($mol_mem(($.$eve_app_demo.prototype), "demo_email"));
	($mol_mem(($.$eve_app_demo.prototype), "Email_input"));
	($mol_mem(($.$eve_app_demo.prototype), "Email_field"));
	($mol_mem(($.$eve_app_demo.prototype), "demo_message"));
	($mol_mem(($.$eve_app_demo.prototype), "Message_input"));
	($mol_mem(($.$eve_app_demo.prototype), "Message_field"));
	($mol_mem(($.$eve_app_demo.prototype), "demo_check1"));
	($mol_mem(($.$eve_app_demo.prototype), "Check1"));
	($mol_mem(($.$eve_app_demo.prototype), "demo_check2"));
	($mol_mem(($.$eve_app_demo.prototype), "Check2"));
	($mol_mem(($.$eve_app_demo.prototype), "demo_check3"));
	($mol_mem(($.$eve_app_demo.prototype), "Check3"));
	($mol_mem(($.$eve_app_demo.prototype), "Options_row"));
	($mol_mem(($.$eve_app_demo.prototype), "Submit_button"));
	($mol_mem(($.$eve_app_demo.prototype), "Cancel_button"));
	($mol_mem(($.$eve_app_demo.prototype), "Buttons_row"));
	($mol_mem(($.$eve_app_demo.prototype), "Form_demo"));
	($mol_mem(($.$eve_app_demo.prototype), "Forms_section"));
	($mol_mem(($.$eve_app_demo.prototype), "Table_title_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Table_title"));
	($mol_mem(($.$eve_app_demo.prototype), "Header1"));
	($mol_mem(($.$eve_app_demo.prototype), "Header2"));
	($mol_mem(($.$eve_app_demo.prototype), "Header3"));
	($mol_mem(($.$eve_app_demo.prototype), "Table_header"));
	($mol_mem(($.$eve_app_demo.prototype), "Row1_col1_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Row1_col1"));
	($mol_mem(($.$eve_app_demo.prototype), "Row1_col2_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Row1_col2"));
	($mol_mem(($.$eve_app_demo.prototype), "Row1_col3_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Row1_col3"));
	($mol_mem(($.$eve_app_demo.prototype), "Table_row1"));
	($mol_mem(($.$eve_app_demo.prototype), "Row2_col1_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Row2_col1"));
	($mol_mem(($.$eve_app_demo.prototype), "Row2_col2_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Row2_col2"));
	($mol_mem(($.$eve_app_demo.prototype), "Row2_col3_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Row2_col3"));
	($mol_mem(($.$eve_app_demo.prototype), "Table_row2"));
	($mol_mem(($.$eve_app_demo.prototype), "Row3_col1_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Row3_col1"));
	($mol_mem(($.$eve_app_demo.prototype), "Row3_col2_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Row3_col2"));
	($mol_mem(($.$eve_app_demo.prototype), "Row3_col3_text"));
	($mol_mem(($.$eve_app_demo.prototype), "Row3_col3"));
	($mol_mem(($.$eve_app_demo.prototype), "Table_row3"));
	($mol_mem(($.$eve_app_demo.prototype), "Table_demo"));
	($mol_mem(($.$eve_app_demo.prototype), "Table_section"));
	($mol_mem(($.$eve_app_demo.prototype), "Demo_content"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { rem, px } = $mol_style_unit;
        $mol_style_define($eve_app_demo, {
            Demo_content: {
                gap: $mol_gap.block,
                padding: $mol_gap.block,
            },
            Welcome_section: {
                padding: $mol_gap.block,
                background: {
                    color: $mol_theme.card,
                },
                borderRadius: px(8),
            },
            Welcome_title: {
                fontSize: rem(1.5),
                fontWeight: 'bold',
                margin: {
                    bottom: $mol_gap.block,
                },
            },
            Careve_section: {
                gap: $mol_gap.block,
            },
            Careve_title: {
                fontSize: rem(1.25),
                fontWeight: 'bold',
                padding: $mol_gap.block,
            },
            Careve_row: {
                gap: $mol_gap.block,
                flex: {
                    wrap: 'wrap',
                },
            },
            Card1: {
                flex: {
                    basis: rem(15),
                    grow: 1,
                },
                padding: $mol_gap.block,
                background: {
                    color: $mol_theme.card,
                },
                borderRadius: px(8),
                border: {
                    width: px(1),
                    style: 'solid',
                    color: $mol_theme.line,
                },
            },
            Card2: {
                flex: {
                    basis: rem(15),
                    grow: 1,
                },
                padding: $mol_gap.block,
                background: {
                    color: $mol_theme.card,
                },
                borderRadius: px(8),
                border: {
                    width: px(1),
                    style: 'solid',
                    color: $mol_theme.line,
                },
            },
            Card3: {
                flex: {
                    basis: rem(15),
                    grow: 1,
                },
                padding: $mol_gap.block,
                background: {
                    color: $mol_theme.card,
                },
                borderRadius: px(8),
                border: {
                    width: px(1),
                    style: 'solid',
                    color: $mol_theme.line,
                },
            },
            Card1_title: {
                fontSize: rem(1.1),
                fontWeight: '600',
                margin: {
                    bottom: $mol_gap.text,
                },
            },
            Card2_title: {
                fontSize: rem(1.1),
                fontWeight: '600',
                margin: {
                    bottom: $mol_gap.text,
                },
            },
            Card3_title: {
                fontSize: rem(1.1),
                fontWeight: '600',
                margin: {
                    bottom: $mol_gap.text,
                },
            },
            Forms_section: {
                gap: $mol_gap.block,
            },
            Forms_title: {
                fontSize: rem(1.25),
                fontWeight: 'bold',
                padding: $mol_gap.block,
            },
            Form_demo: {
                gap: $mol_gap.block,
                padding: $mol_gap.block,
                background: {
                    color: $mol_theme.card,
                },
                borderRadius: px(8),
            },
            Options_row: {
                gap: $mol_gap.block,
                flex: {
                    wrap: 'wrap',
                },
            },
            Buttons_row: {
                gap: $mol_gap.block,
            },
            Table_section: {
                gap: $mol_gap.block,
            },
            Table_title: {
                fontSize: rem(1.25),
                fontWeight: 'bold',
                padding: $mol_gap.block,
            },
            Table_demo: {
                gap: px(1),
                background: {
                    color: $mol_theme.line,
                },
                border: {
                    width: px(1),
                    style: 'solid',
                    color: $mol_theme.line,
                },
                borderRadius: px(8),
            },
            Table_header: {
                background: {
                    color: $mol_theme.card,
                },
                fontWeight: 'bold',
                padding: $mol_gap.block,
                gap: px(1),
            },
            Table_row1: {
                background: {
                    color: $mol_theme.back,
                },
                padding: $mol_gap.block,
                gap: px(1),
            },
            Table_row2: {
                background: {
                    color: $mol_theme.back,
                },
                padding: $mol_gap.block,
                gap: px(1),
            },
            Table_row3: {
                background: {
                    color: $mol_theme.back,
                },
                padding: $mol_gap.block,
                gap: px(1),
            },
            Header1: {
                flex: {
                    grow: 1,
                    basis: 0,
                },
            },
            Header2: {
                flex: {
                    grow: 1,
                    basis: 0,
                },
            },
            Header3: {
                flex: {
                    grow: 1,
                    basis: 0,
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_themer_colors) = class $eve_app_page_themer_colors extends ($.$mol_row) {
		Controls_title_text(){
			const obj = new this.$.$mol_dimmer();
			return obj;
		}
		Controls_title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Controls_title_text())]);
			return obj;
		}
		Backgrouneve_title_text(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Backgrounds");
			return obj;
		}
		Backgrouneve_title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Backgrouneve_title_text())]);
			return obj;
		}
		color_back(next){
			if(next !== undefined) return next;
			return "oklch(20% .01 240deg)";
		}
		Back_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_back(next)));
			return obj;
		}
		Back_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Background");
			(obj.Content) = () => ((this.Back_color()));
			return obj;
		}
		color_card(next){
			if(next !== undefined) return next;
			return "oklch(30% .05 240deg / .25)";
		}
		Card_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_card(next)));
			return obj;
		}
		Card_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Card");
			(obj.Content) = () => ((this.Card_color()));
			return obj;
		}
		color_field(next){
			if(next !== undefined) return next;
			return "oklch(15% 0 240deg / .25)";
		}
		Field_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_field(next)));
			return obj;
		}
		Field_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Field");
			(obj.Content) = () => ((this.Field_color()));
			return obj;
		}
		color_hover(next){
			if(next !== undefined) return next;
			return "oklch(70% 0 240deg / .1)";
		}
		Hover_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_hover(next)));
			return obj;
		}
		Hover_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Hover");
			(obj.Content) = () => ((this.Hover_color()));
			return obj;
		}
		Backgrouneve_section(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([
				(this.Backgrouneve_title()), 
				(this.Back_field()), 
				(this.Card_field()), 
				(this.Field_field()), 
				(this.Hover_field())
			]);
			return obj;
		}
		Text_title_text(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Text Colors");
			return obj;
		}
		Text_title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Text_title_text())]);
			return obj;
		}
		color_text(next){
			if(next !== undefined) return next;
			return "oklch(80% 0 240deg)";
		}
		Text_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_text(next)));
			return obj;
		}
		Text_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Text");
			(obj.Content) = () => ((this.Text_color()));
			return obj;
		}
		color_shade(next){
			if(next !== undefined) return next;
			return "oklch(60% 0 240deg)";
		}
		Shade_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_shade(next)));
			return obj;
		}
		Shade_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Shade");
			(obj.Content) = () => ((this.Shade_color()));
			return obj;
		}
		color_line(next){
			if(next !== undefined) return next;
			return "oklch(60% 0 240deg / .25)";
		}
		Line_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_line(next)));
			return obj;
		}
		Line_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Line");
			(obj.Content) = () => ((this.Line_color()));
			return obj;
		}
		color_focus(next){
			if(next !== undefined) return next;
			return "oklch(80% .2 60deg)";
		}
		Focus_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_focus(next)));
			return obj;
		}
		Focus_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Focus");
			(obj.Content) = () => ((this.Focus_color()));
			return obj;
		}
		Text_section(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([
				(this.Text_title()), 
				(this.Text_field()), 
				(this.Shade_field()), 
				(this.Line_field()), 
				(this.Focus_field())
			]);
			return obj;
		}
		Controls_section_title_text(){
			const obj = new this.$.$mol_dimmer();
			(obj.haystack) = () => ("Control Colors");
			return obj;
		}
		Controls_section_title(){
			const obj = new this.$.$mol_view();
			(obj.sub) = () => ([(this.Controls_section_title_text())]);
			return obj;
		}
		color_control(next){
			if(next !== undefined) return next;
			return "oklch(70% .1 240deg)";
		}
		Control_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_control(next)));
			return obj;
		}
		Control_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Control");
			(obj.Content) = () => ((this.Control_color()));
			return obj;
		}
		color_current(next){
			if(next !== undefined) return next;
			return "oklch(70% .2 150deg)";
		}
		Current_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_current(next)));
			return obj;
		}
		Current_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Current");
			(obj.Content) = () => ((this.Current_color()));
			return obj;
		}
		color_special(next){
			if(next !== undefined) return next;
			return "oklch(70% .2 330deg)";
		}
		Special_color(){
			const obj = new this.$.$eve_app_color();
			(obj.value) = (next) => ((this.color_special(next)));
			return obj;
		}
		Special_field(){
			const obj = new this.$.$mol_form_field();
			(obj.name) = () => ("Special");
			(obj.Content) = () => ((this.Special_color()));
			return obj;
		}
		Controls_section(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([
				(this.Controls_section_title()), 
				(this.Control_field()), 
				(this.Current_field()), 
				(this.Special_field())
			]);
			return obj;
		}
		Controls_inner(){
			const obj = new this.$.$mol_list();
			(obj.rows) = () => ([
				(this.Controls_title()), 
				(this.Backgrouneve_section()), 
				(this.Text_section()), 
				(this.Controls_section())
			]);
			return obj;
		}
		Controls(){
			const obj = new this.$.$mol_scroll();
			(obj.sub) = () => ([(this.Controls_inner())]);
			return obj;
		}
		Demo_site(){
			const obj = new this.$.$eve_app_demo();
			return obj;
		}
		Preview_inner(){
			const obj = new this.$.$mol_view();
			(obj.style) = () => ({
				"--mol_theme_back": (this.color_back()), 
				"--mol_theme_card": (this.color_card()), 
				"--mol_theme_field": (this.color_field()), 
				"--mol_theme_hover": (this.color_hover()), 
				"--mol_theme_text": (this.color_text()), 
				"--mol_theme_shade": (this.color_shade()), 
				"--mol_theme_line": (this.color_line()), 
				"--mol_theme_focus": (this.color_focus()), 
				"--mol_theme_control": (this.color_control()), 
				"--mol_theme_current": (this.color_current()), 
				"--mol_theme_special": (this.color_special())
			});
			(obj.sub) = () => ([(this.Demo_site())]);
			return obj;
		}
		Preview(){
			const obj = new this.$.$mol_scroll();
			(obj.sub) = () => ([(this.Preview_inner())]);
			return obj;
		}
		sub(){
			return [(this.Controls()), (this.Preview())];
		}
	};
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Controls_title_text"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Controls_title"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Backgrouneve_title_text"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Backgrouneve_title"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_back"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Back_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Back_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_card"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Card_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Card_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Field_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Field_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_hover"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Hover_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Hover_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Backgrouneve_section"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Text_title_text"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Text_title"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_text"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Text_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Text_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_shade"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Shade_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Shade_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_line"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Line_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Line_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_focus"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Focus_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Focus_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Text_section"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Controls_section_title_text"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Controls_section_title"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_control"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Control_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Control_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_current"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Current_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Current_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "color_special"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Special_color"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Special_field"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Controls_section"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Controls_inner"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Controls"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Demo_site"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Preview_inner"));
	($mol_mem(($.$eve_app_page_themer_colors.prototype), "Preview"));


;
	($.$mol_status) = class $mol_status extends ($.$mol_view) {
		message(){
			return "";
		}
		status(){
			return (this.title());
		}
		minimal_height(){
			return 24;
		}
		minimal_width(){
			return 0;
		}
		sub(){
			return [(this.message())];
		}
	};


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $mol_status extends $.$mol_status {
            message() {
                try {
                    return this.status() ?? null;
                }
                catch (error) {
                    if (error instanceof Promise)
                        $mol_fail_hidden(error);
                    $mol_fail_log(error);
                    return error.message;
                }
            }
        }
        $$.$mol_status = $mol_status;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/status/status.view.css", "[mol_status] {\n\tpadding: var(--mol_gap_text);\n\tborder-radius: var(--mol_gap_round);\n\tdisplay: block;\n\tflex-shrink: 1;\n\tword-wrap: break-word;\n}\n\n[mol_status]:not([mol_view_error=\"Promise\"]) {\n\tcolor: var(--mol_theme_focus);\n}\n\n[mol_status]:not([mol_view_error=\"Promise\"]):empty {\n\tdisplay: none;\n}\n");
})($ || ($ = {}));

;
	($.$mol_form) = class $mol_form extends ($.$mol_list) {
		keydown(next){
			if(next !== undefined) return next;
			return null;
		}
		form_invalid(){
			return (this.$.$mol_locale.text("$mol_form_form_invalid"));
		}
		form_fields(){
			return [];
		}
		body(){
			return (this.form_fields());
		}
		Body(){
			const obj = new this.$.$mol_list();
			(obj.sub) = () => ((this.body()));
			return obj;
		}
		submit_title(){
			return (this.$.$mol_locale.text("$mol_form_submit_title"));
		}
		submit_hint(){
			return "";
		}
		submit_activate(next){
			return (this.Submit().activate(next));
		}
		submit(next){
			if(next !== undefined) return next;
			return null;
		}
		Submit(){
			const obj = new this.$.$mol_button_major();
			(obj.title) = () => ((this.submit_title()));
			(obj.hint) = () => ((this.submit_hint()));
			(obj.click) = (next) => ((this.submit(next)));
			return obj;
		}
		result(next){
			if(next !== undefined) return next;
			return null;
		}
		Result(){
			const obj = new this.$.$mol_status();
			(obj.message) = () => ((this.result()));
			return obj;
		}
		buttons(){
			return [(this.Submit()), (this.Result())];
		}
		foot(){
			return (this.buttons());
		}
		Foot(){
			const obj = new this.$.$mol_row();
			(obj.sub) = () => ((this.foot()));
			return obj;
		}
		submit_allowed(){
			return true;
		}
		submit_blocked(){
			return false;
		}
		event(){
			return {...(super.event()), "keydown": (next) => (this.keydown(next))};
		}
		save(next){
			if(next !== undefined) return next;
			return null;
		}
		message_done(){
			return (this.$.$mol_locale.text("$mol_form_message_done"));
		}
		errors(){
			return {"Form invalid": (this.form_invalid())};
		}
		rows(){
			return [(this.Body()), (this.Foot())];
		}
	};
	($mol_mem(($.$mol_form.prototype), "keydown"));
	($mol_mem(($.$mol_form.prototype), "Body"));
	($mol_mem(($.$mol_form.prototype), "submit"));
	($mol_mem(($.$mol_form.prototype), "Submit"));
	($mol_mem(($.$mol_form.prototype), "result"));
	($mol_mem(($.$mol_form.prototype), "Result"));
	($mol_mem(($.$mol_form.prototype), "Foot"));
	($mol_mem(($.$mol_form.prototype), "save"));


;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/form/form.view.css", "[mol_form] {\r\n\tgap: var(--mol_gap_block);\r\n}\r\n\r\n[mol_form_body] {\r\n\tgap: var(--mol_gap_block);\r\n}");
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Form, that contains form fields and action buttons.
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_form_demo
         */
        class $mol_form extends $.$mol_form {
            form_fields() {
                return [...this.view_find(view => view instanceof $mol_form_field)]
                    .map(path => path[path.length - 1]);
            }
            submit_allowed() {
                return this.form_fields().every(field => !field.bid());
            }
            submit_blocked() {
                return !this.submit_allowed();
            }
            keydown(next) {
                if (next.ctrlKey && next.keyCode === $mol_keyboard_code.enter && !this.submit_blocked())
                    this.submit(next);
            }
            result(next) {
                if (next instanceof Error)
                    next = this.errors()[next.message] || next.message || this.form_invalid();
                return next ?? '';
            }
            buttons() {
                return [
                    this.Submit(),
                    ...this.result() ? [this.Result()] : [],
                ];
            }
            submit(next) {
                try {
                    if (!this.submit_allowed()) {
                        throw new Error('Form invalid');
                    }
                    this.save(next);
                }
                catch (e) {
                    if ($mol_promise_like(e))
                        $mol_fail_hidden(e);
                    $mol_fail_log(e);
                    this.result(e);
                    return false;
                }
                this.result(this.message_done());
                return true;
            }
        }
        __decorate([
            $mol_mem
        ], $mol_form.prototype, "form_fields", null);
        __decorate([
            $mol_mem
        ], $mol_form.prototype, "submit_allowed", null);
        __decorate([
            $mol_mem
        ], $mol_form.prototype, "result", null);
        __decorate([
            $mol_mem
        ], $mol_form.prototype, "buttons", null);
        __decorate([
            $mol_action
        ], $mol_form.prototype, "submit", null);
        $$.$mol_form = $mol_form;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";


;
	($.$eve_app_page_themer_matrix_toggle) = class $eve_app_page_themer_matrix_toggle extends ($.$eve_button) {
		selected(next){
			if(next !== undefined) return next;
			return false;
		}
		attr(){
			return {...(super.attr()), "eve_selected": (this.selected())};
		}
	};
	($mol_mem(($.$eve_app_page_themer_matrix_toggle.prototype), "selected"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Образец ячейки матрицы: клик переключает выбор,
         * а состояние показывается атрибутом выбора на поверхности.
         */
        class $eve_app_page_themer_matrix_toggle extends $.$eve_app_page_themer_matrix_toggle {
            event_click(next) {
                if (next?.defaultPrevented)
                    return;
                this.selected(!this.selected());
                if (next)
                    next.preventDefault();
            }
        }
        $$.$eve_app_page_themer_matrix_toggle = $eve_app_page_themer_matrix_toggle;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_themer_matrix_cell) = class $eve_app_page_themer_matrix_cell extends ($.$eve_flex) {
		Not_selected(){
			const obj = new this.$.$eve_app_page_themer_matrix_toggle();
			(obj.variant) = () => ((this.sample_variant()));
			(obj.colors) = () => ((this.sample_color()));
			(obj.label) = () => ((this.label()));
			return obj;
		}
		Not_selected_caption(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("не выбран");
			(obj.text_role) = () => ("caption");
			return obj;
		}
		Not_selected_column(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.gap) = () => ("0.25rem");
			(obj.align_items) = () => ("center");
			(obj.sub) = () => ([(this.Not_selected()), (this.Not_selected_caption())]);
			return obj;
		}
		Selected(){
			const obj = new this.$.$eve_app_page_themer_matrix_toggle();
			(obj.variant) = () => ((this.sample_variant()));
			(obj.colors) = () => ((this.sample_color()));
			(obj.label) = () => ((this.label()));
			return obj;
		}
		Selected_caption(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("выбран");
			(obj.text_role) = () => ("caption");
			return obj;
		}
		Selected_column(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.gap) = () => ("0.25rem");
			(obj.align_items) = () => ("center");
			(obj.sub) = () => ([(this.Selected()), (this.Selected_caption())]);
			return obj;
		}
		direction(){
			return "row";
		}
		gap(){
			return "1rem";
		}
		size(){
			return "s";
		}
		colors(){
			return "low";
		}
		variant(){
			return "soft";
		}
		sample_variant(next){
			if(next !== undefined) return next;
			return "";
		}
		sample_color(next){
			if(next !== undefined) return next;
			return "";
		}
		label(next){
			if(next !== undefined) return next;
			return "";
		}
		sub(){
			return [(this.Not_selected_column()), (this.Selected_column())];
		}
	};
	($mol_mem(($.$eve_app_page_themer_matrix_cell.prototype), "Not_selected"));
	($mol_mem(($.$eve_app_page_themer_matrix_cell.prototype), "Not_selected_caption"));
	($mol_mem(($.$eve_app_page_themer_matrix_cell.prototype), "Not_selected_column"));
	($mol_mem(($.$eve_app_page_themer_matrix_cell.prototype), "Selected"));
	($mol_mem(($.$eve_app_page_themer_matrix_cell.prototype), "Selected_caption"));
	($mol_mem(($.$eve_app_page_themer_matrix_cell.prototype), "Selected_column"));
	($mol_mem(($.$eve_app_page_themer_matrix_cell.prototype), "sample_variant"));
	($mol_mem(($.$eve_app_page_themer_matrix_cell.prototype), "sample_color"));
	($mol_mem(($.$eve_app_page_themer_matrix_cell.prototype), "label"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_themer_matrix_cell extends $.$eve_app_page_themer_matrix_cell {
            // Правый образец сразу выбран: в ячейке видны оба состояния рядом
            Selected() {
                const obj = super.Selected();
                obj.selected(true);
                return obj;
            }
        }
        $$.$eve_app_page_themer_matrix_cell = $eve_app_page_themer_matrix_cell;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_themer_matrix) = class $eve_app_page_themer_matrix extends ($.$eve_flex) {
		Title(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Матрица состояний");
			(obj.text_role) = () => ("subheading");
			return obj;
		}
		Hint(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ("Каждая ячейка показывает пару состояний рядом: обычное и выбранное. Клик по образцу переключает выбор.");
			(obj.text_role) = () => ("body");
			return obj;
		}
		cell_variant(id){
			return "";
		}
		cell_color(id){
			return "";
		}
		cell_label(id){
			return "";
		}
		Cell(id){
			const obj = new this.$.$eve_app_page_themer_matrix_cell();
			(obj.sample_variant) = () => ((this.cell_variant(id)));
			(obj.sample_color) = () => ((this.cell_color(id)));
			(obj.label) = () => ((this.cell_label(id)));
			return obj;
		}
		Cells(){
			return [(this.Cell(id))];
		}
		Grid(){
			const obj = new this.$.$eve_flex();
			(obj.wrap) = () => ("wrap");
			(obj.gap) = () => ("1.5rem");
			(obj.sub) = () => ((this.Cells()));
			return obj;
		}
		direction(){
			return "column";
		}
		gap(){
			return "1rem";
		}
		sub(){
			return [
				(this.Title()), 
				(this.Hint()), 
				(this.Grid())
			];
		}
	};
	($mol_mem(($.$eve_app_page_themer_matrix.prototype), "Title"));
	($mol_mem(($.$eve_app_page_themer_matrix.prototype), "Hint"));
	($mol_mem_key(($.$eve_app_page_themer_matrix.prototype), "Cell"));
	($mol_mem(($.$eve_app_page_themer_matrix.prototype), "Grid"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /** Ключи ячеек матрицы: приём × роль, в порядке каталога комбинаций */
        $$.$eve_app_page_themer_matrix_cells = [
            'solid_primary', 'solid_secondary', 'solid_tertiary',
            'soft_primary', 'soft_secondary', 'soft_tertiary',
            'outline_primary', 'outline_secondary', 'outline_tertiary',
            'ghost_primary', 'ghost_secondary', 'ghost_tertiary',
            'text_primary', 'text_secondary', 'text_tertiary',
        ];
        /**
         * Матрица комбинаций: приём × роль, у каждой ячейки пара
         * обычного и выбранного состояний, как в каталоге гипотезы.
         */
        class $eve_app_page_themer_matrix extends $.$eve_app_page_themer_matrix {
            Cells() {
                return $$.$eve_app_page_themer_matrix_cells.map(key => this.Cell(key));
            }
            // Приём ячейки: текстовый вариант здесь гомолог варианта plane
            cell_variant(key) {
                return key.split('_')[0];
            }
            cell_color(key) {
                return key.split('_')[1];
            }
            // Подпись образца: имя комбинации роль-приём, как в каталоге гипотезы
            // Текстовый вариант подписывается строкой plane: это его гомолог
            cell_label(key) {
                const variant = this.cell_variant(key);
                return `${this.cell_color(key)}-${variant === 'text' ? 'plane' : variant}`;
            }
        }
        __decorate([
            $mol_mem
        ], $eve_app_page_themer_matrix.prototype, "Cells", null);
        $$.$eve_app_page_themer_matrix = $eve_app_page_themer_matrix;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_themer_sample) = class $eve_app_page_themer_sample extends ($.$eve_flex) {
		theme_name(next){
			if(next !== undefined) return next;
			return "";
		}
		Title(){
			const obj = new this.$.$eve_text();
			(obj.content) = () => ((this.theme_name()));
			(obj.text_role) = () => ("body");
			return obj;
		}
		Solid(){
			const obj = new this.$.$eve_button();
			(obj.colors) = () => ("primary");
			(obj.variant) = () => ("solid");
			(obj.label) = () => ("Primary");
			return obj;
		}
		Soft(){
			const obj = new this.$.$eve_button();
			(obj.colors) = () => ("primary");
			(obj.variant) = () => ("soft");
			(obj.label) = () => ("Soft");
			return obj;
		}
		Outline(){
			const obj = new this.$.$eve_button();
			(obj.colors) = () => ("primary");
			(obj.variant) = () => ("outline");
			(obj.label) = () => ("Outline");
			return obj;
		}
		Ghost(){
			const obj = new this.$.$eve_button();
			(obj.colors) = () => ("primary");
			(obj.variant) = () => ("ghost");
			(obj.label) = () => ("Ghost");
			return obj;
		}
		Danger(){
			const obj = new this.$.$eve_button();
			(obj.colors) = () => ("danger");
			(obj.variant) = () => ("solid");
			(obj.label) = () => ("Danger");
			return obj;
		}
		Success(){
			const obj = new this.$.$eve_button();
			(obj.colors) = () => ("success");
			(obj.variant) = () => ("soft");
			(obj.label) = () => ("Success");
			return obj;
		}
		Tools(){
			const obj = new this.$.$eve_flex();
			(obj.sub) = () => ([
				(this.Solid()), 
				(this.Soft()), 
				(this.Outline()), 
				(this.Ghost()), 
				(this.Danger()), 
				(this.Success())
			]);
			return obj;
		}
		theme_attr(next){
			if(next !== undefined) return next;
			return "";
		}
		direction(){
			return "column";
		}
		sub(){
			return [(this.Title()), (this.Tools())];
		}
	};
	($mol_mem(($.$eve_app_page_themer_sample.prototype), "theme_name"));
	($mol_mem(($.$eve_app_page_themer_sample.prototype), "Title"));
	($mol_mem(($.$eve_app_page_themer_sample.prototype), "Solid"));
	($mol_mem(($.$eve_app_page_themer_sample.prototype), "Soft"));
	($mol_mem(($.$eve_app_page_themer_sample.prototype), "Outline"));
	($mol_mem(($.$eve_app_page_themer_sample.prototype), "Ghost"));
	($mol_mem(($.$eve_app_page_themer_sample.prototype), "Danger"));
	($mol_mem(($.$eve_app_page_themer_sample.prototype), "Success"));
	($mol_mem(($.$eve_app_page_themer_sample.prototype), "Tools"));
	($mol_mem(($.$eve_app_page_themer_sample.prototype), "theme_attr"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_themer_sample extends $.$eve_app_page_themer_sample {
            // Тема применяется атрибутом на корне образца: так видно настройки темы вживую
            attr() {
                return {
                    ...super.attr(),
                    mol_theme: this.theme_attr(),
                };
            }
        }
        $$.$eve_app_page_themer_sample = $eve_app_page_themer_sample;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($eve_app_page_themer_sample, {
            padding: $mol_gap.block,
            gap: $mol_gap.space,
            borderRadius: $mol_style_unit.rem(1),
            background: {
                color: $eve_surface_get_token_surface_level_var('medium'),
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app_page_themer) = class $eve_app_page_themer extends ($.$eve_page) {
		Colors(){
			const obj = new this.$.$eve_app_page_themer_colors();
			return obj;
		}
		Matrix(){
			const obj = new this.$.$eve_app_page_themer_matrix();
			return obj;
		}
		sample_name(id){
			return "";
		}
		sample_attr(id){
			return "";
		}
		Theme_sample(id){
			const obj = new this.$.$eve_app_page_themer_sample();
			(obj.theme_name) = () => ((this.sample_name(id)));
			(obj.theme_attr) = () => ((this.sample_attr(id)));
			return obj;
		}
		theme_samples(){
			return [(this.Theme_sample(id))];
		}
		Themes(){
			const obj = new this.$.$eve_flex();
			(obj.direction) = () => ("column");
			(obj.sub) = () => ((this.theme_samples()));
			return obj;
		}
		title(){
			return "Themer";
		}
		Head(){
			return null;
		}
		body(){
			return [
				(this.Colors()), 
				(this.Matrix()), 
				(this.Themes())
			];
		}
	};
	($mol_mem(($.$eve_app_page_themer.prototype), "Colors"));
	($mol_mem(($.$eve_app_page_themer.prototype), "Matrix"));
	($mol_mem_key(($.$eve_app_page_themer.prototype), "Theme_sample"));
	($mol_mem(($.$eve_app_page_themer.prototype), "Themes"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        class $eve_app_page_themer extends $.$eve_app_page_themer {
            theme_samples() {
                return $eve_palette_theme_presets.map(theme => this.Theme_sample(theme.name));
            }
            sample_name(name) {
                const theme = $eve_palette_theme_presets.find(theme => theme.name === name);
                return theme ? theme.title : name;
            }
            // Значение атрибута темы: под ним включается пресет
            sample_attr(name) {
                const theme = $eve_palette_theme_presets.find(theme => theme.name === name);
                return theme ? theme.names[0] : '';
            }
        }
        __decorate([
            $mol_mem
        ], $eve_app_page_themer.prototype, "theme_samples", null);
        $$.$eve_app_page_themer = $eve_app_page_themer;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";

;
	($.$mol_check_list) = class $mol_check_list extends ($.$mol_view) {
		option_checked(id, next){
			if(next !== undefined) return next;
			return false;
		}
		option_title(id){
			return "";
		}
		option_label(id){
			return [(this.option_title(id))];
		}
		enabled(){
			return true;
		}
		option_enabled(id){
			return (this.enabled());
		}
		option_hint(id){
			return "";
		}
		items(){
			return [];
		}
		dictionary(){
			return {};
		}
		Option(id){
			const obj = new this.$.$mol_check();
			(obj.checked) = (next) => ((this.option_checked(id, next)));
			(obj.label) = () => ((this.option_label(id)));
			(obj.enabled) = () => ((this.option_enabled(id)));
			(obj.hint) = () => ((this.option_hint(id)));
			(obj.minimal_height) = () => (24);
			return obj;
		}
		options(){
			return {};
		}
		keys(){
			return [];
		}
		sub(){
			return (this.items());
		}
	};
	($mol_mem_key(($.$mol_check_list.prototype), "option_checked"));
	($mol_mem_key(($.$mol_check_list.prototype), "Option"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * List of checkboxes
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_check_list_demo
         */
        class $mol_check_list extends $.$mol_check_list {
            options() {
                return {};
            }
            dictionary(next) {
                return next ?? {};
            }
            option_checked(id, next) {
                const prev = this.dictionary();
                if (next === undefined)
                    return prev[id] ?? null;
                const next_rec = { ...prev, [id]: next };
                if (next === null)
                    delete next_rec[id];
                return this.dictionary(next_rec)[id] ?? null;
            }
            keys() {
                return Object.keys(this.options());
            }
            items() {
                return this.keys().map(key => this.Option(key));
            }
            option_title(key) {
                return this.options()[key] || key;
            }
        }
        __decorate([
            $mol_mem
        ], $mol_check_list.prototype, "keys", null);
        __decorate([
            $mol_mem
        ], $mol_check_list.prototype, "items", null);
        $$.$mol_check_list = $mol_check_list;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_style_attach("mol/check/list/list.view.css", "[mol_check_list] {\n\tdisplay: flex;\n\tflex-wrap: wrap;\n\tflex: 1 1 auto;\n\tborder-radius: var(--mol_gap_round);\n\tgap: 1px;\n}\n\n[mol_check_list_option] {\n\tflex: 0 1 auto;\n}\n\n[mol_check_list_option]:where([mol_check_checked=\"true\"]) {\n\ttext-shadow: 0 0;\n\tcolor: var(--mol_theme_current);\n}\n\n[mol_check_list_option]:where([mol_check_checked=\"true\"][disabled]) {\n\tcolor: var(--mol_theme_text);\n}\n");
})($ || ($ = {}));

;
	($.$mol_switch) = class $mol_switch extends ($.$mol_check_list) {
		value(next){
			if(next !== undefined) return next;
			return "";
		}
	};
	($mol_mem(($.$mol_switch.prototype), "value"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Buttons which switching the state
         * @see https://mol.hyoo.ru/#!section=demos/demo=mol_switch_demo
         */
        class $mol_switch extends $.$mol_switch {
            value(next) {
                return $mol_state_session.value(`${this}.value()`, next) ?? '';
            }
            option_checked(key, next) {
                if (next === undefined)
                    return this.value() == key;
                this.value(next ? key : '');
                return next;
            }
        }
        $$.$mol_switch = $mol_switch;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_deck) = class $mol_deck extends ($.$mol_list) {
		current(next){
			if(next !== undefined) return next;
			return "0";
		}
		switch_options(){
			return {};
		}
		Switch(){
			const obj = new this.$.$mol_switch();
			(obj.value) = (next) => ((this.current(next)));
			(obj.options) = () => ((this.switch_options()));
			return obj;
		}
		Content(){
			const obj = new this.$.$mol_view();
			return obj;
		}
		items(){
			return [];
		}
		rows(){
			return [(this.Switch()), (this.Content())];
		}
	};
	($mol_mem(($.$mol_deck.prototype), "current"));
	($mol_mem(($.$mol_deck.prototype), "Switch"));
	($mol_mem(($.$mol_deck.prototype), "Content"));


;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * The component which arrange content in multiple tabs.
         * @seehttps://mol.hyoo.ru/#!section=demos/demo=mol_deck_demo
         */
        class $mol_deck extends $.$mol_deck {
            current(next) {
                return $mol_state_session.value(`${this}.current()`, next) || '0';
            }
            switch_options() {
                let options = {};
                this.items().forEach((item, index) => {
                    options[String(index)] = item.title();
                });
                return options;
            }
            Content() {
                return this.items()[Number(this.current())];
            }
        }
        __decorate([
            $mol_mem
        ], $mol_deck.prototype, "Content", null);
        $$.$mol_deck = $mol_deck;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_app) = class $eve_app extends ($.$eve_page) {
		theme_preset(next){
			if(next !== undefined) return next;
			return "";
		}
		Theme(){
			const obj = new this.$.$eve_theme_auto();
			(obj.preset) = (next) => ((this.theme_preset(next)));
			return obj;
		}
		identity_preset(next){
			if(next !== undefined) return next;
			return "mol";
		}
		Identity_select(){
			const obj = new this.$.$eve_identity_select();
			(obj.value) = (next) => ((this.identity_preset(next)));
			return obj;
		}
		Theme_select(){
			const obj = new this.$.$eve_theme_select();
			(obj.value) = (next) => ((this.theme_preset(next)));
			return obj;
		}
		Sources(){
			const obj = new this.$.$mol_link_source();
			(obj.uri) = () => ("https://github.com/b-on-g/eve");
			(obj.style) = () => ({"alignItems": "center"});
			return obj;
		}
		Lights(){
			const obj = new this.$.$mol_lights_toggle();
			return obj;
		}
		deck_page(next){
			if(next !== undefined) return next;
			return "";
		}
		Switch(){
			return (this.Deck().Switch());
		}
		Content(){
			return (this.Deck().Content());
		}
		Libraries(){
			const obj = new this.$.$eve_app_page_libraries();
			return obj;
		}
		Components_page(){
			const obj = new this.$.$eve_app_page_components();
			return obj;
		}
		Design_page(){
			const obj = new this.$.$eve_app_page_design();
			return obj;
		}
		Themer_page(){
			const obj = new this.$.$eve_app_page_themer();
			return obj;
		}
		plugins(){
			return [(this.Theme())];
		}
		title(){
			return "$eve";
		}
		head(){
			return [
				(this.Title()), 
				(this.Switch()), 
				(this.Tools())
			];
		}
		tools(){
			return [
				(this.Identity_select()), 
				(this.Theme_select()), 
				(this.Sources()), 
				(this.Lights())
			];
		}
		body(){
			return [(this.Content())];
		}
		Deck(){
			const obj = new this.$.$mol_deck();
			(obj.current) = (next) => ((this.deck_page(next)));
			(obj.items) = () => ([
				(this.Libraries()), 
				(this.Components_page()), 
				(this.Design_page()), 
				(this.Themer_page())
			]);
			return obj;
		}
	};
	($mol_mem(($.$eve_app.prototype), "theme_preset"));
	($mol_mem(($.$eve_app.prototype), "Theme"));
	($mol_mem(($.$eve_app.prototype), "identity_preset"));
	($mol_mem(($.$eve_app.prototype), "Identity_select"));
	($mol_mem(($.$eve_app.prototype), "Theme_select"));
	($mol_mem(($.$eve_app.prototype), "Sources"));
	($mol_mem(($.$eve_app.prototype), "Lights"));
	($mol_mem(($.$eve_app.prototype), "deck_page"));
	($mol_mem(($.$eve_app.prototype), "Libraries"));
	($mol_mem(($.$eve_app.prototype), "Components_page"));
	($mol_mem(($.$eve_app.prototype), "Design_page"));
	($mol_mem(($.$eve_app.prototype), "Themer_page"));
	($mol_mem(($.$eve_app.prototype), "Deck"));


;
"use strict";
var $;
(function ($) {
    function $mol_offline() { }
    $.$mol_offline = $mol_offline;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const blacklist = new Set([
        '//cse.google.com/adsense/search/async-ads.js'
    ]);
    /** Installs service worker proxy, which caches all requests and respond from cache on http errors. */
    function $mol_offline_web() {
        if (typeof window === 'undefined') {
            self.addEventListener('install', (event) => {
                ;
                self.skipWaiting();
            });
            self.addEventListener('activate', (event) => {
                // caches.delete( '$mol_offline' )
                ;
                self.clients.claim();
                $$.$mol_log3_done({
                    place: '$mol_offline',
                    message: 'Activated',
                });
            });
            self.addEventListener('fetch', (event) => {
                const request = event.request;
                // console.log( 'FETCH', request.mode, request.cache, request.url )
                if (blacklist.has(request.url.replace(/^https?:/, ''))) {
                    return event.respondWith(new Response(null, {
                        status: 418,
                        statusText: 'Blocked'
                    }));
                }
                if (request.method !== 'GET')
                    return;
                if (!/^https?:/.test(request.url))
                    return;
                if (/\?/.test(request.url))
                    return;
                if (request.cache === 'no-store')
                    return;
                const fetch_data = () => fetch(new Request(request, { credentials: 'omit' })).then(response => {
                    if (response.status !== 200)
                        return response;
                    event.waitUntil(caches.open('$mol_offline').then(cache => cache.put(request, response)));
                    return response.clone();
                });
                const enrich = (response) => {
                    // console.log( 'ENRICH', response.status, response.url )
                    if (!response.status)
                        return response;
                    const headers = new Headers(response.headers);
                    headers.set("$mol_offline", "");
                    headers.set("Origin-Agent-Cluster", "?1"); // prevent thread sharing
                    // headers.set( "Cross-Origin-Embedder-Policy", "credentialless" )
                    // headers.set( "Cross-Origin-Resource-Policy", "cross-origin" )
                    // headers.set( "Cross-Origin-Opener-Policy", "same-origin" )
                    return new Response(response.body, {
                        status: response.status,
                        statusText: response.statusText,
                        headers,
                    });
                };
                const fresh = request.cache === 'force-cache' ? null : fetch_data();
                if (fresh)
                    event.waitUntil(fresh.then(enrich));
                event.respondWith(caches.match(request).then(cached => request.cache === 'no-cache' || request.cache === 'reload'
                    ? (cached
                        ? fresh
                            .then(actual => {
                            if (actual.status === cached.status)
                                return actual;
                            throw new Error(`${actual.status}${actual.statusText ? ` ${actual.statusText}` : ''}`, { cause: actual });
                        })
                            .catch((err) => {
                            const cloned = cached.clone();
                            const message = `${err.cause instanceof Response ? '' : '500 '}${err.message} $mol_offline fallback to cache`;
                            cloned.headers.set('$mol_offline_remote_status', message);
                            return cloned;
                        })
                        : fresh)
                    : (cached || fresh || fetch_data())).then(enrich));
            });
            self.addEventListener('beforeinstallprompt', (event) => event.prompt());
        }
        else if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
            console.warn('HTTPS or localhost is required for service workers.');
        }
        else if (!navigator.serviceWorker) {
            console.warn('Service Worker is not supported.');
        }
        else {
            $mol_dom.addEventListener('DOMContentLoaded', () => {
                navigator.serviceWorker.register('web.js').then(reg => {
                    reg.addEventListener('updatefound', () => {
                        $$.$mol_log3_rise({
                            place: '$mol_offline',
                            message: 'Outdated',
                        });
                        const worker = reg.installing;
                        worker.addEventListener('statechange', () => {
                            if (worker.state !== 'activated')
                                return;
                            window.location.reload();
                        });
                    });
                });
            });
        }
    }
    $.$mol_offline_web = $mol_offline_web;
    $.$mol_offline = $mol_offline_web;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    try {
        $mol_offline();
    }
    catch (error) {
        console.error(error);
    }
})($ || ($ = {}));

;
"use strict";


;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /**
         * Main application component using mol_deck for tabbed page navigation
         * The deck automatically creates tab switcher from item titles
         */
        class $eve_app extends $.$eve_app {
            /**
             * Набор идентик бренда в бандле витрины (пребилд: приложения берут
             * столько паков, сколько брендов обслуживают).
             */
            identity_packs() {
                return [$eve_identity_mol, $eve_identity_geist, $eve_identity_wildberries];
            }
            /**
             * Аргументы адреса: хеш-канон mol (`#!key=val`), а привычная query-форма
             * (`?key=val`) — равноправный алиас (её поддерживают обе).
             */
            arg_query(key) {
                try {
                    const href = this.$.$mol_dom_context.location.href;
                    if (!href)
                        return null;
                    return new URL(href).searchParams.get(key);
                }
                catch (error) {
                    return null;
                }
            }
            // Выбранная идентика бренда живёт в адресе страницы, иначе запоминается локально.
            // Строго: выбор закрепляет идентику за сессией; дернувший резолвер лочит её,
            // и любая попытка «селектора» переключиться дальше — падение.
            identity_preset(next) {
                const arg = this.$.$mol_state_arg;
                const local = this.$.$mol_state_local;
                const name = (next !== undefined ? next : null)
                    ?? arg.value('identity')
                    ?? this.arg_query('identity')
                    ?? local.value('$eve_identity')
                    ?? 'mol';
                const pack = this.identity_packs().find(pack => pack.name === name);
                if (!pack) {
                    throw new $eve_identity_failure(`Неизвестная идентика «${name}».`);
                }
                $eve_identity_ensure(pack);
                if (next === undefined)
                    return name;
                if (arg.value('identity') === null) {
                    local.value('$eve_identity', next === 'mol' ? null : next);
                }
                else {
                    arg.value('identity', next === 'mol' ? null : next);
                }
                return next;
            }
            /**
             * Выбранная тема живёт в адресе страницы, иначе запоминается локально.
             *
             * Строго: явный запрос темы (адрес) чужой идентики — падение.
             * Сохранённая тема чужой идентики — след прошлой сессии: новая сессия
             * с новой идентикой стартует с `auto` (тему выбирает `$eve_theme_auto`
             * строго из тем активной идентики).
             */
            theme_preset(next) {
                const arg = this.$.$mol_state_arg;
                const local = this.$.$mol_state_local;
                if (next === undefined) {
                    const explicit = arg.value('theme') ?? this.arg_query('theme');
                    if (explicit !== null) {
                        if (explicit !== 'auto')
                            $eve_identity_theme_assert(explicit);
                        return explicit;
                    }
                    const saved = local.value('$eve_theme');
                    if (saved && saved !== 'auto') {
                        if ($eve_identity_theme_names().includes(saved))
                            return saved;
                        local.value('$eve_theme', null);
                    }
                    return 'auto';
                }
                if (next !== 'auto')
                    $eve_identity_theme_assert(next);
                if (arg.value('theme') === null) {
                    local.value('$eve_theme', next === 'auto' ? null : next);
                }
                else {
                    arg.value('theme', next === 'auto' ? null : next);
                }
                return next;
            }
            // Текущая страница навигации: адрес важнее сессии,
            // а ссылка на компонент сама открывает страницу Components.
            deck_page(next) {
                const arg = this.$.$mol_state_arg;
                if (next !== undefined)
                    return arg.value('page', next) ?? '0';
                return arg.value('page') ?? this.arg_query('page')
                    ?? ((arg.value('component') ?? this.arg_query('component')) ? '1' : '0');
            }
        }
        __decorate([
            $mol_mem
        ], $eve_app.prototype, "identity_packs", null);
        __decorate([
            $mol_mem_key
        ], $eve_app.prototype, "arg_query", null);
        __decorate([
            $mol_mem
        ], $eve_app.prototype, "identity_preset", null);
        __decorate([
            $mol_mem
        ], $eve_app.prototype, "theme_preset", null);
        __decorate([
            $mol_mem
        ], $eve_app.prototype, "deck_page", null);
        $$.$eve_app = $eve_app;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($eve_app, {
            Head: {
                background: {
                    color: $eve_surface_get_token_surface_level_var('low'),
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));


export default $
//# sourceMappingURL=web.js.map
