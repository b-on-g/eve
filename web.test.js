"use strict";
function require( path ){ return $node[ path ] };
"use strict";
var $;
(function ($_1) {
    function $mol_test(set) {
        for (let name in set) {
            const code = set[name];
            const test = (typeof code === 'string') ? new Function('', code) : code;
            $_1.$mol_test_all.push(test);
        }
        $mol_test_schedule();
    }
    $_1.$mol_test = $mol_test;
    $_1.$mol_test_mocks = [];
    $_1.$mol_test_all = [];
    async function $mol_test_run() {
        for (var test of $_1.$mol_test_all) {
            let context = Object.create($$);
            for (let mock of $_1.$mol_test_mocks)
                await mock(context);
            const res = test(context);
            if ($mol_promise_like(res)) {
                await new Promise((done, fail) => {
                    res.then(done, fail);
                    setTimeout(() => fail(new Error('Test timeout: ' + test.name)), 1000);
                });
            }
        }
        $$.$mol_log3_done({
            place: '$mol_test',
            message: 'All tests passed',
            count: $_1.$mol_test_all.length,
        });
    }
    $_1.$mol_test_run = $mol_test_run;
    let scheduled = false;
    function $mol_test_schedule() {
        if (scheduled)
            return;
        scheduled = true;
        setTimeout(async () => {
            scheduled = false;
            await $mol_test_run();
            $$.$mol_test_complete();
        }, 1000);
    }
    $_1.$mol_test_schedule = $mol_test_schedule;
    $_1.$mol_test_mocks.push(context => {
        let seed = 0;
        context.Math = Object.create(Math);
        context.Math.random = () => Math.sin(seed++);
        const forbidden = ['XMLHttpRequest', 'fetch'];
        for (let api of forbidden) {
            context[api] = new Proxy(function () { }, {
                get() {
                    $mol_fail_hidden(new Error(`${api} is forbidden in tests`));
                },
                apply() {
                    $mol_fail_hidden(new Error(`${api} is forbidden in tests`));
                },
            });
        }
    });
    $mol_test({
        'mocked Math.random'($) {
            console.assert($.Math.random() === 0);
            console.assert($.Math.random() === Math.sin(1));
        },
        'forbidden XMLHttpRequest'($) {
            try {
                console.assert(void new $.XMLHttpRequest);
            }
            catch (error) {
                console.assert(error.message === 'XMLHttpRequest is forbidden in tests');
            }
        },
        'forbidden fetch'($) {
            try {
                console.assert(void $.fetch(''));
            }
            catch (error) {
                console.assert(error.message === 'fetch is forbidden in tests');
            }
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_test_complete() {
    }
    $.$mol_test_complete = $mol_test_complete;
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
    /**
     * Argument must be Truthy
     * @deprecated use $mol_assert_equal instead
     */
    function $mol_assert_ok(value) {
        if (value)
            return;
        $mol_fail(new Error(`${value} ≠ true`));
    }
    $.$mol_assert_ok = $mol_assert_ok;
    /**
     * Argument must be Falsy
     * @deprecated use $mol_assert_equal instead
     */
    function $mol_assert_not(value) {
        if (!value)
            return;
        $mol_fail(new Error(`${value} ≠ false`));
    }
    $.$mol_assert_not = $mol_assert_not;
    /**
     * Handler must throw an error.
     * @example
     * $mol_assert_fail( ()=>{ throw new Error( 'Parse error' ) } ) // Passes because throws error
     * $mol_assert_fail( ()=>{ throw new Error( 'Parse error' ) } , 'Parse error' ) // Passes because throws right message
     * $mol_assert_fail( ()=>{ throw new Error( 'Parse error' ) } , Error ) // Passes because throws right class
     * @see https://mol.hyoo.ru/#!section=docs/=9q9dv3_fgxjsf
     */
    function $mol_assert_fail(handler, ErrorRight) {
        const fail = $.$mol_fail;
        try {
            $.$mol_fail = $.$mol_fail_hidden;
            handler();
        }
        catch (error) {
            $.$mol_fail = fail;
            if (typeof ErrorRight === 'string') {
                $mol_assert_equal(error.message ?? error, ErrorRight);
            }
            else {
                $mol_assert_equal(error instanceof ErrorRight, true);
            }
            return error;
        }
        finally {
            $.$mol_fail = fail;
        }
        $mol_fail(new Error('Not failed', { cause: { expect: ErrorRight } }));
    }
    $.$mol_assert_fail = $mol_assert_fail;
    /** @deprecated Use $mol_assert_equal */
    function $mol_assert_like(...args) {
        $mol_assert_equal(...args);
    }
    $.$mol_assert_like = $mol_assert_like;
    /**
     * All arguments must not be structural equal to each other.
     * @example
     * $mol_assert_unique( 1 , 2 , 3 ) // Passes
     * $mol_assert_unique( 1 , 1 , 2 ) // Fails because 1 === 1
     * @see https://mol.hyoo.ru/#!section=docs/=9q9dv3_fgxjsf
     */
    function $mol_assert_unique(...args) {
        for (let i = 0; i < args.length; ++i) {
            for (let j = 0; j < args.length; ++j) {
                if (i === j)
                    continue;
                if (!$mol_compare_deep(args[i], args[j]))
                    continue;
                return $mol_fail(new Error(`Uniquesess assertion failure`, { cause: { [i]: args[i], [i]: args[i] } }));
            }
        }
    }
    $.$mol_assert_unique = $mol_assert_unique;
    /**
     * All arguments must be structural equal each other.
     * @example
     * $mol_assert_like( [1] , [1] , [1] ) // Passes
     * $mol_assert_like( [1] , [1] , [2] ) // Fails because 1 !== 2
     * @see https://mol.hyoo.ru/#!section=docs/=9q9dv3_fgxjsf
     */
    function $mol_assert_equal(...args) {
        for (let i = 1; i < args.length; ++i) {
            if ($mol_compare_deep(args[0], args[i]))
                continue;
            return $mol_fail(new Error(`Equality assertion failure`, { cause: { 0: args[0], [i]: args[i] } }));
        }
    }
    $.$mol_assert_equal = $mol_assert_equal;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'must be false'() {
            $mol_assert_not(0);
        },
        'must be true'() {
            $mol_assert_ok(1);
        },
        'two must be equal'() {
            $mol_assert_equal(2, 2);
        },
        'three must be equal'() {
            $mol_assert_equal(2, 2, 2);
        },
        'two must be unique'() {
            $mol_assert_unique([2], [3]);
        },
        'three must be unique'() {
            $mol_assert_unique([1], [2], [3]);
        },
        'two must be alike'() {
            $mol_assert_equal([3], [3]);
        },
        'three must be alike'() {
            $mol_assert_equal([3], [3], [3]);
        },
        'two object must be alike'() {
            $mol_assert_equal({ a: 1 }, { a: 1 });
        },
        'three object must be alike'() {
            $mol_assert_equal({ a: 1 }, { a: 1 }, { a: 1 });
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_dom_serialize(node) {
        const serializer = new $mol_dom_context.XMLSerializer;
        return serializer.serializeToString(node);
    }
    $.$mol_dom_serialize = $mol_dom_serialize;
})($ || ($ = {}));

;
"use strict";
/** @jsx $mol_jsx */
/** @jsxFrag $mol_jsx_frag */
var $;
(function ($) {
    $mol_test({
        'Make empty div'() {
            $mol_assert_equal(($mol_jsx("div", null)).outerHTML, '<div></div>');
        },
        'Define native field'() {
            const dom = $mol_jsx("input", { value: '123' });
            $mol_assert_equal(dom.outerHTML, '<input value="123">');
            $mol_assert_equal(dom.value, '123');
        },
        'Define classes'() {
            const dom = $mol_jsx("div", { class: 'foo bar' });
            $mol_assert_equal(dom.outerHTML, '<div class="foo bar"></div>');
        },
        'Define styles'() {
            const dom = $mol_jsx("div", { style: { color: 'red' } });
            $mol_assert_equal(dom.outerHTML, '<div style="color: red;"></div>');
        },
        'Define dataset'() {
            const dom = $mol_jsx("div", { dataset: { foo: 'bar' } });
            $mol_assert_equal(dom.outerHTML, '<div data-foo="bar"></div>');
        },
        'Define attributes'() {
            const dom = $mol_jsx("div", { lang: "ru", hidden: true });
            $mol_assert_equal(dom.outerHTML, '<div lang="ru" hidden=""></div>');
        },
        'Define child nodes'() {
            const dom = $mol_jsx("div", null,
                "hello",
                $mol_jsx("strong", null, "world"),
                "!");
            $mol_assert_equal(dom.outerHTML, '<div>hello<strong>world</strong>!</div>');
        },
        'Make fragment'() {
            const dom = $mol_jsx($mol_jsx_frag, null,
                $mol_jsx("br", null),
                $mol_jsx("hr", null));
            $mol_assert_equal($mol_dom_serialize(dom), '<br xmlns="http://www.w3.org/1999/xhtml" /><hr xmlns="http://www.w3.org/1999/xhtml" />');
        },
        'Spread fragment'() {
            const dom = $mol_jsx("div", null,
                $mol_jsx($mol_jsx_frag, null,
                    $mol_jsx("br", null),
                    $mol_jsx("hr", null)));
            $mol_assert_equal(dom.outerHTML, '<div><br><hr></div>');
        },
        'Function as component'() {
            const Button = (props, target) => {
                return $mol_jsx("button", { title: props.hint }, target());
            };
            const dom = $mol_jsx(Button, { id: "foo", hint: "click me" }, () => 'hey!');
            $mol_assert_equal(dom.outerHTML, '<button id="foo" title="click me" class="Button">hey!</button>');
        },
        'Nested guid generation'() {
            const Foo = () => {
                return $mol_jsx("div", null,
                    $mol_jsx(Bar, { id: "bar" },
                        $mol_jsx("img", { id: "icon" })));
            };
            const Bar = (props, icon) => {
                return $mol_jsx("span", null,
                    icon,
                    $mol_jsx("i", { id: "label" }));
            };
            const dom = $mol_jsx(Foo, { id: "foo" });
            $mol_assert_equal(dom.outerHTML, '<div id="foo" class="Foo"><span id="foo/bar" class="Foo_bar Bar"><img id="foo/icon" class="Foo_icon"><i id="foo/bar/label" class="Foo_bar_label Bar_label"></i></span></div>');
        },
        'Fail on non unique ids'() {
            const App = () => {
                return $mol_jsx("div", null,
                    $mol_jsx("span", { id: "bar" }),
                    $mol_jsx("span", { id: "bar" }));
            };
            $mol_assert_fail(() => $mol_jsx(App, { id: "foo" }), 'JSX already has tag with id "foo/bar"');
        },
        'Owner based guid generationn'() {
            const Foo = () => {
                return $mol_jsx("div", null,
                    $mol_jsx(Bar, { id: "middle", icon: () => $mol_jsx("img", { id: "icon" }) }));
            };
            const Bar = (props) => {
                return $mol_jsx("span", null, props.icon());
            };
            const dom = $mol_jsx(Foo, { id: "app" });
            $mol_assert_equal(dom.outerHTML, '<div id="app" class="Foo"><span id="app/middle" class="Foo_middle Bar"><img id="app/icon" class="Foo_icon"></span></div>');
        },
        'Fail on same ids from different caller'() {
            const Foo = () => {
                return $mol_jsx("div", null,
                    $mol_jsx("img", { id: "icon" }),
                    $mol_jsx(Bar, { id: "bar", icon: () => $mol_jsx("img", { id: "icon" }) }));
            };
            const Bar = (props) => {
                return $mol_jsx("span", null, props.icon());
            };
            $mol_assert_fail(() => $mol_jsx(Foo, { id: "foo" }), 'JSX already has tag with id "foo/icon"');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'get'() {
            const proxy = $mol_delegate({}, () => ({ foo: 777 }));
            $mol_assert_equal(proxy.foo, 777);
        },
        'has'() {
            const proxy = $mol_delegate({}, () => ({ foo: 777 }));
            $mol_assert_equal('foo' in proxy, true);
        },
        'set'() {
            const target = { foo: 777 };
            const proxy = $mol_delegate({}, () => target);
            proxy.foo = 123;
            $mol_assert_equal(target.foo, 123);
        },
        'getOwnPropertyDescriptor'() {
            const proxy = $mol_delegate({}, () => ({ foo: 777 }));
            $mol_assert_like(Object.getOwnPropertyDescriptor(proxy, 'foo'), {
                value: 777,
                writable: true,
                enumerable: true,
                configurable: true,
            });
        },
        'ownKeys'() {
            const proxy = $mol_delegate({}, () => ({ foo: 777, [Symbol.toStringTag]: 'bar' }));
            $mol_assert_like(Reflect.ownKeys(proxy), ['foo', Symbol.toStringTag]);
        },
        'getPrototypeOf'() {
            class Foo {
            }
            const proxy = $mol_delegate({}, () => new Foo);
            $mol_assert_equal(Object.getPrototypeOf(proxy), Foo.prototype);
        },
        'setPrototypeOf'() {
            class Foo {
            }
            const target = {};
            const proxy = $mol_delegate({}, () => target);
            Object.setPrototypeOf(proxy, Foo.prototype);
            $mol_assert_equal(Object.getPrototypeOf(target), Foo.prototype);
        },
        'instanceof'() {
            class Foo {
            }
            const proxy = $mol_delegate({}, () => new Foo);
            $mol_assert_ok(proxy instanceof Foo);
            $mol_assert_ok(proxy instanceof $mol_delegate);
        },
        'autobind'() {
            class Foo {
            }
            const proxy = $mol_delegate({}, () => new Foo);
            $mol_assert_ok(proxy instanceof Foo);
            $mol_assert_ok(proxy instanceof $mol_delegate);
        },
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'FQN of anon function'($) {
            const $$ = Object.assign($, { $mol_func_name_test: (() => () => { })() });
            $mol_assert_equal($$.$mol_func_name_test.name, '');
            $mol_assert_equal($$.$mol_func_name($$.$mol_func_name_test), '$mol_func_name_test');
            $mol_assert_equal($$.$mol_func_name_test.name, '$mol_func_name_test');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'init with overload'() {
            class X extends $mol_object {
                foo() {
                    return 1;
                }
            }
            var x = X.make({
                foo: () => 2,
            });
            $mol_assert_equal(x.foo(), 2);
        },
        'Context in instance inherits from class'($) {
            const custom = $.$mol_ambient({});
            class X extends $.$mol_object {
                static $ = custom;
            }
            $mol_assert_equal(new X().$, custom);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'Collect deps'() {
            const pub1 = new $mol_wire_pub;
            const pub2 = new $mol_wire_pub;
            const sub = new $mol_wire_pub_sub;
            const bu1 = sub.track_on();
            try {
                pub1.promote();
                pub2.promote();
                pub2.promote();
            }
            finally {
                sub.track_cut();
                sub.track_off(bu1);
            }
            pub1.emit();
            pub2.emit();
            $mol_assert_like(sub.pub_list, [pub1, pub2, pub2]);
            const bu2 = sub.track_on();
            try {
                pub1.promote();
                pub1.promote();
                pub2.promote();
            }
            finally {
                sub.track_cut();
                sub.track_off(bu2);
            }
            pub1.emit();
            pub2.emit();
            $mol_assert_like(sub.pub_list, [pub1, pub1, pub2]);
        },
        'cyclic detection'($) {
            const sub1 = new $mol_wire_pub_sub;
            const sub2 = new $mol_wire_pub_sub;
            const bu1 = sub1.track_on();
            try {
                const bu2 = sub2.track_on();
                try {
                    $mol_assert_fail(() => sub1.promote(), 'Circular subscription');
                }
                finally {
                    sub2.track_cut();
                    sub2.track_off(bu2);
                }
            }
            finally {
                sub1.track_cut();
                sub1.track_off(bu1);
            }
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /// @todo right orderinng
    $.$mol_after_mock_queue = [];
    function $mol_after_mock_warp() {
        const queue = $.$mol_after_mock_queue.splice(0);
        for (const task of queue)
            task();
    }
    $.$mol_after_mock_warp = $mol_after_mock_warp;
    class $mol_after_mock_commmon extends $mol_object2 {
        task;
        promise = Promise.resolve();
        cancelled = false;
        id;
        constructor(task) {
            super();
            this.task = task;
            $.$mol_after_mock_queue.push(task);
        }
        destructor() {
            const index = $.$mol_after_mock_queue.indexOf(this.task);
            if (index >= 0)
                $.$mol_after_mock_queue.splice(index, 1);
        }
    }
    $.$mol_after_mock_commmon = $mol_after_mock_commmon;
    class $mol_after_mock_timeout extends $mol_after_mock_commmon {
        delay;
        constructor(delay, task) {
            super(task);
            this.delay = delay;
        }
    }
    $.$mol_after_mock_timeout = $mol_after_mock_timeout;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        $.$mol_after_tick = $mol_after_mock_commmon;
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'Sync execution'() {
            class Sync extends $mol_object2 {
                static calc(a, b) {
                    return a + b;
                }
            }
            __decorate([
                $mol_wire_method
            ], Sync, "calc", null);
            $mol_assert_equal(Sync.calc(1, 2), 3);
        },
        async 'async <=> sync'() {
            class SyncAsync extends $mol_object2 {
                static async val(a) {
                    return a;
                }
                static sum(a, b) {
                    const syn = $mol_wire_sync(this);
                    return syn.val(a) + syn.val(b);
                }
                static async calc(a, b) {
                    return 5 + await $mol_wire_async(this).sum(a, b);
                }
            }
            $mol_assert_equal(await SyncAsync.calc(1, 2), 8);
        },
        async 'Idempotence control'() {
            class Idempotence extends $mol_object2 {
                static logs_idemp = 0;
                static logs_unidemp = 0;
                static log_idemp() {
                    this.logs_idemp += 1;
                }
                static log_unidemp() {
                    this.logs_unidemp += 1;
                }
                static async val(a) {
                    return a;
                }
                static sum(a, b) {
                    this.log_idemp();
                    this.log_unidemp();
                    const syn = $mol_wire_sync(this);
                    return syn.val(a) + syn.val(b);
                }
                static async calc(a, b) {
                    return 5 + await $mol_wire_async(this).sum(a, b);
                }
            }
            __decorate([
                $mol_wire_method
            ], Idempotence, "log_idemp", null);
            $mol_assert_equal(await Idempotence.calc(1, 2), 8);
            $mol_assert_equal(Idempotence.logs_idemp, 1);
            $mol_assert_equal(Idempotence.logs_unidemp, 3);
        },
        async 'Error handling'() {
            class Handle extends $mol_object2 {
                static async sum(a, b) {
                    $mol_fail(new Error('test error ' + (a + b)));
                }
                static check() {
                    try {
                        return $mol_wire_sync(Handle).sum(1, 2);
                    }
                    catch (error) {
                        if ($mol_promise_like(error))
                            $mol_fail_hidden(error);
                        $mol_assert_equal(error.message, 'test error 3');
                    }
                }
            }
            await $mol_wire_async(Handle).check();
        },
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    /** Lazy computed lists with native Array interface. $mol_range2_array is mutable but all derived ranges are immutable. */
    function $mol_range2(item = index => index, size = () => Number.POSITIVE_INFINITY) {
        const source = typeof item === 'function' ? new $mol_range2_array() : item;
        if (typeof item !== 'function') {
            item = index => source[index];
            size = () => source.length;
        }
        return new Proxy(source, {
            get(target, field) {
                if (typeof field === 'string') {
                    if (field === 'length')
                        return size();
                    const index = Number(field);
                    if (index < 0)
                        return undefined;
                    if (index >= size())
                        return undefined;
                    if (index === Math.trunc(index))
                        return item(index);
                }
                return $mol_range2_array.prototype[field];
            },
            set(target, field) {
                return $mol_fail(new TypeError(`Lazy range is read only (trying to set field ${JSON.stringify(field)})`));
            },
            ownKeys(target) {
                return [...Array(size())].map((v, i) => String(i)).concat('length');
            },
            getOwnPropertyDescriptor(target, field) {
                if (field === "length")
                    return {
                        value: size(),
                        writable: true,
                        enumerable: false,
                        configurable: false,
                    };
                const index = Number(field);
                if (index === Math.trunc(index))
                    return {
                        get: () => this.get(target, field, this),
                        enumerable: true,
                        configurable: true,
                    };
                return Object.getOwnPropertyDescriptor(target, field);
            }
        });
    }
    $.$mol_range2 = $mol_range2;
    class $mol_range2_array extends Array {
        // Lazy
        concat(...tail) {
            if (tail.length === 0)
                return this;
            if (tail.length > 1) {
                let list = this;
                for (let item of tail)
                    list = list.concat(item);
                return list;
            }
            return $mol_range2(index => index < this.length ? this[index] : tail[0][index - this.length], () => this.length + tail[0].length);
        }
        // Lazy
        filter(check, context) {
            const filtered = [];
            let cursor = -1;
            return $mol_range2(index => {
                while (cursor < this.length && index >= filtered.length - 1) {
                    const val = this[++cursor];
                    if (check(val, cursor, this))
                        filtered.push(val);
                }
                return filtered[index];
            }, () => cursor < this.length ? Number.POSITIVE_INFINITY : filtered.length);
        }
        // Diligent
        forEach(proceed, context) {
            for (let [key, value] of this.entries())
                proceed.call(context, value, key, this);
        }
        // Lazy
        map(proceed, context) {
            return $mol_range2(index => proceed.call(context, this[index], index, this), () => this.length);
        }
        // Diligent
        reduce(merge, result) {
            let index = 0;
            if (arguments.length === 1) {
                result = this[index++];
            }
            for (; index < this.length; ++index) {
                result = merge(result, this[index], index, this);
            }
            return result;
        }
        // Lazy
        toReversed() {
            return $mol_range2(index => this[this.length - 1 - index], () => this.length);
        }
        // Lazy
        slice(from = 0, to = this.length) {
            return $mol_range2(index => this[from + index], () => Math.min(to, this.length) - from);
        }
        // Lazy
        some(check, context) {
            for (let index = 0; index < this.length; ++index) {
                if (check.call(context, this[index], index, this))
                    return true;
            }
            return false;
        }
        every(check, context) {
            for (let index = 0; index < this.length; ++index) {
                if (!check.call(context, this[index], index, this))
                    return false;
            }
            return true;
        }
        reverse() {
            return $mol_fail(new TypeError(`Mutable reverse is forbidden. Use toReversed instead.`));
        }
        sort() {
            return $mol_fail(new TypeError(`Mutable sort is forbidden. Use toSorted instead.`));
        }
        indexOf(needle) {
            return this.findIndex(item => item === needle);
        }
        [Symbol.toPrimitive]() {
            return $mol_guid();
        }
    }
    $.$mol_range2_array = $mol_range2_array;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'lazy calls'() {
            let calls = 0;
            const list = $mol_range2(index => (++calls, index), () => 10);
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 10);
            $mol_assert_equal(list[-1], undefined);
            $mol_assert_equal(list[0], 0);
            $mol_assert_equal(list[9], 9);
            $mol_assert_equal(list[9.5], undefined);
            $mol_assert_equal(list[10], undefined);
            $mol_assert_equal(calls, 2);
        },
        'infinity list'() {
            let calls = 0;
            const list = $mol_range2(index => (++calls, index));
            $mol_assert_equal(list.length, Number.POSITIVE_INFINITY);
            $mol_assert_equal(list[0], 0);
            $mol_assert_equal(list[4], 4);
            $mol_assert_equal(list[Number.MAX_SAFE_INTEGER], Number.MAX_SAFE_INTEGER);
            $mol_assert_equal(list[Number.POSITIVE_INFINITY], undefined);
            $mol_assert_equal(calls, 3);
        },
        'stringify'() {
            const list = $mol_range2(i => i, () => 5);
            $mol_assert_equal(list.toString(), '0,1,2,3,4');
            $mol_assert_equal(list.join(';'), '0;1;2;3;4');
        },
        'for-of'() {
            let log = '';
            for (let i of $mol_range2(i => i + 1, () => 5)) {
                log += i;
            }
            $mol_assert_equal(log, '12345');
        },
        'for-in'() {
            let log = '';
            for (let i in $mol_range2(i => i, () => 5)) {
                log += i;
            }
            $mol_assert_equal(log, '01234');
        },
        'forEach'() {
            let log = '';
            $mol_range2(i => i, () => 5).forEach(i => log += i);
            $mol_assert_equal(log, '01234');
        },
        'reduce'() {
            let calls = 0;
            const list = $mol_range2().slice(1, 6);
            $mol_assert_equal(list.reduce((s, v) => s + v), 15);
            $mol_assert_equal(list.reduce((s, v) => s + v, 5), 20);
        },
        'lazy concat'() {
            let calls1 = 0;
            let calls2 = 0;
            const list = $mol_range2(index => (++calls1, index), () => 5).concat([0, 1, 2, 3, 4], $mol_range2(index => (++calls2, index), () => 5));
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 15);
            $mol_assert_equal(list[0], 0);
            $mol_assert_equal(list[4], 4);
            $mol_assert_equal(list[5], 0);
            $mol_assert_equal(list[9], 4);
            $mol_assert_equal(list[10], 0);
            $mol_assert_equal(list[14], 4);
            $mol_assert_equal(list[15], undefined);
            $mol_assert_equal(calls1, 2);
            $mol_assert_equal(calls2, 2);
        },
        'lazy filter'() {
            let calls = 0;
            const list = $mol_range2(index => (++calls, index), () => 15).filter(v => v % 2).slice(0, 3);
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 3);
            $mol_assert_equal(list[0], 1);
            $mol_assert_equal(list[2], 5);
            $mol_assert_equal(list[3], undefined);
            $mol_assert_equal(calls, 8);
        },
        'lazy reverse'() {
            let calls = 0;
            const list = $mol_range2(index => (++calls, index), () => 10).toReversed().slice(0, 3);
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 3);
            $mol_assert_equal(list[0], 9);
            $mol_assert_equal(list[2], 7);
            $mol_assert_equal(list[3], undefined);
            $mol_assert_equal(calls, 2);
        },
        'lazy map'() {
            let calls1 = 0;
            let calls2 = 0;
            const source = $mol_range2(index => (++calls1, index), () => 5);
            const target = source.map((item, index, self) => {
                ++calls2;
                $mol_assert_equal(source, self);
                return index + 10;
            }, () => 5);
            $mol_assert_equal(true, target instanceof Array);
            $mol_assert_equal(target.length, 5);
            $mol_assert_equal(target[0], 10);
            $mol_assert_equal(target[4], 14);
            $mol_assert_equal(target[5], undefined);
            $mol_assert_equal(calls1, 2);
            $mol_assert_equal(calls2, 2);
        },
        'lazy slice'() {
            let calls = 0;
            const list = $mol_range2(index => (++calls, index), () => 10).slice(3, 7);
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 4);
            $mol_assert_equal(list[0], 3);
            $mol_assert_equal(list[3], 6);
            $mol_assert_equal(list[4], undefined);
            $mol_assert_equal(calls, 2);
        },
        'lazy some'() {
            let calls = 0;
            $mol_assert_equal(true, $mol_range2(index => (++calls, index), () => 5).some(v => v >= 2));
            $mol_assert_equal(calls, 3);
            $mol_assert_equal(false, $mol_range2(i => i, () => 0).some(v => true));
            $mol_assert_equal(true, $mol_range2(i => i).some(v => v > 5));
        },
        'lazy every'() {
            let calls = 0;
            $mol_assert_equal(false, $mol_range2(index => (++calls, index), () => 5).every(v => v < 2));
            $mol_assert_equal(calls, 3);
            $mol_assert_equal(true, $mol_range2(i => i, () => 0).every(v => false));
            $mol_assert_equal(false, $mol_range2(i => i).every(v => v < 5));
        },
        'lazyfy'() {
            let calls = 0;
            const list = $mol_range2([0, 1, 2, 3, 4, 5]).map(i => (++calls, i + 10)).slice(2);
            $mol_assert_equal(true, list instanceof Array);
            $mol_assert_equal(list.length, 4);
            $mol_assert_equal(calls, 0);
            $mol_assert_equal(list[0], 12);
            $mol_assert_equal(list[3], 15);
            $mol_assert_equal(list[4], undefined);
            $mol_assert_equal(calls, 2);
        },
        'prevent modification'() {
            const list = $mol_range2(i => i, () => 5);
            $mol_assert_fail(() => list.push(4), TypeError);
            $mol_assert_fail(() => list.pop(), TypeError);
            $mol_assert_fail(() => list.unshift(4), TypeError);
            $mol_assert_fail(() => list.shift(), TypeError);
            $mol_assert_fail(() => list.splice(1, 2), TypeError);
            $mol_assert_fail(() => list[1] = 2, TypeError);
            $mol_assert_fail(() => list.reverse(), TypeError);
            $mol_assert_fail(() => list.sort(), TypeError);
            $mol_assert_equal(list.toString(), '0,1,2,3,4');
        }
    });
})($ || ($ = {}));

;
"use strict";
/** @jsx $mol_jsx */
var $;
(function ($) {
    $mol_test({
        'nulls & undefineds'() {
            $mol_assert_ok($mol_compare_deep(null, null));
            $mol_assert_ok($mol_compare_deep(undefined, undefined));
            $mol_assert_not($mol_compare_deep(undefined, null));
            $mol_assert_not($mol_compare_deep({}, null));
        },
        'number'() {
            $mol_assert_ok($mol_compare_deep(1, 1));
            $mol_assert_ok($mol_compare_deep(Number.NaN, Number.NaN));
            $mol_assert_not($mol_compare_deep(1, 2));
            $mol_assert_ok($mol_compare_deep(Object(1), Object(1)));
            $mol_assert_not($mol_compare_deep(Object(1), Object(2)));
        },
        'POJO'() {
            $mol_assert_ok($mol_compare_deep({}, {}));
            $mol_assert_not($mol_compare_deep({ a: 1 }, { b: 2 }));
            $mol_assert_not($mol_compare_deep({ a: 1 }, { a: 2 }));
            $mol_assert_not($mol_compare_deep({}, { a: undefined }));
            $mol_assert_not($mol_compare_deep({ a: 1, b: 2 }, { b: 2, a: 1 }));
            $mol_assert_ok($mol_compare_deep({ a: { b: 1 } }, { a: { b: 1 } }));
            $mol_assert_ok($mol_compare_deep(Object.create(null), Object.create(null)));
        },
        'Array'() {
            $mol_assert_ok($mol_compare_deep([], []));
            $mol_assert_ok($mol_compare_deep([1, [2]], [1, [2]]));
            $mol_assert_not($mol_compare_deep([1, 2], [1, 3]));
            $mol_assert_not($mol_compare_deep([1, 2,], [1, 3, undefined]));
            $mol_assert_not($mol_compare_deep($mol_range2().slice(0, 0), new Array()));
            $mol_assert_not($mol_compare_deep($mol_range2(), $mol_range2()));
        },
        'Non POJO are different'() {
            class Thing extends Object {
            }
            $mol_assert_not($mol_compare_deep(new Thing, new Thing));
            $mol_assert_not($mol_compare_deep(() => 1, () => 1));
            $mol_assert_not($mol_compare_deep(new RangeError('Test error'), new RangeError('Test error')));
        },
        'POJO with symbols'() {
            const sym = Symbol();
            $mol_assert_ok($mol_compare_deep({ [sym]: true }, { [sym]: true }));
            $mol_assert_not($mol_compare_deep({ [Symbol()]: true }, { [Symbol()]: true }));
        },
        'same POJOs with cyclic reference'() {
            const a = { foo: {} };
            a['self'] = a;
            const b = { foo: {} };
            b['self'] = b;
            $mol_assert_ok($mol_compare_deep(a, b));
        },
        'same POJOs with cyclic reference with cache warmup'() {
            const obj1 = { test: 1, obj3: null };
            const obj1_copy = { test: 1, obj3: null };
            const obj2 = { test: 2, obj1 };
            const obj2_copy = { test: 2, obj1: obj1_copy };
            const obj3 = { test: 3, obj2 };
            const obj3_copy = { test: 3, obj2: obj2_copy };
            obj1.obj3 = obj3;
            obj1_copy.obj3 = obj3_copy;
            // warmup cache
            $mol_assert_not($mol_compare_deep(obj1, {}));
            $mol_assert_not($mol_compare_deep(obj2, {}));
            $mol_assert_not($mol_compare_deep(obj3, {}));
            $mol_assert_ok($mol_compare_deep(obj3, obj3_copy));
        },
        'Date'() {
            $mol_assert_ok($mol_compare_deep(new Date(12345), new Date(12345)));
            $mol_assert_not($mol_compare_deep(new Date(12345), new Date(12346)));
        },
        'RegExp'() {
            $mol_assert_ok($mol_compare_deep(/\x22/mig, /\x22/mig));
            $mol_assert_not($mol_compare_deep(/\x22/mig, /\x21/mig));
            $mol_assert_not($mol_compare_deep(/\x22/mig, /\x22/mg));
        },
        'Error'() {
            $mol_assert_not($mol_compare_deep(new Error('xxx'), new Error('xxx')));
            const fail = (message) => new Error(message);
            $mol_assert_ok($mol_compare_deep(...['xxx', 'xxx'].map(msg => new Error(msg))));
            $mol_assert_not($mol_compare_deep(...['xxx', 'yyy'].map(msg => new Error(msg))));
        },
        'Map'() {
            $mol_assert_ok($mol_compare_deep(new Map, new Map));
            $mol_assert_ok($mol_compare_deep(new Map([[1, [2]]]), new Map([[1, [2]]])));
            $mol_assert_ok($mol_compare_deep(new Map([[[1], 2]]), new Map([[[1], 2]])));
            $mol_assert_not($mol_compare_deep(new Map([[1, 2]]), new Map([[1, 3]])));
            $mol_assert_not($mol_compare_deep(new Map([[[1], 2]]), new Map([[[3], 2]])));
        },
        'Set'() {
            $mol_assert_ok($mol_compare_deep(new Set, new Set));
            $mol_assert_ok($mol_compare_deep(new Set([1, [2]]), new Set([1, [2]])));
            $mol_assert_not($mol_compare_deep(new Set([1]), new Set([2])));
        },
        'Uint8Array'() {
            $mol_assert_ok($mol_compare_deep(new Uint8Array, new Uint8Array));
            $mol_assert_ok($mol_compare_deep(new Uint8Array([0]), new Uint8Array([0])));
            $mol_assert_not($mol_compare_deep(new Uint8Array([0]), new Uint8Array([1])));
        },
        'DataView'() {
            $mol_assert_ok($mol_compare_deep(new DataView(new Uint8Array().buffer), new DataView(new Uint8Array().buffer)));
            $mol_assert_ok($mol_compare_deep(new DataView(new Uint8Array([0]).buffer), new DataView(new Uint8Array([0]).buffer)));
            $mol_assert_not($mol_compare_deep(new DataView(new Uint8Array([0]).buffer), new DataView(new Uint8Array([1]).buffer)));
        },
        'Serializale'() {
            class User {
                name;
                rand;
                constructor(name, rand = Math.random()) {
                    this.name = name;
                    this.rand = rand;
                }
                [Symbol.toPrimitive](mode) {
                    return this.name;
                }
            }
            $mol_assert_ok($mol_compare_deep(new User('Jin'), new User('Jin')));
            $mol_assert_not($mol_compare_deep(new User('Jin'), new User('John')));
        },
        'Iterable'() {
            $mol_assert_ok($mol_compare_deep(new URLSearchParams({ foo: 'bar' }), new URLSearchParams({ foo: 'bar' })));
            $mol_assert_not($mol_compare_deep(new URLSearchParams({ foo: 'xxx' }), new URLSearchParams({ foo: 'yyy' })));
            $mol_assert_not($mol_compare_deep(new URLSearchParams({ foo: 'xxx', bar: 'yyy' }), new URLSearchParams({ bar: 'yyy', foo: 'xxx' })));
        },
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        $.$mol_log3_come = () => { };
        $.$mol_log3_done = () => { };
        $.$mol_log3_fail = () => { };
        $.$mol_log3_warn = () => { };
        $.$mol_log3_rise = () => { };
        $.$mol_log3_area = () => () => { };
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        $.$mol_after_timeout = $mol_after_mock_timeout;
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'test types'($) {
            class A {
                static a() {
                    return '';
                }
                static b() {
                    return $mol_wire_async(this).a();
                }
            }
        },
        async 'Latest method calls wins'($) {
            class NameLogger extends $mol_object2 {
                static $ = $;
                static first = [];
                static last = [];
                static send(next) {
                    $mol_wire_sync(this.first).push(next);
                    $$.$mol_wait_timeout(0);
                    this.last.push(next);
                }
            }
            const name = $mol_wire_async(NameLogger).send;
            name('john');
            const promise = name('jin');
            $.$mol_after_mock_warp();
            await promise;
            $mol_assert_equal(NameLogger.first, ['john', 'jin']);
            $mol_assert_equal(NameLogger.last, ['jin']);
        },
        async 'Latest function calls wins'($) {
            const first = [];
            const last = [];
            function send_name(next) {
                $mol_wire_sync(first).push(next);
                $$.$mol_wait_timeout(0);
                last.push(next);
            }
            const name = $mol_wire_async(send_name);
            name('john');
            const promise = name('jin');
            $.$mol_after_mock_warp();
            await promise;
            $mol_assert_equal(first, ['john', 'jin']);
            $mol_assert_equal(last, ['jin']);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'test types'($) {
            class A {
                static a() {
                    return Promise.resolve('');
                }
                static b() {
                    return $mol_wire_sync(this).a();
                }
            }
        },
        async 'test method from host'($) {
            let count = 0;
            class A {
                static a() {
                    return $mol_wire_sync(this).b();
                }
                static b() { return Promise.resolve(++count); }
            }
            $mol_assert_equal(await $mol_wire_async(A).a(), 1, count);
        },
        async 'test function'($) {
            let count = 0;
            class A {
                static a() {
                    return $mol_wire_sync(this.b)();
                }
                static b() { return Promise.resolve(++count); }
            }
            $mol_assert_equal(await $mol_wire_async(A).a(), 1, count);
        },
        async 'test construct itself'($) {
            class A {
                static instances = [];
                static a() {
                    const a = new ($mol_wire_sync(A))();
                    this.instances.push(a);
                    $mol_wire_sync(this).b();
                }
                static b() { return Promise.resolve(); }
            }
            await $mol_wire_async(A).a();
            $mol_assert_equal(A.instances.length, 2);
            $mol_assert_equal(A.instances[0] instanceof A, true);
            $mol_assert_equal(A.instances[0], A.instances[1]);
        }
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class $mol_after_work extends $mol_object2 {
        delay;
        task;
        id;
        constructor(delay, task) {
            super();
            this.delay = delay;
            this.task = task;
            this.id = requestIdleCallback(task, { timeout: delay });
        }
        destructor() {
            cancelIdleCallback(this.id);
        }
    }
    $.$mol_after_work = $mol_after_work;
    if (typeof requestIdleCallback !== 'function') {
        $.$mol_after_work = $mol_after_timeout;
    }
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        $.$mol_after_work = $mol_after_mock_timeout;
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_wait_rest_async() {
        return new Promise(done => {
            new this.$mol_after_work(16, () => done(null));
        });
    }
    $.$mol_wait_rest_async = $mol_wait_rest_async;
    function $mol_wait_rest() {
        return this.$mol_wire_sync(this).$mol_wait_rest_async();
    }
    $.$mol_wait_rest = $mol_wait_rest;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    var $$;
    (function ($$) {
        $mol_test_mocks.push($ => {
            $.$mol_wait_timeout = function $mol_wait_timeout_mock(timeout) { };
            $.$mol_wait_timeout_async = async function $mol_wait_timeout_async_mock(timeout) { };
        });
    })($$ = $_1.$$ || ($_1.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    var $$;
    (function ($$) {
        $mol_test_mocks.push($ => {
            $.$mol_wait_rest = function $mol_wait_rest_mock() { };
            $.$mol_wait_rest_async = async function $mol_wait_rest_async_mock() { };
        });
    })($$ = $_1.$$ || ($_1.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        // https://github.com/nin-jin/slides/tree/master/reactivity#component-states
        'Cached channel'($) {
            class App extends $mol_object2 {
                static $ = $;
                static value(next = 1) {
                    return next + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "value", null);
            $mol_assert_equal(App.value(), 2);
            App.value(2);
            $mol_assert_equal(App.value(), 3);
        },
        'Read Pushed'($) {
            class App extends $mol_object2 {
                static $ = $;
                static value(next = 0) {
                    return next;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "value", null);
            $mol_assert_equal(App.value(1), 1);
            $mol_assert_equal(App.value(), 1);
        },
        'Mem overrides mem'($) {
            class Base extends $mol_object2 {
                static $ = $;
                static value(next = 1) {
                    return next + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], Base, "value", null);
            class Middle extends Base {
                static value(next) {
                    return super.value(next) + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], Middle, "value", null);
            class App extends Middle {
                static value(next) {
                    return super.value(next) * 3;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "value", null);
            $mol_assert_equal(App.value(), 9);
            $mol_assert_equal(App.value(5), 21);
            $mol_assert_equal(App.value(), 21);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-consistency
        'Auto recalculation of cached values'($) {
            class App extends $mol_object2 {
                static $ = $;
                static xxx(next) {
                    return next || 1;
                }
                static yyy() {
                    return this.xxx() + 1;
                }
                static zzz() {
                    return this.yyy() + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "xxx", null);
            __decorate([
                $mol_wire_solo
            ], App, "yyy", null);
            __decorate([
                $mol_wire_solo
            ], App, "zzz", null);
            $mol_assert_equal(App.yyy(), 2);
            $mol_assert_equal(App.zzz(), 3);
            App.xxx(5);
            $mol_assert_equal(App.zzz(), 7);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-reasonability
        'Skip recalculation when actually no dependency changes'($) {
            const log = [];
            class App extends $mol_object2 {
                static $ = $;
                static xxx(next) {
                    log.push('xxx');
                    return next || 1;
                }
                static yyy() {
                    log.push('yyy');
                    return [Math.sign(this.xxx())];
                }
                static zzz() {
                    log.push('zzz');
                    return this.yyy()[0] + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "xxx", null);
            __decorate([
                $mol_wire_solo
            ], App, "yyy", null);
            __decorate([
                $mol_wire_solo
            ], App, "zzz", null);
            App.zzz();
            $mol_assert_like(log, ['zzz', 'yyy', 'xxx']);
            App.xxx(5);
            $mol_assert_like(log, ['zzz', 'yyy', 'xxx', 'xxx']);
            App.zzz();
            $mol_assert_like(log, ['zzz', 'yyy', 'xxx', 'xxx', 'yyy']);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#flow-auto
        'Flow: Auto'($) {
            class App extends $mol_object2 {
                static get $() { return $; }
                static source(next = 1) { return next; }
                static condition(next = true) { return next; }
                static counter = 0;
                static result() {
                    const res = this.condition() ? this.source() : 0;
                    return res + this.counter++;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "source", null);
            __decorate([
                $mol_wire_solo
            ], App, "condition", null);
            __decorate([
                $mol_wire_solo
            ], App, "result", null);
            $mol_assert_equal(App.result(), 1);
            $mol_assert_equal(App.counter, 1);
            App.source(10);
            $mol_assert_equal(App.result(), 11);
            $mol_assert_equal(App.counter, 2);
            App.condition(false);
            $mol_assert_equal(App.result(), 2);
            $mol_assert_equal(App.counter, 3);
            $mol_wire_fiber.sync();
            $mol_assert_equal(App.source(), 1);
            App.source(20);
            $mol_assert_equal(App.result(), 2);
            $mol_assert_equal(App.counter, 3);
            App.condition(true);
            $mol_assert_equal(App.result(), 23);
            $mol_assert_equal(App.counter, 4);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#dupes-equality
        'Dupes: Equality'($) {
            let counter = 0;
            class App extends $mol_object2 {
                static $ = $;
                static foo(next) {
                    return next ?? { numbs: [1] };
                }
                static bar() {
                    return { ...this.foo(), count: ++counter };
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "foo", null);
            __decorate([
                $mol_wire_solo
            ], App, "bar", null);
            $mol_assert_like(App.bar(), { numbs: [1], count: 1 });
            App.foo({ numbs: [1] });
            $mol_assert_like(App.bar(), { numbs: [1], count: 1 });
            App.foo({ numbs: [2] });
            $mol_assert_like(App.bar(), { numbs: [2], count: 2 });
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#cycle-fail
        'Cycle: Fail'($) {
            class App extends $mol_object2 {
                static $ = $;
                static foo() {
                    return this.bar() + 1;
                }
                static bar() {
                    return this.foo() + 1;
                }
                static test() {
                    $mol_assert_fail(() => App.foo(), 'Circular subscription');
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "foo", null);
            __decorate([
                $mol_wire_solo
            ], App, "bar", null);
            __decorate([
                $mol_wire_method
            ], App, "test", null);
            App.test();
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-stability
        // 'Update deps on push'( $ ) {
        // 	class App extends $mol_object2 {
        // 		static $ = $
        // 		@ $mol_wire_solo
        // 		static left( next = false ) {
        // 			return next
        // 		}
        // 		@ $mol_wire_solo
        // 		static right( next = false ) {
        // 			return next
        // 		}
        // 		@ $mol_wire_solo
        // 		static res( next?: boolean ) {
        // 			return this.left( next ) && this.right()
        // 		}
        // 	}
        // 	$mol_assert_equal( App.res(), false )
        // 	$mol_assert_equal( App.res( true ), false )
        // 	$mol_assert_equal( App.right( true ), true )
        // 	$mol_assert_equal( App.res(), true )
        // } ,
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-stability
        'Different order of pull and push'($) {
            class App extends $mol_object2 {
                static $ = $;
                static store(next = 0) {
                    return next;
                }
                static fast(next) {
                    return this.store(next);
                }
                static slow(next) {
                    if (next !== undefined)
                        this.slow(); // enforce pull before push
                    return this.store(next);
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "store", null);
            __decorate([
                $mol_wire_solo
            ], App, "fast", null);
            __decorate([
                $mol_wire_solo
            ], App, "slow", null);
            App.fast();
            $mol_assert_equal(App.slow(666), 666);
            $mol_assert_equal(App.fast(), App.slow(), 666);
            App.store(777);
            $mol_assert_equal(App.fast(), App.slow(), 777);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-stability
        'Actions inside invariant'($) {
            class App extends $mol_object2 {
                static $ = $;
                static count(next = 0) {
                    return next;
                }
                static count2() {
                    return this.count();
                }
                static res() {
                    const count = this.count2();
                    if (!count)
                        this.count(count + 1);
                    return count + 1;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "count", null);
            __decorate([
                $mol_wire_solo
            ], App, "count2", null);
            __decorate([
                $mol_wire_solo
            ], App, "res", null);
            $mol_assert_like(App.res(), 1);
            App.count(5);
            $mol_assert_like(App.res(), 6);
        },
        async 'Toggle with async'($) {
            class App extends $mol_object2 {
                static $ = $;
                static checked(next = false) {
                    $$.$mol_wait_timeout(0);
                    return next;
                }
                static toggle() {
                    const prev = this.checked();
                    $mol_assert_unique(this.checked(!prev), prev);
                    // $mol_assert_equal( this.checked() , prev )
                }
                static res() {
                    return this.checked();
                }
                static test() {
                    $mol_assert_equal(App.res(), false);
                    App.toggle();
                    $mol_assert_equal(App.res(), true);
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "checked", null);
            __decorate([
                $mol_wire_method
            ], App, "toggle", null);
            __decorate([
                $mol_wire_solo
            ], App, "res", null);
            __decorate([
                $mol_wire_method
            ], App, "test", null);
            await $mol_wire_async(App).test();
        },
        // // https://github.com/nin-jin/slides/tree/master/reactivity#wish-stability
        // 'Stable order of multiple root'( $ ) {
        // 	class App extends $mol_object2 {
        // 		static $ = $
        // 		static counter = 0
        // 		@ $mol_wire_solo
        // 		static left_trigger( next = 0 ) {
        // 			return next
        // 		}
        // 		@ $mol_wire_solo
        // 		static left_root() {
        // 			this.left_trigger()
        // 			return ++ this.counter
        // 		}
        // 		@ $mol_wire_solo
        // 		static right_trigger( next = 0 ) {
        // 			return next
        // 		}
        // 		@ $mol_wire_solo
        // 		static right_root() {
        // 			this.right_trigger()
        // 			return ++ this.counter
        // 		}
        // 	}
        // 	$mol_assert_equal( App.left_root(), 1 )
        // 	$mol_assert_equal( App.right_root(), 2 )
        // 	App.right_trigger( 1 )
        // 	App.left_trigger( 1 )
        // 	$mol_wire_fiber.sync()
        // 	$mol_assert_equal( App.right_root(), 4 )
        // 	$mol_assert_equal( App.left_root(), 3 )
        // } ,
        // https://github.com/nin-jin/slides/tree/master/reactivity#error-store
        'Restore after error'($) {
            class App extends $mol_object2 {
                static get $() { return $; }
                static condition(next = false) { return next; }
                static broken() {
                    if (this.condition()) {
                        $mol_fail(new Error('test error'));
                    }
                    return 1;
                }
                static result() {
                    return this.broken();
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "condition", null);
            __decorate([
                $mol_wire_solo
            ], App, "broken", null);
            __decorate([
                $mol_wire_solo
            ], App, "result", null);
            $mol_assert_equal(App.result(), 1);
            App.condition(true);
            $mol_assert_fail(() => App.result(), 'test error');
            App.condition(false);
            $mol_assert_equal(App.result(), 1);
        },
        async 'Wait for data'($) {
            class App extends $mol_object2 {
                static $ = $;
                static async source() {
                    return 'Jin';
                }
                static middle() {
                    return $mol_wire_sync(this).source();
                }
                static target() {
                    return this.middle();
                }
                static test() {
                    $mol_assert_equal(App.target(), 'Jin');
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "middle", null);
            __decorate([
                $mol_wire_solo
            ], App, "target", null);
            __decorate([
                $mol_wire_method
            ], App, "test", null);
            await $mol_wire_async(App).test();
        },
        'Auto destroy on long alone'($) {
            let destroyed = false;
            class App extends $mol_object2 {
                static $ = $;
                static showing(next = true) {
                    return next;
                }
                static details() {
                    return {
                        destructor() {
                            destroyed = true;
                        }
                    };
                }
                static render() {
                    return this.showing() ? this.details() : null;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "showing", null);
            __decorate([
                $mol_wire_solo
            ], App, "details", null);
            __decorate([
                $mol_wire_solo
            ], App, "render", null);
            const details = App.render();
            $mol_assert_ok(details);
            App.showing(false);
            $mol_assert_not(App.render());
            App.showing(true);
            $mol_assert_equal(App.render(), details);
            $mol_wire_fiber.sync();
            $mol_assert_not(destroyed);
            App.showing(false);
            $mol_wire_fiber.sync();
            $mol_assert_ok(destroyed);
            App.showing(true);
            $mol_assert_unique(App.render(), details);
        },
        // https://github.com/nin-jin/slides/tree/master/reactivity#wish-stability
        async 'Hold pubs while wait async task'($) {
            class App extends $mol_object2 {
                static $ = $;
                static counter = 0;
                static resets(next) {
                    return ($mol_wire_probe(() => this.resets()) ?? -1) + 1;
                }
                static async wait() { }
                static value() {
                    return ++this.counter;
                }
                static result() {
                    if (this.resets())
                        $mol_wire_sync(this).wait();
                    return this.value();
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "resets", null);
            __decorate([
                $mol_wire_solo
            ], App, "value", null);
            __decorate([
                $mol_wire_solo
            ], App, "result", null);
            $mol_assert_equal(App.result(), 1);
            App.resets(null);
            $mol_wire_fiber.sync();
            $mol_assert_equal(await $mol_wire_async(App).result(), 1);
        },
        'Owned value has js-path name'() {
            class App extends $mol_object2 {
                static title() {
                    return new $mol_object2;
                }
            }
            __decorate([
                $mol_wire_solo
            ], App, "title", null);
            $mol_assert_equal(`${App.title()}`, 'App.title<>');
        },
        'Unsubscribe from temp pubs on complete'($) {
            class Random extends $mol_object2 {
                static $ = $;
                static seed() {
                    return Math.random();
                }
                static resets(next) {
                    return Math.random();
                }
                static value() {
                    this.resets();
                    return this.seed();
                }
            }
            __decorate([
                $mol_wire_method
            ], Random, "seed", null);
            __decorate([
                $mol_wire_solo
            ], Random, "resets", null);
            __decorate([
                $mol_wire_solo
            ], Random, "value", null);
            const first = Random.value();
            Random.resets(null);
            $mol_assert_unique(Random.value(), first);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        async 'Error caching'($) {
            const next_cached = 123;
            class Some extends $mol_object2 {
                static $ = $;
                static data(id, next) {
                    if (next)
                        return next;
                    setTimeout(() => {
                        $mol_wire_async(this).data(id, next_cached);
                    }, 10);
                    $mol_fail_hidden(new Promise(() => { }));
                }
                static run() {
                    return this.data('1');
                }
            }
            __decorate([
                $mol_wire_plex
            ], Some, "data", null);
            __decorate([
                $mol_wire_method
            ], Some, "run", null);
            const val = await $mol_wire_async(Some).run();
            $mol_assert_equal(val, next_cached);
        },
        'Memoize by single simple key'($) {
            class Team extends $mol_object2 {
                static $ = $;
                static user_name(user, next) {
                    return next ?? user;
                }
                static user_names() {
                    return [
                        this.user_name('jin'),
                        this.user_name('john'),
                    ];
                }
            }
            __decorate([
                $mol_wire_plex
            ], Team, "user_name", null);
            __decorate([
                $mol_wire_solo
            ], Team, "user_names", null);
            $mol_assert_like(Team.user_names(), ['jin', 'john']);
            Team.user_name('jin', 'JIN');
            $mol_assert_like(Team.user_names(), ['JIN', 'john']);
        },
        'Memoize by single complex key'($) {
            class Map extends $mol_object2 {
                static $ = $;
                static tile(pos) {
                    return new String(`/tile=${pos}`);
                }
                static test() {
                    $mol_assert_like(this.tile([0, 1]), new String('/tile=0,1'));
                    $mol_assert_equal(this.tile([0, 1]), this.tile([0, 1]));
                }
            }
            __decorate([
                $mol_wire_plex
            ], Map, "tile", null);
            __decorate([
                $mol_wire_method
            ], Map, "test", null);
            Map.test();
        },
        'Owned value has js-path name'() {
            class App extends $mol_object2 {
                static like(friend) {
                    return new $mol_object2;
                }
                static relation([friend, props]) {
                    return new $mol_object2;
                }
            }
            __decorate([
                $mol_wire_plex
            ], App, "like", null);
            __decorate([
                $mol_wire_plex
            ], App, "relation", null);
            $mol_assert_equal(`${App.like(123)}`, 'App.like<123>');
            $mol_assert_equal(`${App.relation([123, [456]])}`, 'App.relation<[123,[456]]>');
        },
        'Deep deps'($) {
            class Fib extends $mol_object2 {
                static $ = $;
                static sums = 0;
                static value(index, next) {
                    if (next)
                        return next;
                    if (index < 2)
                        return 1;
                    ++this.sums;
                    return this.value(index - 1) + this.value(index - 2);
                }
            }
            __decorate([
                $mol_wire_plex
            ], Fib, "value", null);
            $mol_assert_equal(Fib.value(4), 5);
            $mol_assert_equal(Fib.sums, 3);
            Fib.value(1, 2);
            $mol_assert_equal(Fib.value(4), 8);
            $mol_assert_equal(Fib.sums, 6);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'Previous value'() {
            class Cache extends $mol_object2 {
                static store(next) {
                    if (!next)
                        return {};
                    return {
                        ...$mol_wire_probe(() => this.store()) ?? {},
                        ...next,
                    };
                }
            }
            __decorate([
                $mol_wire_solo
            ], Cache, "store", null);
            $mol_assert_like(Cache.store(), {});
            $mol_assert_like(Cache.store({ foo: 666 }), { foo: 666 });
            $mol_assert_like(Cache.store({ bar: 777 }), { foo: 666, bar: 777 });
        },
    });
})($ || ($ = {}));

;
"use strict";
/** @jsx $mol_jsx */
var $;
(function ($) {
    $mol_test({
        'Primitives'() {
            $mol_assert_equal($mol_key(null), 'null');
            $mol_assert_equal($mol_key(false), 'false');
            $mol_assert_equal($mol_key(true), 'true');
            $mol_assert_equal($mol_key(0), '0');
            $mol_assert_equal($mol_key(1n << 64n), '18446744073709551616n');
            $mol_assert_equal($mol_key(''), '""');
        },
        'Array & POJO'() {
            $mol_assert_equal($mol_key([null]), '[null]');
            $mol_assert_equal($mol_key({ foo: 0 }), '{"foo":0}');
            $mol_assert_equal($mol_key({ foo: [false] }), '{"foo":[false]}');
        },
        'Uint8Array'() {
            $mol_assert_equal($mol_key(new Uint8Array([1, 2])), 'Uint8Array([1,2])');
            $mol_assert_equal($mol_key([new Uint8Array([1, 2])]), '[Uint8Array([1,2])]');
            $mol_assert_equal($mol_key({ foo: new Uint8Array([1, 2]) }), '{"foo":Uint8Array([1,2])}');
        },
        'Function'() {
            const func = () => { };
            $mol_assert_equal($mol_key(func), $mol_key(func));
            $mol_assert_unique($mol_key(func), $mol_key(() => { }));
        },
        'Objects'() {
            class User {
            }
            const jin = new User();
            $mol_assert_equal($mol_key(jin), $mol_key(jin));
            $mol_assert_unique($mol_key(jin), $mol_key(new User()));
        },
        'Elements'() {
            const foo = $mol_jsx("div", null, "bar");
            $mol_assert_equal($mol_key(foo), $mol_key(foo));
            $mol_assert_unique($mol_key(foo), $mol_key($mol_jsx("div", null, "bar")));
        },
        'Custom JSON representation'() {
            class User {
                toJSON() { return 'jin'; }
            }
            $mol_assert_unique([$mol_key(new User)], [$mol_key(new User)]);
        },
        'Custom key handler'() {
            class User {
                name;
                age;
                constructor(name, age) {
                    this.name = name;
                    this.age = age;
                }
                [$mol_key_handle]() { return `User(${JSON.stringify(this.name)})`; }
            }
            $mol_assert_equal($mol_key([new User('jin', 16)]), $mol_key([new User('jin', 18)]), '[User("jin")]');
        },
        'Special native classes'() {
            $mol_assert_equal($mol_key(new Date('xyz')), 'Date(NaN)');
            $mol_assert_equal($mol_key(new Date(12345)), 'Date(12345)');
            $mol_assert_equal($mol_key(/./), '/./');
            $mol_assert_equal($mol_key(/\./gimsu), '/\\./gimsu');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        $.$mol_after_frame = $mol_after_mock_commmon;
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'return result without errors'() {
            $mol_assert_equal($mol_try(() => false), false);
        },
        //'return error if thrown'() {
        //	
        //	const error = new Error( '$mol_try test error' )
        //	$mol_assert_equal( $mol_try( ()=> { throw error } ) , error )
        //	
        //} ,
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => $.$mol_fail_log = () => false);
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Watch and logs reactive states. Logger automatically added to test bundle which is adding to `test.html`. */
    class $mol_wire_log extends $mol_object2 {
        static watch(task) {
            return task;
        }
        static track(fiber) {
            const prev = $mol_wire_probe(() => this.track(fiber));
            let next;
            try {
                next = fiber.sync();
            }
            finally {
                for (const pub of fiber.pub_list) {
                    if (pub instanceof $mol_wire_fiber) {
                        this.track(pub);
                    }
                }
            }
            if (fiber.host === this)
                return next;
            if ($mol_compare_deep(prev, next)) {
                this.$.$mol_log3_rise({
                    message: '💧 Same',
                    place: fiber,
                });
            }
            else if (prev !== undefined) {
                this.$.$mol_log3_rise({
                    message: '🔥 Next',
                    place: fiber,
                    prev,
                });
            }
            return next;
        }
        static active() {
            try {
                this.watch()?.();
            }
            catch (error) {
                $mol_fail_log(error);
            }
            finally {
                for (const pub of $mol_wire_auto().pub_list) {
                    if (pub instanceof $mol_wire_fiber) {
                        this.track(pub);
                    }
                }
            }
        }
    }
    __decorate([
        $mol_mem
    ], $mol_wire_log, "watch", null);
    __decorate([
        $mol_mem_key
    ], $mol_wire_log, "track", null);
    __decorate([
        $mol_mem
    ], $mol_wire_log, "active", null);
    $.$mol_wire_log = $mol_wire_log;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_wire_log.active();
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'all cases of using maybe'() {
            $mol_assert_equal($mol_maybe(0)[0], 0);
            $mol_assert_equal($mol_maybe(false)[0], false);
            $mol_assert_equal($mol_maybe(null)[0], void 0);
            $mol_assert_equal($mol_maybe(void 0)[0], void 0);
            $mol_assert_equal($mol_maybe(void 0).map(v => v.toString())[0], void 0);
            $mol_assert_equal($mol_maybe(0).map(v => v.toString())[0], '0');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'run callback'() {
            class Plus1 extends $mol_wrapper {
                static wrap(task) {
                    return function (...args) {
                        return task.call(this, ...args) + 1;
                    };
                }
            }
            $mol_assert_equal(Plus1.run(() => 2), 3);
        },
        'wrap function'() {
            class Plus1 extends $mol_wrapper {
                static wrap(task) {
                    return function (...args) {
                        return task.call(this, ...args) + 1;
                    };
                }
            }
            const obj = {
                level: 2,
                pow: Plus1.func(function (a) {
                    return a ** this.level;
                })
            };
            $mol_assert_equal(obj.pow(2), 5);
        },
        'decorate field getter'() {
            class Plus1 extends $mol_wrapper {
                static last = 0;
                static wrap(task) {
                    return function (...args) {
                        return Plus1.last = (task.call(this, ...args) || 0) + 1;
                    };
                }
            }
            class Foo {
                static get two() {
                    return 1;
                }
                static set two(next) { }
            }
            __decorate([
                Plus1.field
            ], Foo, "two", null);
            $mol_assert_equal(Foo.two, 2);
            Foo.two = 3;
            $mol_assert_equal(Plus1.last, 2);
            $mol_assert_equal(Foo.two, 2);
        },
        'decorate instance method'() {
            class Plus1 extends $mol_wrapper {
                static wrap(task) {
                    return function (...args) {
                        return task.call(this, ...args) + 1;
                    };
                }
            }
            class Foo1 {
                level = 2;
                pow(a) {
                    return a ** this.level;
                }
            }
            __decorate([
                Plus1.method
            ], Foo1.prototype, "pow", null);
            const Foo2 = Foo1;
            const foo = new Foo2;
            $mol_assert_equal(foo.pow(2), 5);
        },
        'decorate static method'() {
            class Plus1 extends $mol_wrapper {
                static wrap(task) {
                    return function (...args) {
                        return task.call(this, ...args) + 1;
                    };
                }
            }
            class Foo {
                static level = 2;
                static pow(a) {
                    return a ** this.level;
                }
            }
            __decorate([
                Plus1.method
            ], Foo, "pow", null);
            $mol_assert_equal(Foo.pow(2), 5);
        },
        'decorate class'() {
            class BarInc extends $mol_wrapper {
                static wrap(task) {
                    return function (...args) {
                        const foo = task.call(this, ...args);
                        foo.bar++;
                        return foo;
                    };
                }
            }
            let Foo = class Foo {
                bar;
                constructor(bar) {
                    this.bar = bar;
                }
            };
            Foo = __decorate([
                BarInc.class
            ], Foo);
            $mol_assert_equal(new Foo(2).bar, 3);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'memoize field'() {
            class Foo {
                static one = 1;
                static get two() {
                    return ++this.one;
                }
                static set two(next) { }
            }
            __decorate([
                $mol_memo.field
            ], Foo, "two", null);
            $mol_assert_equal(Foo.two, 2);
            $mol_assert_equal(Foo.two, 2);
            Foo.two = 3;
            $mol_assert_equal(Foo.two, 3);
            $mol_assert_equal(Foo.two, 3);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'const returns stored value'() {
            const foo = { bar: $mol_const(Math.random()) };
            $mol_assert_equal(foo.bar(), foo.bar());
            $mol_assert_equal(foo.bar(), foo.bar['()']);
        },
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'id auto generation'($) {
            class $mol_view_test_item extends $mol_view {
            }
            class $mol_view_test_block extends $mol_view {
                static $ = $;
                element(id) {
                    return new $mol_view_test_item();
                }
            }
            __decorate([
                $mol_mem_key
            ], $mol_view_test_block.prototype, "element", null);
            var x = $mol_view_test_block.Root(0);
            $mol_assert_equal(x.dom_node().id, '$mol_view_test_block.Root(0)');
            $mol_assert_equal(x.element(0).dom_node().id, '$mol_view_test_block.Root(0).element(0)');
        },
        'caching ref to dom node'($) {
            var x = new class extends $mol_view {
            };
            x.$ = $;
            $mol_assert_equal(x.dom_node(), x.dom_node());
        },
        'content render'($) {
            class $mol_view_test extends $mol_view {
                sub() {
                    return ['lol', 5];
                }
            }
            var x = new $mol_view_test();
            x.$ = $;
            var node = x.dom_tree();
            $mol_assert_equal(node.innerHTML, 'lol5');
        },
        'bem attributes generation'($) {
            class $mol_view_test_item extends $mol_view {
            }
            class $mol_view_test_block extends $mol_view {
                Element(id) {
                    return new $mol_view_test_item();
                }
            }
            __decorate([
                $mol_mem_key
            ], $mol_view_test_block.prototype, "Element", null);
            var x = new $mol_view_test_block();
            x.$ = $;
            $mol_assert_equal(x.dom_node().getAttribute('mol_view_test_block'), '');
            $mol_assert_equal(x.dom_node().getAttribute('mol_view'), '');
            $mol_assert_equal(x.Element(0).dom_node().getAttribute('mol_view_test_block_element'), '');
            $mol_assert_equal(x.Element(0).dom_node().getAttribute('mol_view_test_item'), '');
            $mol_assert_equal(x.Element(0).dom_node().getAttribute('mol_view'), '');
        },
        'render custom attributes'($) {
            class $mol_view_test extends $mol_view {
                attr() {
                    return {
                        'href': '#haha',
                        'required': true,
                        'hidden': false,
                    };
                }
            }
            var x = new $mol_view_test();
            x.$ = $;
            var node = x.dom_tree();
            $mol_assert_equal(node.getAttribute('href'), '#haha');
            $mol_assert_equal(node.getAttribute('required'), 'true');
            $mol_assert_equal(node.getAttribute('hidden'), null);
        },
        'render custom fields'($) {
            class $mol_view_test extends $mol_view {
                field() {
                    return {
                        'hidden': true
                    };
                }
            }
            var x = new $mol_view_test();
            x.$ = $;
            var node = x.dom_tree();
            $mol_assert_equal(node.hidden, true);
        },
        'attach event handlers'($) {
            var clicked = false;
            class $mol_view_test extends $mol_view {
                event() {
                    return {
                        'click': (next) => this.event_click(next)
                    };
                }
                event_click(next) {
                    clicked = true;
                }
            }
            var x = new $mol_view_test();
            x.$ = $;
            var node = x.dom_node();
            node.click();
            $mol_assert_ok(clicked);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push(context => {
        class $mol_state_arg_mock extends $mol_state_arg {
            static $ = context;
            static href(next) { return next || ''; }
            static go(next) {
                this.href(this.link(next));
            }
        }
        __decorate([
            $mol_mem
        ], $mol_state_arg_mock, "href", null);
        __decorate([
            $mol_action
        ], $mol_state_arg_mock, "go", null);
        context.$mol_state_arg = $mol_state_arg_mock;
    });
    $mol_test({
        'args as dictionary'($) {
            $.$mol_state_arg.href('#!foo=bar/xxx');
            $mol_assert_equal($.$mol_state_arg.dict(), { foo: 'bar', xxx: '' });
            $.$mol_state_arg.dict({ foo: null, yyy: '', lol: '123' });
            $mol_assert_equal($.$mol_state_arg.href().replace(/.*#/, '#'), '#!yyy/lol=123');
        },
        'one value from args'($) {
            $.$mol_state_arg.href('#!foo=bar/xxx');
            $mol_assert_equal($.$mol_state_arg.value('foo'), 'bar');
            $mol_assert_equal($.$mol_state_arg.value('xxx'), '');
            $.$mol_state_arg.value('foo', 'lol');
            $mol_assert_equal($.$mol_state_arg.href().replace(/.*#/, '#'), '#!foo=lol/xxx');
            $.$mol_state_arg.value('foo', '');
            $mol_assert_equal($.$mol_state_arg.href().replace(/.*#/, '#'), '#!foo/xxx');
            $.$mol_state_arg.value('foo', null);
            $mol_assert_equal($.$mol_state_arg.href().replace(/.*#/, '#'), '#!xxx');
        },
        'nested args'($) {
            const base = new $.$mol_state_arg('nested.');
            class Nested extends $mol_state_arg {
                constructor(prefix) {
                    super(base.prefix + prefix);
                }
                static value = (key, next) => base.value(key, next);
            }
            $.$mol_state_arg.href('#!foo=bar/nested.xxx=123');
            $mol_assert_equal(Nested.value('foo'), null);
            $mol_assert_equal(Nested.value('xxx'), '123');
            Nested.value('foo', 'lol');
            $mol_assert_equal($.$mol_state_arg.href().replace(/.*#/, '#'), '#!foo=bar/nested.xxx=123/nested.foo=lol');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    /**
     * Category suite for field widgets (Ariakit Form/Field contract):
     * label ↔ control id link, `aria-describedby` for description + visible error,
     * `aria-invalid` only while the error is shown, `aria-required` on the control.
     */
    function $eve_testing_field(opts) {
        const attr = (view, name) => {
            view.dom_tree();
            return opts.control(view).dom_node().getAttribute(name);
        };
        $mol_test({
            'field: label is linked to control'($) {
                const view = opts.make($);
                view.dom_tree();
                $mol_assert_equal(opts.label(view).dom_node().getAttribute('for'), opts.control(view).dom_node().id);
            },
            'field: describedby lists description and visible error'($) {
                const view = opts.make($);
                opts.set_descr(view, 'hint');
                opts.set_error(view, 'boom', true);
                $mol_assert_equal(attr(view, 'aria-describedby'), [
                    opts.descr(view).dom_node().id,
                    opts.error(view).dom_node().id,
                ].join(' '));
                opts.set_error(view, '', true);
                $mol_assert_equal(attr(view, 'aria-describedby'), opts.descr(view).dom_node().id);
                opts.set_descr(view, '');
                $mol_assert_equal(attr(view, 'aria-describedby'), null);
            },
            'field: aria invalid appears only for visible error'($) {
                const view = opts.make($);
                $mol_assert_equal(attr(view, 'aria-invalid'), null);
                opts.set_error(view, 'boom', false);
                $mol_assert_equal(attr(view, 'aria-invalid'), null);
                opts.set_error(view, 'boom', true);
                $mol_assert_equal(attr(view, 'aria-invalid'), 'true');
                opts.set_error(view, '', true);
                $mol_assert_equal(attr(view, 'aria-invalid'), null);
            },
            'field: required is marked on control'($) {
                const view = opts.make($);
                $mol_assert_equal(attr(view, 'aria-required'), null);
                opts.set_required(view, true);
                $mol_assert_equal(attr(view, 'aria-required'), 'true');
            },
        });
    }
    $_1.$eve_testing_field = $eve_testing_field;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    /**
     * Shared contract suite for every Eve widget: one call per component,
     * adopted from Fluent `isConformant` / MUI `describeConformance`.
     */
    function $eve_testing_conformance(klass, opts = {}) {
        const skip = opts.skip ?? [];
        const cases = {
            'conformance: single dom node'($) {
                const view = $eve_testing_make(klass, $);
                const node = $eve_testing_dom(view);
                $mol_assert_equal(node, view.dom_node());
                $mol_assert_equal(node.nodeType, 1);
            },
            'conformance: attr factory maps to dom'($) {
                const view = $eve_testing_make(klass, $);
                const node = $eve_testing_dom(view);
                const attrs = view.attr();
                for (const name in attrs) {
                    const value = attrs[name];
                    if (value === undefined)
                        continue;
                    if (value === false || value === null) {
                        $mol_assert_equal(node.getAttribute(name), null);
                    }
                    else {
                        $mol_assert_equal(node.getAttribute(name), String(value));
                    }
                }
            },
            'conformance: expected root attributes'($) {
                const view = $eve_testing_make(klass, $);
                $eve_testing_dom(view);
                const expected = opts.attr ?? {};
                for (const name in expected) {
                    $mol_assert_equal($eve_testing_attr(view, name), expected[name]);
                }
            },
            'conformance: role semantic'($) {
                if (!opts.role)
                    return;
                const view = $eve_testing_make(klass, $);
                $eve_testing_dom(view);
                $mol_assert_equal($eve_testing_attr(view, 'role'), opts.role);
            },
            'conformance: channels round trip'($) {
                const channels = opts.channels ?? {};
                for (const name in channels) {
                    const view = $eve_testing_make(klass, $);
                    const channel = $eve_testing_channel(view, name);
                    channel(channels[name]);
                    $mol_assert_equal(channel(), channels[name]);
                }
            },
            'conformance: content without holes'($) {
                const view = $eve_testing_make(klass, $);
                $mol_assert_equal(view.sub().some(item => item === undefined), false);
            },
        };
        for (const name in cases) {
            if (skip.includes(name))
                continue;
            $mol_test({ [name]: cases[name] });
        }
    }
    $_1.$eve_testing_conformance = $eve_testing_conformance;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    const $eve_testing_prop_dispatchers = /^(activate|click|clicks|hide|show|toggle|open|close|submit|cancel|confirm|dismiss|select)$/;
    const $eve_testing_prop_dispatcher_tail = /_(press|click|request|next|done|end|outside|escape|key)$/;
    /** Registry slots keyed by item id (`$mol_mem_key`): they demand a key on every call. */
    const $eve_testing_prop_keyed = /^(option|spread|item)_/;
    /** Probe key for keyed registry slots: prefers a real id from Record-valued samples. */
    function $eve_testing_keyed_probe(samples) {
        for (const name in samples) {
            const value = samples[name];
            if (!value || typeof value !== 'object' || Array.isArray(value))
                continue;
            const keys = Object.keys(value);
            if (keys.length)
                return keys[0];
        }
        return 'a';
    }
    /**
     * Property inventory of an Eve widget — every public name it adds above
     * `$mol_*` machinery. Derived from the prototype chain, not from a hand
     * written list, so a new channel can not appear untested by accident.
     */
    function $eve_testing_props(klass) {
        const own = new Map();
        const framework = new Set();
        for (let proto = klass.prototype; proto; proto = Object.getPrototypeOf(proto)) {
            const name = proto?.constructor?.name ?? '';
            const names = Object.getOwnPropertyNames(proto).filter(item => item !== 'constructor');
            // Everything defined by mol itself is machinery, not a widget property.
            if (name.startsWith('$mol_')) {
                for (const item of names)
                    framework.add(item);
                continue;
            }
            for (const item of names) {
                if (own.has(item))
                    continue;
                own.set(item, $eve_testing_prop_kind_of(proto, item));
            }
        }
        return [...own]
            .filter(([name]) => !framework.has(name))
            .map(([name, kind]) => ({ name, kind }))
            .sort((a, b) => a.name < b.name ? -1 : 1);
    }
    $_1.$eve_testing_props = $eve_testing_props;
    function $eve_testing_prop_kind_of(proto, name) {
        const fn = proto[name];
        const arity = typeof fn === 'function' ? fn.length : 0;
        if (name.startsWith('event_'))
            return 'handler';
        if ($eve_testing_prop_dispatchers.test(name))
            return 'handler';
        if ($eve_testing_prop_dispatcher_tail.test(name))
            return 'handler';
        if ($eve_testing_prop_keyed.test(name))
            return 'keyed';
        if (/^[A-Z]/.test(name))
            return 'factory';
        if (arity > 0)
            return 'channel';
        return 'derived';
    }
    /**
     * One base test per property: the widget exposes it, accepts it and renders
     * with it. Semantic round trips live in `$eve_testing_conformance` channels;
     * this suite guarantees coverage — every property meets the renderer.
     */
    function $eve_testing_props_suite(klass, opts = {}) {
        const skip = opts.skip ?? {};
        const samples = opts.samples ?? {};
        const handlers = new Set(opts.handlers ?? []);
        const props = $eve_testing_props(klass);
        const tested = new Set(['attr', 'event', 'sub']);
        for (const prop of props) {
            if (handlers.has(prop.name))
                prop.kind = 'handler';
            tested.add(prop.name);
            if (skip[prop.name] !== undefined)
                continue;
            $mol_test({
                [`props: ${klass.name}: ${prop.name} (${prop.kind})`]($) {
                    // Виджеты могут ссылаться на state args; в node реального URL нет.
                    $eve_testing_state_arg_safe($);
                    const sample = prop.name in samples
                        ? samples[prop.name]
                        : (prop.kind === 'handler' ? $eve_testing_click_event() : undefined);
                    const probe = $eve_testing_keyed_probe(samples);
                    // Read-only slots are set by shadowing them, channels by writing.
                    // Keyed registry slots are never shadowed: they need their real method and a key.
                    const view = (prop.kind === 'channel' || prop.kind === 'handler' || prop.kind === 'keyed')
                        ? $eve_testing_make(klass, $)
                        : $eve_testing_make(klass, $, sample !== undefined ? { [prop.name]: sample } : {});
                    const method = view[prop.name];
                    $mol_assert_equal(typeof method, 'function');
                    let before;
                    if (prop.kind === 'factory') {
                        before = method.length > 0 ? method.call(view, '') : method.call(view);
                    }
                    else if (prop.kind === 'keyed') {
                        before = method.call(view, probe);
                    }
                    else if (prop.kind !== 'handler') {
                        before = method.call(view);
                    }
                    // The widget renders with the property at its sample value.
                    if (prop.kind === 'channel') {
                        const channel = $eve_testing_channel(view, prop.name);
                        channel(sample ?? before);
                        $mol_assert_equal(channel(), sample ?? before);
                    }
                    if (prop.kind === 'handler') {
                        method.call(view, sample);
                    }
                    // Keyed slot is dispatched with a probe key, never bare (its key is mandatory).
                    if (prop.kind === 'keyed' && sample !== undefined) {
                        method.call(view, probe, sample);
                    }
                    const node = $eve_testing_dom(view);
                    $mol_assert_equal(node.querySelector('[mol_view_error]'), null);
                    // Reread after render: the property survives the DOM sync.
                    if (prop.kind === 'channel') {
                        $mol_assert_equal($eve_testing_channel(view, prop.name)(), sample ?? before);
                    }
                    else if (prop.kind === 'keyed') {
                        method.call(view, probe);
                    }
                    else if (prop.kind === 'derived') {
                        const after = method.call(view);
                        if (sample !== undefined)
                            $mol_assert_equal(after, sample);
                    }
                },
            });
        }
        // Silent shrinks of the contract must fail: dead skip entries or sample
        // names mean the suite no longer matches the widget.
        $mol_test({
            [`props: ${klass.name}: inventory is exact`]($) {
                void $;
                for (const name in skip) {
                    $mol_assert_equal(tested.has(name), true);
                }
                const names = new Set(props.map(prop => prop.name));
                for (const name in samples) {
                    $mol_assert_equal(names.has(name) || handlers.has(name), true);
                }
                for (const name of handlers) {
                    $mol_assert_equal(names.has(name), true);
                }
                $mol_assert_equal(props.length > 0, true);
            },
        });
        $_1.$eve_testing_props_registry.add(klass.name);
    }
    $_1.$eve_testing_props_suite = $eve_testing_props_suite;
    /** Widgets whose property inventory is covered by `$eve_testing_props_suite`. */
    $_1.$eve_testing_props_registry = new Set();
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    /**
     * Behavior suite for action widgets (button, link, command).
     * Keyboard contract per WAI-ARIA APG button pattern: Enter and Space activate.
     */
    function $eve_testing_action(opts) {
        $mol_test({
            'action: click fires'($) {
                const view = opts.make($);
                opts.activate(view, $eve_testing_click_event());
                $mol_assert_equal(opts.events(view).length, 1);
            },
            'action: disabled blocks click'($) {
                const view = opts.make($);
                opts.enable(view, false);
                opts.activate(view, $eve_testing_click_event());
                $mol_assert_equal(opts.events(view).length, 0);
            },
            'action: enter fires'($) {
                const view = opts.make($);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.enter));
                $mol_assert_equal(opts.events(view).length, 1);
            },
            'action: space fires'($) {
                const view = opts.make($);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.space));
                $mol_assert_equal(opts.events(view).length, 1);
            },
            'action: other keys do not fire'($) {
                const view = opts.make($);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.left));
                $mol_assert_equal(opts.events(view).length, 0);
            },
        });
    }
    $_1.$eve_testing_action = $eve_testing_action;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    /**
     * Behavior suite for toggle widgets (checkbox, switch, radio, chip-like pickers).
     * Contract: aria-checked always mirrors state, indeterminate renders as mixed.
     */
    function $eve_testing_toggle(opts) {
        $mol_test({
            'toggle: switches on and off'($) {
                const view = opts.make($);
                $mol_assert_equal(opts.check(view), false);
                opts.toggle(view, $eve_testing_click_event());
                $mol_assert_equal(opts.check(view), true);
                opts.toggle(view, $eve_testing_click_event());
                $mol_assert_equal(opts.check(view), false);
            },
            'toggle: disabled blocks switching'($) {
                const view = opts.make($);
                opts.disable(view, true);
                opts.toggle(view, $eve_testing_click_event());
                $mol_assert_equal(opts.check(view), false);
            },
            'toggle: aria-checked mirrors state'($) {
                const view = opts.make($);
                $mol_assert_equal(opts.aria(view), 'false');
                opts.toggle(view, $eve_testing_click_event());
                $mol_assert_equal(opts.aria(view), 'true');
            },
            'toggle: indeterminate is mixed'($) {
                if (!opts.indeterminate)
                    return;
                const view = opts.make($);
                opts.indeterminate(view, true);
                $mol_assert_equal(opts.aria(view), 'mixed');
                opts.indeterminate(view, false);
                $mol_assert_equal(opts.aria(view), 'false');
            },
        });
    }
    $_1.$eve_testing_toggle = $eve_testing_toggle;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    /**
     * Behavior suite for overlay cores (openable/dismissable/popper family).
     * Contract: cancelable hide request, Escape discipline of the level stack,
     * outside clicks behind an option, focus return, presence transitions.
     */
    function $eve_testing_overlay(opts) {
        const skip = opts.skip ?? [];
        const cases = {
            'overlay: showed round trip'($) {
                const view = opts.make($);
                $mol_assert_equal(opts.showed(view), false);
                opts.show(view);
                $mol_assert_equal(opts.showed(view), true);
                opts.hide(view);
                $mol_assert_equal(opts.showed(view), false);
            },
            'overlay: hide request is cancellable'($) {
                const view = opts.make($);
                opts.show(view);
                opts.veto(view, true);
                opts.hide(view);
                $mol_assert_equal(opts.showed(view), true);
                opts.veto(view, false);
                opts.hide(view);
                $mol_assert_equal(opts.showed(view), false);
            },
            'overlay: escape hides'($) {
                const view = opts.make($);
                opts.show(view);
                opts.key_down(view, $eve_testing_key_event($mol_keyboard_code.escape));
                $mol_assert_equal(opts.showed(view), false);
            },
            'overlay: escape hide is cancellable'($) {
                const view = opts.make($);
                opts.show(view);
                opts.veto(view, true);
                opts.key_down(view, $eve_testing_key_event($mol_keyboard_code.escape));
                $mol_assert_equal(opts.showed(view), true);
                opts.veto(view, false);
                opts.key_down(view, $eve_testing_key_event($mol_keyboard_code.escape));
                $mol_assert_equal(opts.showed(view), false);
            },
            'overlay: outside click hides when option on'($) {
                const view = opts.make($);
                opts.outside_option(view, true);
                opts.show(view);
                opts.outside(view, $eve_testing_click_event());
                $mol_assert_equal(opts.showed(view), false);
            },
            'overlay: outside click ignored when option off'($) {
                const view = opts.make($);
                opts.show(view);
                opts.outside(view, $eve_testing_click_event());
                $mol_assert_equal(opts.showed(view), true);
                // Тест чистит стек уровней за собой: синглтон-реестр глобален.
                opts.hide(view);
            },
            'overlay: escape closes only top level'($) {
                const bottom = opts.make($);
                const top = opts.make($);
                opts.show(bottom);
                opts.show(top);
                opts.key_down(bottom, $eve_testing_key_event($mol_keyboard_code.escape));
                $mol_assert_equal(opts.showed(bottom), true);
                $mol_assert_equal(opts.showed(top), true);
                opts.key_down(top, $eve_testing_key_event($mol_keyboard_code.escape));
                $mol_assert_equal(opts.showed(top), false);
                $mol_assert_equal(opts.showed(bottom), true);
                opts.key_down(bottom, $eve_testing_key_event($mol_keyboard_code.escape));
                $mol_assert_equal(opts.showed(bottom), false);
            },
            'overlay: presence enter open leave closed'($) {
                const view = opts.make($);
                opts.show(view);
                $mol_assert_equal(opts.presence(view), 'enter');
                opts.presence_end(view);
                $mol_assert_equal(opts.presence(view), 'open');
                opts.hide(view);
                $mol_assert_equal(opts.presence(view), 'leave');
                opts.presence_end(view);
                $mol_assert_equal(opts.presence(view), 'closed');
            },
            'overlay: focus returns to trigger'($) {
                if (!opts.focus_return)
                    return;
                const doc = $mol_dom_context.document;
                const trigger = doc.createElement('button');
                doc.body.appendChild(trigger);
                trigger.focus();
                const view = opts.make($);
                doc.body.appendChild($eve_testing_dom(view));
                opts.focus_return(view, trigger);
                opts.show(view);
                const other = doc.createElement('button');
                doc.body.appendChild(other);
                other.focus();
                opts.hide(view);
                $mol_assert_equal(doc.activeElement, trigger);
                trigger.remove();
                other.remove();
            },
        };
        for (const name in cases) {
            if (skip.includes(name))
                continue;
            $mol_test({ [name]: cases[name] });
        }
    }
    $_1.$eve_testing_overlay = $eve_testing_overlay;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /** Creates view instance with isolated environment context. */
    /**
     * Creates a widget instance. `overrides` shadow read-only slots
     * (view.tree cooked constants) with concrete sample values, so tests can
     * render the widget *with* each of its properties.
     */
    function $eve_testing_make(klass, $$, overrides = {}) {
        const config = { $: $$ };
        for (const key in overrides) {
            const value = overrides[key];
            config[key] = typeof value === 'function' ? value : (() => value);
        }
        return klass.make(config);
    }
    $.$eve_testing_make = $eve_testing_make;
    /** Renders view tree and returns its root DOM node. */
    function $eve_testing_dom(view) {
        return view.dom_tree();
    }
    $.$eve_testing_dom = $eve_testing_dom;
    /** Value of rendered DOM attribute, null when attribute is absent. */
    function $eve_testing_attr(view, name) {
        return view.dom_node().getAttribute(name);
    }
    $.$eve_testing_attr = $eve_testing_attr;
    /** Route to view channel as plain get/set function. */
    function $eve_testing_channel(view, name) {
        const method = view[name];
        return (next) => method.call(view, next);
    }
    $.$eve_testing_channel = $eve_testing_channel;
    /** DOM click event with defaultPrevented support. */
    function $eve_testing_click_event() {
        return new $mol_dom_context.Event('click', { cancelable: true });
    }
    $.$eve_testing_click_event = $eve_testing_click_event;
    /** DOM keydown event carrying legacy keyCode used by $mol views. */
    function $eve_testing_key_event(code) {
        const event = new $mol_dom_context.Event('keydown', { cancelable: true });
        Object.defineProperty(event, 'keyCode', { value: code });
        return event;
    }
    $.$eve_testing_key_event = $eve_testing_key_event;
    /**
     * Makes state arg links resolvable outside a browser.
     * Node bundle resolves href against process.argv which is empty under test runner.
     * `args` seeds the arg state in node format (`foo=bar xxx`).
     */
    function $eve_testing_state_arg_safe(context, args = '') {
        class $mol_state_arg_safe extends $mol_state_arg {
            static store = args;
            static href(next) {
                if (next !== undefined)
                    this.store = next;
                return 'http://localhost/test?' + this.store;
            }
            static dict(next) {
                if (next !== undefined)
                    this.store = this.make_link(next);
                const params = {};
                for (const chunk of this.store.split(' ')) {
                    if (!chunk)
                        continue;
                    const vals = chunk.split('=').map(decodeURIComponent);
                    params[vals.shift()] = vals.join('=');
                }
                return params;
            }
        }
        ;
        context.$mol_state_arg = $mol_state_arg_safe;
    }
    $.$eve_testing_state_arg_safe = $eve_testing_state_arg_safe;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    /**
     * Category suite for collection-backed widgets with roving navigation
     * (`$eve_composite` and everything built on it: lists, menus, tablists...).
     * Contract: DOM order is the navigation order, `active_id` is the single
     * tab stop origin, `disabled` items are skipped, typeahead walks by prefix.
     */
    function $eve_testing_collection(opts) {
        const text = (view, id) => opts.text ? opts.text(view, id) : id;
        $mol_test({
            'collection: active id starts at the dom order origin'($) {
                const view = opts.make($);
                const ids = opts.ids(view);
                $mol_assert_equal(opts.active(view), ids[0]);
            },
            'collection: home and end follow the dom order'($) {
                const view = opts.make($);
                const ids = opts.ids(view);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.end));
                $mol_assert_equal(opts.active(view), ids[ids.length - 1]);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.home));
                $mol_assert_equal(opts.active(view), ids[0]);
            },
            'collection: arrows walk the dom order'($) {
                const view = opts.make($);
                const ids = opts.ids(view);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.down));
                $mol_assert_equal(opts.active(view), ids[1]);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.up));
                $mol_assert_equal(opts.active(view), ids[0]);
            },
            'collection: disabled items are skipped'($) {
                const view = opts.make($);
                const ids = opts.ids(view);
                opts.disable(view, ids[1], true);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.down));
                $mol_assert_equal(opts.active(view), ids[2]);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.up));
                $mol_assert_equal(opts.active(view), ids[0]);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.end));
                $mol_assert_equal(opts.active(view), ids[ids.length - 1]);
                opts.key(view, $eve_testing_key_event($mol_keyboard_code.home));
                $mol_assert_equal(opts.active(view), ids[0]);
            },
            'collection: typeahead jumps to the item by prefix'($) {
                const view = opts.make($);
                const ids = opts.ids(view);
                const target = ids[ids.length - 1];
                const char = text(view, target).slice(0, 1).toLowerCase();
                $mol_assert_equal(char === '', false);
                opts.key(view, $eve_testing_key_event(char.toUpperCase().charCodeAt(0)));
                $mol_assert_equal(opts.active(view), target);
            },
        });
    }
    $_1.$eve_testing_collection = $eve_testing_collection;
})($ || ($ = {}));

;
	($.$eve_focusable) = class $eve_focusable extends ($.$mol_view) {
		tab_index(){
			return 0;
		}
		aria_disabled(){
			return false;
		}
		disabled_native(){
			return false;
		}
		data_focus(){
			return false;
		}
		data_focus_visible(){
			return false;
		}
		event_focus(next){
			if(next !== undefined) return next;
			return null;
		}
		event_blur(next){
			if(next !== undefined) return next;
			return null;
		}
		event_pointer_down(next){
			if(next !== undefined) return next;
			return null;
		}
		event_key_down(next){
			if(next !== undefined) return next;
			return null;
		}
		disabled(next){
			if(next !== undefined) return next;
			return false;
		}
		accessible_when_disabled(next){
			if(next !== undefined) return next;
			return false;
		}
		focus_trap(next){
			if(next !== undefined) return next;
			return false;
		}
		focus_visible(next){
			if(next !== undefined) return next;
			return false;
		}
		nav_allowed(){
			return true;
		}
		focus_items(){
			return [];
		}
		trap_next(next){
			if(next !== undefined) return next;
			return null;
		}
		attr(){
			return {
				...(super.attr()), 
				"tabindex": (this.tab_index()), 
				"aria-disabled": (this.aria_disabled()), 
				"disabled": (this.disabled_native()), 
				"data-focus": (this.data_focus()), 
				"data-focus-visible": (this.data_focus_visible())
			};
		}
		event(){
			return {
				...(super.event()), 
				"focus": (next) => (this.event_focus(next)), 
				"blur": (next) => (this.event_blur(next)), 
				"pointerdown": (next) => (this.event_pointer_down(next)), 
				"keydown": (next) => (this.event_key_down(next))
			};
		}
	};
	($mol_mem(($.$eve_focusable.prototype), "event_focus"));
	($mol_mem(($.$eve_focusable.prototype), "event_blur"));
	($mol_mem(($.$eve_focusable.prototype), "event_pointer_down"));
	($mol_mem(($.$eve_focusable.prototype), "event_key_down"));
	($mol_mem(($.$eve_focusable.prototype), "disabled"));
	($mol_mem(($.$eve_focusable.prototype), "accessible_when_disabled"));
	($mol_mem(($.$eve_focusable.prototype), "focus_trap"));
	($mol_mem(($.$eve_focusable.prototype), "focus_visible"));
	($mol_mem(($.$eve_focusable.prototype), "trap_next"));


;
"use strict";
var $;
(function ($) {
    class $mol_style_sheet_test1 extends $mol_view {
        Item() { return new $mol_view; }
    }
    $.$mol_style_sheet_test1 = $mol_style_sheet_test1;
    class $mol_style_sheet_test2 extends $mol_view {
        List() { return new $mol_style_sheet_test1; }
    }
    $.$mol_style_sheet_test2 = $mol_style_sheet_test2;
    $mol_test({
        'component block styles'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                display: 'block',
                zIndex: 1,
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tdisplay: block;\n\tz-index: 1;\n}\n');
        },
        'various units'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                width: '50%',
                height: '50px',
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\twidth: 50%;\n\theight: 50px;\n}\n');
        },
        'various functions'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const { calc } = $mol_style_func;
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                width: calc(`100% - 1px`),
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\twidth: calc(100% - 1px);\n}\n');
        },
        'property groups'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                flex: {
                    grow: 5,
                    shrink: 10,
                }
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tflex-grow: 5;\n\tflex-shrink: 10;\n}\n');
        },
        'custom properties'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                '--isVariable': 'yes',
                '--is_variable': 'no',
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\t--is-variable: yes;\n\t--is_variable: no;\n}\n');
        },
        'custom property groups'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                '--variable': {
                    test1: '5px',
                    test2: '10px',
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\t--variable-test1: 5px;\n\t--variable-test2: 10px;\n}\n');
        },
        'property shorthand'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                padding: ['5px', 'auto'],
                margin: ['10px', 'auto'],
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tpadding: 5px auto;\n\tmargin: 10px auto;\n}\n');
        },
        'sequenced values'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const { url } = $mol_style_func;
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                background: {
                    image: [[url('foo')], [url('bar')]],
                    size: [['cover'], ['contain']],
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tbackground-image: url("foo"),url("bar");\n\tbackground-size: cover,contain;\n}\n');
        },
        'sequenced structs'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                box: {
                    shadow: [
                        {
                            inset: true,
                            x: 0,
                            y: 0,
                            blur: '0.5rem',
                            spread: 0,
                            color: 'red',
                        },
                        {
                            inset: false,
                            x: 0,
                            y: 0,
                            blur: '0.5rem',
                            spread: 0,
                            color: 'blue',
                        },
                    ],
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tbox-shadow: inset 0 0 0.5rem 0 red,0 0 0.5rem 0 blue;\n}\n');
        },
        'component block styles with pseudo class'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                ':focus': {
                    display: 'block',
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n[mol_style_sheet_test]:focus {\n\tdisplay: block;\n}\n');
        },
        'component block styles with pseudo element'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                '::first-line': {
                    display: 'block',
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n[mol_style_sheet_test]::first-line {\n\tdisplay: block;\n}\n');
        },
        'component block styles with media query'() {
            class $mol_style_sheet_test extends $mol_view {
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                '@media': {
                    'print': {
                        display: 'block',
                    },
                    '(max-width: 640px)': {
                        display: 'inline',
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n@media print {\n[mol_style_sheet_test] {\n\tdisplay: block;\n}\n}\n@media (max-width: 640px) {\n[mol_style_sheet_test] {\n\tdisplay: inline;\n}\n}\n');
        },
        'component block styles with attribute value'() {
            class $mol_style_sheet_test extends $mol_view {
                attr() {
                    return {
                        mol_theme: '$mol_theme_dark'
                    };
                }
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                '@': {
                    mol_theme: {
                        '$mol_theme_dark': {
                            display: 'block',
                        },
                    },
                    disabled: {
                        'true': {
                            width: '100%',
                        },
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n[mol_style_sheet_test]:where([mol_theme="$mol_theme_dark"]) {\n\tdisplay: block;\n}\n[mol_style_sheet_test]:where([disabled="true"]) {\n\twidth: 100%;\n}\n');
        },
        'component block styles with attribute value (short syntax)'() {
            class $mol_style_sheet_test extends $mol_view {
                attr() {
                    return {
                        mol_theme: '$mol_theme_dark'
                    };
                }
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                '[mol_theme]': {
                    '$mol_theme_dark': {
                        display: 'block',
                    },
                },
                '[disabled]': {
                    'true': {
                        width: '100%',
                    },
                    'false': {
                        width: '50%',
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n[mol_style_sheet_test]:where([mol_theme="$mol_theme_dark"]) {\n\tdisplay: block;\n}\n[mol_style_sheet_test]:where([disabled="true"]) {\n\twidth: 100%;\n}\n[mol_style_sheet_test]:where([disabled="false"]) {\n\twidth: 50%;\n}\n');
        },
        'component element styles'() {
            class $mol_style_sheet_test extends $mol_view {
                Item() { return new $mol_view; }
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                color: 'red',
                Item: {
                    display: 'block',
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test] {\n\tcolor: red;\n}\n[mol_style_sheet_test_item] {\n\tdisplay: block;\n}\n');
        },
        'component element of element styles'() {
            const sheet = $mol_style_sheet($mol_style_sheet_test2, {
                width: '100%',
                List: {
                    color: 'red',
                    Item: {
                        display: 'block',
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test2] {\n\twidth: 100%;\n}\n[mol_style_sheet_test2_list] {\n\tcolor: red;\n}\n[mol_style_sheet_test2_list_item] {\n\tdisplay: block;\n}\n');
        },
        'component element styles with block attribute value'() {
            class $mol_style_sheet_test extends $mol_view {
                Item() { return new $mol_view; }
                attr() {
                    return {
                        mol_theme: '$mol_theme_dark',
                        disabled: true,
                    };
                }
            }
            const sheet = $mol_style_sheet($mol_style_sheet_test, {
                '@': {
                    mol_theme: {
                        '$mol_theme_dark': {
                            Item: {
                                color: 'red',
                            },
                        },
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test]:where([mol_theme="$mol_theme_dark"]) :where([mol_style_sheet_test_item]) {\n\tcolor: red;\n}\n');
        },
        'inner component styles by class'() {
            const sheet = $mol_style_sheet($mol_style_sheet_test2, {
                color: 'red',
                $mol_style_sheet_test1: {
                    display: 'block',
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test2] {\n\tcolor: red;\n}\n[mol_style_sheet_test2] :where([mol_style_sheet_test1]) {\n\tdisplay: block;\n}\n');
        },
        'child component styles by class'() {
            const sheet = $mol_style_sheet($mol_style_sheet_test2, {
                color: 'red',
                '>': {
                    $mol_style_sheet_test1: {
                        display: 'block',
                    },
                    $mol_style_sheet_test2: {
                        display: 'inline',
                    },
                },
            });
            $mol_assert_equal(sheet, '[mol_style_sheet_test2] {\n\tcolor: red;\n}\n[mol_style_sheet_test2] > :where([mol_style_sheet_test1]) {\n\tdisplay: block;\n}\n[mol_style_sheet_test2] > :where([mol_style_sheet_test2]) {\n\tdisplay: inline;\n}\n');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Чистая геометрия фокуса: цикл таб-остановки вдоль элементов.
     *
     * Направление и границы решаются здесь — без DOM, поэтому проверяются в node.
     * DOM-слой только подаёт сюда список фокусируемых узлов.
     */
    /** Следующий элемент цикла фокуса (ловушка таба). null — нет ни одного элемента. */
    function $eve_focusable_cycle(items, current, backward = false) {
        if (items.length === 0)
            return null;
        const index = current === null ? -1 : items.indexOf(current);
        if (index < 0)
            return backward ? items[items.length - 1] : items[0];
        const step = backward ? -1 : 1;
        const moved = (index + step + items.length) % items.length;
        return items[moved];
    }
    $.$eve_focusable_cycle = $eve_focusable_cycle;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function focusable_make($) {
        // Базовый класс берётся в момент прогона теста: в бандле impl-класс
        // переписывает `$.$eve_focusable` после eval-модуля тестов (см. testing/README).
        class $eve_focusable_test extends $eve_focusable {
            focused_state = false;
            focused(next) {
                if (next !== undefined)
                    this.focused_state = next;
                return this.focused_state;
            }
        }
        const view = new $eve_focusable_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_focusable, {
        samples: {
            'focus_trap': true,
        },
    });
    $eve_testing_conformance($eve_focusable, {
        attr: {
            'tabindex': '0',
            'aria-disabled': null,
            'disabled': null,
            'data-focus': null,
            'data-focus-visible': null,
        },
        channels: {
            'disabled': true,
            'accessible_when_disabled': true,
            'focus_trap': true,
            'focus_visible': true,
        },
    });
    $mol_test({
        'focusable: native disabled drops tab stop'($) {
            const view = focusable_make($);
            view.disabled(true);
            $mol_assert_equal(view.nav_allowed(), false);
            $mol_assert_equal(view.tab_index(), -1);
            $mol_assert_equal(view.disabled_native(), true);
            $mol_assert_equal(view.aria_disabled(), false);
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'disabled'), 'true');
            $mol_assert_equal($eve_testing_attr(view, 'tabindex'), '-1');
            $mol_assert_equal($eve_testing_attr(view, 'aria-disabled'), null);
        },
        'focusable: aria disabled stays in navigation'($) {
            const view = focusable_make($);
            view.disabled(true);
            view.accessible_when_disabled(true);
            $mol_assert_equal(view.nav_allowed(), true);
            $mol_assert_equal(view.tab_index(), 0);
            $mol_assert_equal(view.disabled_native(), false);
            $mol_assert_equal(view.aria_disabled(), true);
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'aria-disabled'), 'true');
            $mol_assert_equal($eve_testing_attr(view, 'disabled'), null);
            $mol_assert_equal($eve_testing_attr(view, 'tabindex'), '0');
        },
        'focusable: focus visible only for keyboard modality'($) {
            const view = focusable_make($);
            view.event_key_down($eve_testing_key_event($mol_keyboard_code.tab));
            view.event_focus($eve_testing_click_event());
            $mol_assert_equal(view.focus_visible(), true);
            $mol_assert_equal(view.data_focus_visible(), false);
            view.focused(true);
            $mol_assert_equal(view.data_focus_visible(), true);
            view.event_pointer_down($eve_testing_click_event());
            $mol_assert_equal(view.focus_visible(), false);
            $mol_assert_equal(view.data_focus_visible(), false);
            view.event_blur($eve_testing_click_event());
            $mol_assert_equal(view.focus_visible(), false);
        },
        'focusable: cycle steps wrap through items'($) {
            $mol_assert_equal($eve_focusable_cycle([], null), null);
            $mol_assert_equal($eve_focusable_cycle(['a', 'b'], null), 'a');
            $mol_assert_equal($eve_focusable_cycle(['a', 'b'], null, true), 'b');
            $mol_assert_equal($eve_focusable_cycle(['a', 'b'], 'a'), 'b');
            $mol_assert_equal($eve_focusable_cycle(['a', 'b'], 'b'), 'a');
            $mol_assert_equal($eve_focusable_cycle(['a', 'b'], 'b', true), 'a');
            $mol_assert_equal($eve_focusable_cycle(['a', 'b'], 'x'), 'a');
        },
        'focusable: trap cycles tab inside the layer'($) {
            const doc = $mol_dom_context.document;
            const view = focusable_make($);
            const node = $eve_testing_dom(view);
            doc.body.appendChild(node);
            const first = doc.createElement('button');
            const second = doc.createElement('button');
            node.appendChild(first);
            node.appendChild(second);
            $mol_assert_equal(view.focus_items().length, 2);
            view.focus_trap(true);
            first.focus();
            const event = $eve_testing_key_event($mol_keyboard_code.tab);
            view.event_key_down(event);
            $mol_assert_equal(doc.activeElement, second);
            $mol_assert_equal(event.defaultPrevented, true);
            view.event_key_down($eve_testing_key_event($mol_keyboard_code.tab));
            $mol_assert_equal(doc.activeElement, first);
            node.remove();
        },
        'focusable: trap passes tab when off'($) {
            const view = focusable_make($);
            const event = $eve_testing_key_event($mol_keyboard_code.tab);
            view.event_key_down(event);
            $mol_assert_equal(event.defaultPrevented, false);
        },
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
        /**
         * Базовый слой фокусируемого элемента (Ariakit Focusable / Reka FocusScope).
         *
         * * `focus_visible?` — фокус «видим» только при клавиатурной навигации:
         *   `:focus-visible` недоступен без реального браузера, поэтому модальность
         *   ведётся явным каналом (последнее взаимодействие — клавиатура/указатель).
         * * disabled в двух формах: нативный `disabled` (пропускается табом/стрелками)
         *   или `aria-disabled` (элемент остаётся в порядке навигации — APG).
         * * `focus_trap?` — ловушка фокуса (Tab зацикливается внутри `focus_items()`),
         *   алгоритм цикла — чистая функция `$eve_focusable_cycle`.
         */
        class $eve_focusable extends $.$eve_focusable {
            /** Последнее взаимодействие — клавиатура (для детекта focus-visible). */
            nav_keys(next) {
                return next ?? false;
            }
            /** Элемент входит в порядок навигации: настоящий disabled — нет, aria-disabled — да. */
            nav_allowed() {
                return !this.disabled() || this.accessible_when_disabled();
            }
            tab_index() {
                return this.nav_allowed() ? 0 : -1;
            }
            aria_disabled() {
                return this.disabled() && this.accessible_when_disabled();
            }
            disabled_native() {
                return this.disabled() && !this.accessible_when_disabled();
            }
            data_focus() {
                return this.focused();
            }
            data_focus_visible() {
                return this.focused() && this.focus_visible();
            }
            /** Фокусируемые потомки в DOM-порядке — элементы для ловушки фокуса. */
            focus_items() {
                const node = this.dom_node();
                return [...node.querySelectorAll('[tabindex], button, input, select, textarea, a[href]')]
                    .filter(item => !item.hasAttribute('disabled') && item.tabIndex !== -1);
            }
            /** Ловушка фокуса: Tab переводит фокус по циклу внутри слоя. */
            trap_next(next) {
                if (!next)
                    return;
                if (!this.focus_trap())
                    return;
                const items = this.focus_items();
                if (items.length === 0)
                    return;
                const current = items.find(item => item === this.$.$mol_dom_context.document.activeElement) ?? null;
                const backward = next.shiftKey === true;
                const moved = $eve_focusable_cycle(items, current, backward);
                if (!moved)
                    return;
                next.preventDefault();
                moved.focus();
            }
            event_focus(next) {
                if (!next)
                    return;
                this.focus_visible(this.nav_keys());
            }
            event_blur(next) {
                if (!next)
                    return;
                this.focus_visible(false);
            }
            event_pointer_down(next) {
                if (!next)
                    return;
                this.nav_keys(false);
                this.focus_visible(false);
            }
            event_key_down(next) {
                if (!next)
                    return;
                this.nav_keys(true);
                if (next.defaultPrevented)
                    return;
                this.trap_next(next);
            }
        }
        __decorate([
            $mol_mem
        ], $eve_focusable.prototype, "nav_keys", null);
        $$.$eve_focusable = $eve_focusable;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        const { px } = $mol_style_unit;
        /**
         * Стилизация ядра — только по разрешённым атрибутам (decisions/ariakit §7):
         * `[aria-disabled]`, `[data-focus-visible]`.
         */
        $mol_style_define($eve_focusable, {
            '[data-focus-visible]': {
                'true': {
                    outline: '2px solid currentcolor',
                    outlineOffset: px(-2),
                },
            },
            '[aria-disabled]': {
                'true': {
                    opacity: 0.5,
                    pointerEvents: 'none',
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_presence) = class $eve_presence extends ($.$eve_focusable) {
		data_open(){
			return false;
		}
		data_enter(){
			return false;
		}
		data_leave(){
			return false;
		}
		showed(next){
			if(next !== undefined) return next;
			return false;
		}
		animated(next){
			if(next !== undefined) return next;
			return true;
		}
		animating(next){
			if(next !== undefined) return next;
			return false;
		}
		presence(){
			return "closed";
		}
		mounted(){
			return false;
		}
		presence_end(){
			return null;
		}
		attr(){
			return {
				...(super.attr()), 
				"data-open": (this.data_open()), 
				"data-enter": (this.data_enter()), 
				"data-leave": (this.data_leave())
			};
		}
	};
	($mol_mem(($.$eve_presence.prototype), "showed"));
	($mol_mem(($.$eve_presence.prototype), "animated"));
	($mol_mem(($.$eve_presence.prototype), "animating"));


;
"use strict";
var $;
(function ($_1) {
    function presence_make($) {
        const view = new $eve_presence();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_presence, {
        samples: {
            'showed': true,
            'animated': false,
        },
    });
    $eve_testing_conformance($eve_presence, {
        attr: {
            'data-open': null,
            'data-enter': null,
            'data-leave': null,
        },
        channels: {
            'showed': true,
            'animated': false,
            'animating': true,
        },
    });
    $mol_test({
        'presence: machine open animating mounted'($) {
            const view = presence_make($);
            $mol_assert_equal(view.showed(), false);
            $mol_assert_equal(view.animating(), false);
            $mol_assert_equal(view.presence(), 'closed');
            $mol_assert_equal(view.mounted(), false);
            view.showed(true);
            $mol_assert_equal(view.animating(), true);
            $mol_assert_equal(view.presence(), 'enter');
            $mol_assert_equal(view.mounted(), true);
            view.presence_end();
            $mol_assert_equal(view.animating(), false);
            $mol_assert_equal(view.presence(), 'open');
            $mol_assert_equal(view.mounted(), true);
        },
        'presence: leave keeps mounted until animation ends'($) {
            const view = presence_make($);
            view.showed(true);
            view.presence_end();
            view.showed(false);
            $mol_assert_equal(view.presence(), 'leave');
            $mol_assert_equal(view.mounted(), true);
            view.presence_end();
            $mol_assert_equal(view.presence(), 'closed');
            $mol_assert_equal(view.mounted(), false);
        },
        'presence: animated false skips transitions'($) {
            const view = presence_make($);
            view.animated(false);
            view.showed(true);
            $mol_assert_equal(view.presence(), 'open');
            view.showed(false);
            $mol_assert_equal(view.presence(), 'closed');
        },
        'presence: same showed value does not restart animation'($) {
            const view = presence_make($);
            view.showed(true);
            view.presence_end();
            view.showed(true);
            $mol_assert_equal(view.presence(), 'open');
        },
        'presence: data attributes mirror phase'($) {
            const view = presence_make($);
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'data-open'), null);
            $mol_assert_equal($eve_testing_attr(view, 'data-enter'), null);
            $mol_assert_equal($eve_testing_attr(view, 'data-leave'), null);
            view.showed(true);
            view.dom_tree();
            $mol_assert_equal($eve_testing_attr(view, 'data-open'), 'true');
            $mol_assert_equal($eve_testing_attr(view, 'data-enter'), 'true');
            $mol_assert_equal($eve_testing_attr(view, 'data-leave'), null);
            view.presence_end();
            view.dom_tree();
            $mol_assert_equal($eve_testing_attr(view, 'data-open'), 'true');
            $mol_assert_equal($eve_testing_attr(view, 'data-enter'), null);
            view.showed(false);
            view.dom_tree();
            $mol_assert_equal($eve_testing_attr(view, 'data-open'), null);
            $mol_assert_equal($eve_testing_attr(view, 'data-leave'), 'true');
        },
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
        /**
         * Присутствие содержимого с учётом анимаций (Ariakit `animating/mounted`, Reka Presence).
         *
         * Машина: `showed(next)` открывает `open → animating → mounted`; уходящее содержимое
         * остаётся смонтированным (`mounted()`) пока анимация не кончится (`presence_end()`).
         * Фаза (`presence()`) выкладывается атрибутами `data-open`/`data-enter`/`data-leave`
         * для css-переходов (raw `*.view.css` — `@keyframes`).
         */
        class $eve_presence extends $.$eve_presence {
            showed(next) {
                if (next !== undefined && next !== super.showed()) {
                    this.animating(this.animated());
                }
                return super.showed(next);
            }
            presence() {
                if (this.showed())
                    return this.animating() ? 'enter' : 'open';
                return this.animating() ? 'leave' : 'closed';
            }
            mounted() {
                return this.showed() || this.animating();
            }
            /** Конец анимации перехода: зовётся по `transitionend`/`animationend`/таймауту. */
            presence_end() {
                this.animating(false);
            }
            data_open() {
                const presence = this.presence();
                return presence === 'enter' || presence === 'open';
            }
            data_enter() {
                return this.presence() === 'enter';
            }
            data_leave() {
                return this.presence() === 'leave';
            }
        }
        __decorate([
            $mol_mem
        ], $eve_presence.prototype, "presence", null);
        $$.$eve_presence = $eve_presence;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_style_define($eve_presence, {
            // Уходящее содержимое не перехватывает указатель, пока анимация не кончилась
            '[data-leave]': {
                'true': {
                    pointerEvents: 'none',
                },
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_openable) = class $eve_openable extends ($.$eve_presence) {
		hide_on_escape(next){
			if(next !== undefined) return next;
			return true;
		}
		hide_on_outside_click(next){
			if(next !== undefined) return next;
			return false;
		}
		hide_request(next){
			if(next !== undefined) return next;
			return null;
		}
		show(next){
			if(next !== undefined) return next;
			return null;
		}
		hide(next){
			if(next !== undefined) return next;
			return null;
		}
		toggle(next){
			if(next !== undefined) return next;
			return null;
		}
		interact_outside(next){
			if(next !== undefined) return next;
			return null;
		}
	};
	($mol_mem(($.$eve_openable.prototype), "hide_on_escape"));
	($mol_mem(($.$eve_openable.prototype), "hide_on_outside_click"));
	($mol_mem(($.$eve_openable.prototype), "hide_request"));
	($mol_mem(($.$eve_openable.prototype), "show"));
	($mol_mem(($.$eve_openable.prototype), "hide"));
	($mol_mem(($.$eve_openable.prototype), "toggle"));
	($mol_mem(($.$eve_openable.prototype), "interact_outside"));


;
"use strict";
var $;
(function ($_1) {
    /** Разбор строки цвета вида oklch(L% C Hdeg / a) */
    function $eve_palette_color_from_css(val) {
        const match = /^oklch\(([\d.-]+)% ([\d.-]+) ([\d.-]+)deg(?: \/ ([\d.-]+))?\)$/.exec(val);
        if (!match)
            return null;
        return {
            l: Number(match[1]) / 100,
            c: Number(match[2]),
            h: Number(match[3]),
            a: match[4] === undefined ? 1 : Number(match[4]),
        };
    }
    /** Имя токена с нарушением AA по своей оси, либо пустая строка */
    function $eve_palette_theme_violation(theme) {
        const vars = $eve_palette_theme_vars(theme);
        const back = $eve_palette_color_from_css(vars['--eve_surface_back']);
        if (!back)
            return '--eve_surface_back не распознан';
        const back_rgb = $eve_palette_oklch_rgb(back);
        for (const color of $eve_palette_colors) {
            for (const variant of $eve_palette_variants) {
                // disabled осознанно приглушён и держится вне AA-гейта
                for (const state of $eve_palette_states) {
                    if (state === 'disabled')
                        continue;
                    const text_name = $eve_palette_token(color, variant, 'text', state);
                    const bg_name = $eve_palette_token(color, variant, 'bg', state);
                    const text = $eve_palette_color_from_css(vars[text_name]);
                    const bg = $eve_palette_color_from_css(vars[bg_name]);
                    if (!text)
                        return text_name;
                    const bg_rgb = !bg || bg.a === 0
                        ? back_rgb
                        : bg.a >= 1
                            ? $eve_palette_oklch_rgb(bg)
                            : $eve_palette_over({ ...$eve_palette_oklch_rgb(bg), a: bg.a }, back_rgb);
                    const ratio = $eve_palette_contrast($eve_palette_oklch_rgb(text), bg_rgb);
                    if (ratio < 4.5)
                        return `${theme.name}:${text_name} = ${$eve_palette_round(ratio, 2)}`;
                }
            }
        }
        return '';
    }
    $mol_test({
        'палитра: обратный переход OKLCH -> sRGB -> OKLCH не теряет цвет'($) {
            for (const col of [
                { l: 1, c: 0, h: 0 },
                { l: 0, c: 0, h: 0 },
                { l: 0.5, c: 0, h: 0 },
                { l: 0.55, c: 0.2, h: 27 },
                { l: 0.7, c: 0.15, h: 152 },
                { l: 0.45, c: 0.12, h: 245 },
            ]) {
                const back = $eve_palette_rgb_oklch($eve_palette_oklch_rgb(col));
                $mol_assert_ok(Math.abs(back.l - col.l) < 0.001);
                $mol_assert_ok(Math.abs(back.c - col.c) < 0.001);
            }
        },
        'палитра: белый и чёрный дают контраст 21, пара чернил читаема'($) {
            const pure = $eve_palette_contrast({ r: 1, g: 1, b: 1, a: 1 }, { r: 0, g: 0, b: 0, a: 1 });
            $mol_assert_ok(Math.abs(pure - 21) < 0.1);
            const pair = $eve_palette_contrast($eve_palette_oklch_rgb($eve_palette_ink_light), $eve_palette_oklch_rgb($eve_palette_ink_dark));
            $mol_assert_ok(pair >= 12);
        },
        'палитра: клиппинг оставляет тон и светлоту и укладывается в охват'($) {
            const col = { l: 0.55, c: 0.5, h: 250 };
            const clipped = $eve_palette_clip(col);
            $mol_assert_ok($eve_palette_in_gamut($eve_palette_oklch_rgb(clipped)));
            $mol_assert_ok(Math.abs(clipped.l - col.l) < 0.001);
            $mol_assert_ok(Math.abs($eve_palette_hue_norm(clipped.h - col.h)) < 0.5);
            $mol_assert_ok(clipped.c < col.c);
        },
        'палитра: растяжка монотонна по светлоте'($) {
            const ramp = $eve_palette_ramp(265, 1);
            let prev = 1;
            for (const key of $eve_palette_step_names) {
                const col = ramp[key];
                $mol_assert_ok(col.l < prev);
                $mol_assert_ok($eve_palette_in_gamut($eve_palette_oklch_rgb(col)));
                prev = col.l;
            }
        },
        'палитра: чернила выбираются по контрасту с заливкой'($) {
            const light_bg = $eve_palette_oklch_rgb({ l: 0.95, c: 0.02, h: 265 });
            const dark_bg = $eve_palette_oklch_rgb({ l: 0.25, c: 0.05, h: 265 });
            $mol_assert_equal($eve_palette_readable_on(light_bg), $eve_palette_ink_dark);
            $mol_assert_equal($eve_palette_readable_on(dark_bg), $eve_palette_ink_light);
        },
        'тема: полный набор токенов цветов'($) {
            const vars = $eve_palette_theme_vars($eve_palette_theme_dark);
            const missing = [];
            for (const color of $eve_palette_colors) {
                for (const variant of $eve_palette_variants) {
                    for (const part of $eve_palette_parts) {
                        for (const state of $eve_palette_states) {
                            const name = $eve_palette_token(color, variant, part, state);
                            if (!vars[name])
                                missing.push(name);
                        }
                    }
                }
            }
            $mol_assert_equal(missing.join(','), '');
        },
        'тема: состояние selected у каждого варианта и каждого цвета'($) {
            const vars = $eve_palette_theme_vars($eve_palette_theme_dark);
            const missing = [];
            for (const color of $eve_palette_colors) {
                for (const variant of $eve_palette_variants) {
                    for (const part of $eve_palette_parts) {
                        const name = $eve_palette_token(color, variant, part, 'selected');
                        if (!vars[name])
                            missing.push(name);
                    }
                }
            }
            $mol_assert_equal(missing.join(','), '');
            for (const color of $eve_palette_colors) {
                // Выбранность держит заливку роли: solid и soft не прозрачны
                $mol_assert_ok(vars[$eve_palette_token(color, 'solid', 'bg', 'selected')] !== 'transparent');
                $mol_assert_ok(vars[$eve_palette_token(color, 'soft', 'bg', 'selected')] !== 'transparent');
                // Ghost и outline получают устойчивую отмывку
                $mol_assert_ok(vars[$eve_palette_token(color, 'ghost', 'bg', 'selected')] !== 'transparent');
                $mol_assert_ok(vars[$eve_palette_token(color, 'outline', 'bg', 'selected')] !== 'transparent');
                // Обводка outline у выбранности усилена плотным тоном роли
                $mol_assert_ok(vars[$eve_palette_token(color, 'outline', 'border', 'selected')] !== 'transparent');
                // Текстовый вариант остаётся без подложки в любом состоянии
                $mol_assert_equal(vars[$eve_palette_token(color, 'text', 'bg', 'selected')], 'transparent');
            }
        },
        'тема: размеры и радиусы присутствуют'($) {
            const vars = $eve_palette_theme_vars($eve_palette_theme_dark);
            for (const size of ['xs', 's', 'm', 'l', 'xl']) {
                $mol_assert_ok(Boolean(vars[$eve_palette_token_size(size, 'height')]));
                $mol_assert_ok(Boolean(vars[$eve_palette_token_size(size, 'padding')]));
                $mol_assert_ok(Boolean(vars[$eve_palette_token_size(size, 'font')]));
                $mol_assert_ok(Boolean(vars[$eve_palette_token_radius(size)]));
            }
            $mol_assert_ok(Boolean(vars['--eve_surface_border_width']));
            $mol_assert_ok(Boolean(vars['--eve_surface_transition_duration']));
        },
        'тема: контраст текста не ниже AA во всех темах'($) {
            for (const theme of $eve_palette_theme_presets) {
                $mol_assert_equal($eve_palette_theme_violation(theme), '');
            }
        },
        'тема: пресеты именованы и переключаются атрибутом'($) {
            const css = $eve_palette_theme_css();
            for (const theme of $eve_palette_theme_presets) {
                $mol_assert_ok(theme.names.length > 0);
                $mol_assert_ok(theme.title.length > 0);
                for (const name of theme.names) {
                    $mol_assert_ok(css.indexOf(`[mol_theme="${name}"]`) >= 0);
                }
            }
        },
        'тема: CSS генерируется и содержит обе темы'($) {
            const css = $eve_palette_theme_css();
            $mol_assert_ok(css.indexOf(':root') >= 0);
            $mol_assert_ok(css.indexOf('$mol_theme_light') >= 0);
            $mol_assert_ok(css.indexOf('--eve_surface_primary_solid_bg_enabled') >= 0);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_surface, {
        samples: {
            'colors': 'danger',
            'variant': 'outline',
            'interactive': true,
            'size': 's',
            'state': 'hovered',
        },
    });
    $eve_testing_conformance($eve_surface, {
        attr: {
            'role': null,
        },
        channels: {
            'colors': 'danger',
            'variant': 'outline',
            'interactive': true,
            'size': 's',
            'state': 'hovered',
        },
    });
    $mol_test({
        'surface: palette channels map into prefixed attributes'($) {
            const view = $eve_testing_make($eve_surface, $);
            $eve_testing_channel(view, 'colors')('success');
            $eve_testing_channel(view, 'variant')('soft');
            $eve_testing_channel(view, 'size')('m');
            $eve_testing_channel(view, 'state')('pressed');
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'eve_surface_color'), 'success');
            $mol_assert_equal($eve_testing_attr(view, 'eve_surface_variant'), 'soft');
            $mol_assert_equal($eve_testing_attr(view, 'eve_surface_size'), 'm');
            $mol_assert_equal($eve_testing_attr(view, 'eve_surface_state'), 'pressed');
        },
        'surface: variant defaults to solid while others stay unspecified'($) {
            const view = $eve_testing_make($eve_surface, $);
            $eve_testing_dom(view);
            $mol_assert_equal(view.variant(), 'solid');
            $mol_assert_equal(view.colors(), undefined);
            $mol_assert_equal(view.interactive(), undefined);
            $mol_assert_equal(view.size(), undefined);
            $mol_assert_equal(view.state(), undefined);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    class $eve_collection_test extends $eve_collection {
        ids = [];
        marks = {};
        option_ids() {
            return this.ids;
        }
        option_key(id) {
            return this.marks[id]?.key ?? id;
        }
        option_typeahead(id) {
            return this.marks[id]?.text ?? this.option_key(id);
        }
        option_row(id) {
            return this.marks[id]?.row ?? '';
        }
        option_disabled(id) {
            return this.marks[id]?.disabled ?? false;
        }
        option_aria_disabled(id) {
            return this.marks[id]?.aria ?? false;
        }
    }
    function collection_make($) {
        const view = new $eve_collection_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_collection, {
        // Ключевые слоты реестра: `option_*( id )` без ключа не читаются
        // ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом.
        handlers: [
            'option_activatable',
            'option_dom_id',
            'option_index',
            'option_navigable',
            'option_row',
            'option_typeahead',
        ],
        samples: {
            'option_activatable': 'probe',
            'option_dom_id': 'probe',
            'option_index': 'probe',
            'option_navigable': 'probe',
            'option_row': 'probe',
            'option_typeahead': 'probe',
        },
    });
    $eve_testing_conformance($eve_collection);
    $mol_test({
        'collection: option ids keep dom order'($) {
            const view = collection_make($);
            view.ids = ['b', 'a', 'c'];
            $mol_assert_equal(view.option_ids().join(), 'b,a,c');
            $mol_assert_equal(view.option_first(), 'b');
            $mol_assert_equal(view.option_last(), 'c');
            $mol_assert_equal(view.option_index('a'), 1);
            $mol_assert_equal(view.option_index('z'), -1);
            $mol_assert_equal(view.option_ids()[2], 'c');
        },
        'collection: key falls back to id'($) {
            const view = collection_make($);
            view.ids = ['a', 'b'];
            view.marks = { b: { key: 'beta' } };
            $mol_assert_equal(view.option_key('a'), 'a');
            $mol_assert_equal(view.option_key('b'), 'beta');
        },
        'collection: disabled is skipped while aria disabled stays'($) {
            const view = collection_make($);
            view.ids = ['a', 'b', 'c'];
            view.marks = {
                a: { disabled: true },
                b: { aria: true },
            };
            $mol_assert_equal(view.option_navigable('a'), false);
            $mol_assert_equal(view.option_activatable('a'), false);
            $mol_assert_equal(view.option_navigable('b'), true);
            $mol_assert_equal(view.option_activatable('b'), false);
            $mol_assert_equal(view.option_navigable('c'), true);
            $mol_assert_equal(view.option_activatable('c'), true);
        },
        'collection: typeahead text falls back to key'($) {
            const view = collection_make($);
            view.ids = ['a', 'b'];
            view.marks = { b: { key: 'beta', text: 'Be' } };
            $mol_assert_equal(view.option_typeahead('a'), 'a');
            $mol_assert_equal(view.option_typeahead('b'), 'Be');
        },
        'collection: option dom id is derived from key space'($) {
            const view = collection_make($);
            view.ids = ['a', 'b'];
            $mol_assert_equal(view.dom_node().id, view.dom_id());
            $mol_assert_equal(view.option_dom_id('a'), `${view.dom_id()}/a`);
            $mol_assert_equal(view.option_dom_id('a') !== view.option_dom_id('b'), true);
        },
        'collection: selection single adopts the registry'($) {
            class Group extends $eve_selection_single {
                options() {
                    return { x: 'X', y: 'Y' };
                }
            }
            const view = new Group();
            view.$ = $;
            $mol_assert_equal(view.option_ids().join(), 'x,y');
            $mol_assert_equal(view.option_index('y'), 1);
            $mol_assert_equal(view.option_first(), 'x');
            $mol_assert_equal(view.option_navigable('x'), true);
            $mol_assert_equal(view.option_activatable('x'), true);
            $mol_assert_equal(view.option_typeahead('y'), 'Y');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    class $eve_composite_test extends $eve_composite {
        ids = [];
        row_of = {};
        marks = {};
        selected = [];
        option_ids() {
            return this.ids;
        }
        option_row(id) {
            return this.row_of[id] ?? '';
        }
        option_disabled(id) {
            return this.marks[id]?.disabled ?? false;
        }
        option_aria_disabled(id) {
            return this.marks[id]?.aria ?? false;
        }
        option_typeahead(id) {
            return this.marks[id]?.text ?? id;
        }
        option_select(id, event) {
            this.selected.push(id);
            return event ?? null;
        }
    }
    function composite_make($) {
        const view = new $eve_composite_test();
        view.$ = $;
        return view;
    }
    function composite_key(code) {
        return $eve_testing_key_event(code);
    }
    $eve_testing_props_suite($eve_composite, {
        // Ключевые слоты реестра (`option_*( id )` — $mol_mem_key требует ключ) и
        // внутренние probe-хелперы: классифицируются как диспетчеры пункта/события,
        // вызываются с probe-значением; «голое» чтение без аргумента падает.
        handlers: [
            'char_of',
            'focus_option',
            'nearest_id',
            'option_activatable',
            'option_active',
            'option_dom_id',
            'option_index',
            'option_navigable',
            'option_row',
            'option_select',
            'option_tab_index',
            'option_typeahead',
            'typeahead_push',
        ],
        samples: {
            'char_of': 'a',
            'focus_option': 'probe',
            'nearest_id': [],
            'option_activatable': 'probe',
            'option_active': 'probe',
            'option_dom_id': 'probe',
            'option_index': 'probe',
            'option_navigable': 'probe',
            'option_row': 'probe',
            'option_select': 'probe',
            'option_tab_index': 'probe',
            'option_typeahead': 'probe',
            'typeahead_push': 'a',
        },
    });
    $eve_testing_conformance($eve_composite, {
        role: 'listbox',
        attr: {
            'role': 'listbox',
            'tabindex': '-1',
            'aria-activedescendant': null,
            'aria-orientation': 'vertical',
        },
        channels: {
            'focus_select': true,
            'virtual_focus': true,
            'cycle': true,
            'orientation': 'horizontal',
            'active_id': 'x',
        },
    });
    $eve_testing_collection({
        make: $ => {
            const view = composite_make($);
            view.ids = ['apple', 'beet', 'cherry'];
            return view;
        },
        ids: view => view.ids,
        disable: (view, id, on) => { view.marks[id] = { ...view.marks[id], disabled: on }; },
        key: (view, event) => { view.event_key(event); },
        active: view => view.active_id(),
        text: (view, id) => view.option_typeahead(id),
    });
    $mol_test({
        'composite: roving tabindex marks the single tab stop'($) {
            const view = composite_make($);
            view.ids = ['a', 'b', 'c'];
            $mol_assert_equal(view.option_tab_index('a'), 0);
            $mol_assert_equal(view.option_tab_index('b'), -1);
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.option_tab_index('a'), -1);
            $mol_assert_equal(view.option_tab_index('b'), 0);
            $mol_assert_equal(view.option_active('b'), true);
            $mol_assert_equal(view.option_active('a'), false);
        },
        'composite: virtual focus keeps tab stop on container'($) {
            const view = composite_make($);
            view.ids = ['a', 'b'];
            view.virtual_focus(true);
            $mol_assert_equal(view.tab_index(), 0);
            $mol_assert_equal(view.option_tab_index('a'), -1);
            $mol_assert_equal(view.activedescendant(), view.option_dom_id('a'));
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.activedescendant(), view.option_dom_id('b'));
        },
        'composite: aria disabled stays in the navigation'($) {
            const view = composite_make($);
            view.ids = ['a', 'b', 'c'];
            view.marks = { b: { aria: true } };
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'b');
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'c');
        },
        'composite: focus select follows focus but skips disabled'($) {
            const view = composite_make($);
            view.ids = ['a', 'b', 'c'];
            view.focus_select(true);
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.selected.join(), 'b');
            view.marks = { c: { aria: true } };
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'c');
            $mol_assert_equal(view.selected.join(), 'b');
            view.active_id('a');
            $mol_assert_equal(view.selected.join(), 'b');
        },
        'composite: page up and down move by page size'($) {
            const view = composite_make($);
            view.ids = ['a', 'b', 'c', 'd', 'e'];
            view.page_size(2);
            view.event_key(composite_key($mol_keyboard_code.pageDown));
            $mol_assert_equal(view.active_id(), 'c');
            view.event_key(composite_key($mol_keyboard_code.pageDown));
            $mol_assert_equal(view.active_id(), 'e');
            view.event_key(composite_key($mol_keyboard_code.pageUp));
            $mol_assert_equal(view.active_id(), 'c');
        },
        'composite: cycle wraps around the list'($) {
            const view = composite_make($);
            view.ids = ['a', 'b'];
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'b');
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'b');
            view.cycle(true);
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'a');
        },
        'composite: typeahead accumulates buffer and cycles same letter'($) {
            const view = composite_make($);
            view.ids = ['bar', 'barb', 'care'];
            view.event_key(composite_key($mol_keyboard_code.B));
            $mol_assert_equal(view.active_id(), 'barb');
            view.event_key(composite_key($mol_keyboard_code.B));
            $mol_assert_equal(view.active_id(), 'bar');
            view.event_key(composite_key($mol_keyboard_code.C));
            $mol_assert_equal(view.active_id(), 'bar');
        },
        'composite: typeahead starts a new query in a fresh window'($) {
            const view = composite_make($);
            view.ids = ['bar', 'barb', 'care'];
            view.event_key(composite_key($mol_keyboard_code.C));
            $mol_assert_equal(view.active_id(), 'care');
        },
        'composite: typeahead prefix narrows the match'($) {
            const view = composite_make($);
            view.ids = ['alpha', 'beta', 'beet'];
            view.event_key(composite_key($mol_keyboard_code.B));
            $mol_assert_equal(view.active_id(), 'beta');
            view.event_key(composite_key($mol_keyboard_code.E));
            $mol_assert_equal(view.active_id(), 'beet');
        },
        'composite: orientation maps the arrow keys'($) {
            const view = composite_make($);
            view.ids = ['a', 'b'];
            view.event_key(composite_key($mol_keyboard_code.right));
            $mol_assert_equal(view.active_id(), 'a');
            view.orientation('horizontal');
            view.event_key(composite_key($mol_keyboard_code.right));
            $mol_assert_equal(view.active_id(), 'b');
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'b');
            $mol_assert_equal(view.aria_orientation(), 'horizontal');
        },
        'composite: row id drives 2d navigation'($) {
            const view = composite_make($);
            view.ids = ['a1', 'a2', 'b1', 'b2'];
            view.row_of = { a1: 'a', a2: 'a', b1: 'b', b2: 'b' };
            view.orientation('both');
            $mol_assert_equal(view.aria_orientation(), null);
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'b1');
            view.event_key(composite_key($mol_keyboard_code.right));
            $mol_assert_equal(view.active_id(), 'b2');
            view.event_key(composite_key($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'b2');
            view.event_key(composite_key($mol_keyboard_code.up));
            $mol_assert_equal(view.active_id(), 'a2');
        },
        'composite: handled keys prevent default'($) {
            const view = composite_make($);
            view.ids = ['a', 'b'];
            const event = composite_key($mol_keyboard_code.down);
            view.event_key(event);
            $mol_assert_equal(event.defaultPrevented, true);
            const other = composite_key($mol_keyboard_code.enter);
            view.event_key(other);
            $mol_assert_equal(other.defaultPrevented, false);
        },
        'composite: keys are ignored when event already handled'($) {
            const view = composite_make($);
            view.ids = ['a', 'b'];
            const event = composite_key($mol_keyboard_code.down);
            event.preventDefault();
            view.event_key(event);
            $mol_assert_equal(view.active_id(), 'a');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    // Ключевые слоты реестра `option_*( id )` без ключа не читаются
    // ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом,
    // как в collection.test.ts; семантика ниже — с настоящими ключами и событиями.
    // Наследие `$eve_composite` (roving/typeahead) — probe-хелперы по образцу
    // composite.test.ts.
    $eve_testing_props_suite($eve_selection_single, {
        handlers: [
            'char_of',
            'focus_option',
            'nearest_id',
            'option_activatable',
            'option_active',
            'option_aria_disabled',
            'option_click',
            'option_disabled',
            'option_dom_id',
            'option_index',
            'option_key',
            'option_navigable',
            'option_row',
            'option_select',
            'option_selected',
            'option_tab_index',
            'option_typeahead',
            'option_value',
            'typeahead_push',
        ],
        samples: {
            'char_of': 'a',
            'focus_option': 'probe',
            'nearest_id': [],
            'option_activatable': 'probe',
            'option_active': 'probe',
            'option_aria_disabled': 'probe',
            'option_click': 'probe',
            'option_disabled': 'probe',
            'option_dom_id': 'probe',
            'option_index': 'probe',
            'option_key': 'probe',
            'option_navigable': 'probe',
            'option_row': 'probe',
            'option_select': 'probe',
            'option_selected': 'probe',
            'option_tab_index': 'probe',
            'option_typeahead': 'probe',
            'option_value': 'probe',
            'typeahead_push': 'a',
            'value': 'home',
            'options': { home: 'Home', profile: 'Profile' },
        },
    });
    $mol_test({
        'selection_single: click selects exactly one option'($) {
            const view = $eve_testing_make($eve_selection_single, $, {
                options: () => ({ home: 'Home', profile: 'Profile' }),
            });
            view.option_click('home', $eve_testing_click_event());
            view.option_click('profile', $eve_testing_click_event());
            $mol_assert_equal(view.value(), 'profile');
            $mol_assert_equal(view.option_selected('home'), false);
            $mol_assert_equal(view.option_selected('profile'), true);
        },
        'selection_single: click without event is ignored'($) {
            const view = $eve_testing_make($eve_selection_single, $, {
                options: () => ({ home: 'Home', profile: 'Profile' }),
            });
            view.option_click('home');
            $mol_assert_equal(view.value(), '');
        },
        'selection_single: arrows walk the roving tab stop'($) {
            const view = $eve_testing_make($eve_selection_single, $, {
                options: () => ({ home: 'Home', profile: 'Profile', settings: 'Settings' }),
            });
            $mol_assert_equal(view.active_id(), 'home');
            $mol_assert_equal(view.option_tab_index('home'), 0);
            $mol_assert_equal(view.option_tab_index('profile'), -1);
            view.event_key($eve_testing_key_event($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'profile');
            $mol_assert_equal(view.option_tab_index('profile'), 0);
            $mol_assert_equal(view.option_tab_index('home'), -1);
            // Без focus_select фокус двигается, значение не меняется
            $mol_assert_equal(view.value(), '');
            view.event_key($eve_testing_key_event($mol_keyboard_code.end));
            $mol_assert_equal(view.active_id(), 'settings');
            view.event_key($eve_testing_key_event($mol_keyboard_code.home));
            $mol_assert_equal(view.active_id(), 'home');
        },
        'selection_single: focus_select makes the choice follow the focus'($) {
            const view = $eve_testing_make($eve_selection_single, $, {
                options: () => ({ home: 'Home', profile: 'Profile' }),
                focus_select: () => true,
            });
            view.event_key($eve_testing_key_event($mol_keyboard_code.down));
            $mol_assert_equal(view.active_id(), 'profile');
            $mol_assert_equal(view.value(), 'profile');
        },
        'selection_single: typeahead finds the next matching option'($) {
            const view = $eve_testing_make($eve_selection_single, $, {
                options: () => ({ home: 'Home', profile: 'Profile', settings: 'Settings' }),
            });
            view.event_key($eve_testing_key_event($mol_keyboard_code.S));
            $mol_assert_equal(view.active_id(), 'settings');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function openable_make($) {
        // Класс-тест создаётся при прогоне: impl-класс переписывает
        // `$.$eve_openable` после eval-модуля тестов в бандле.
        class $eve_openable_test extends $eve_openable {
            veto = false;
            log = [];
            hide_request(next) {
                if (next)
                    this.log.push(next);
                super.hide_request(next);
                if (this.veto && next)
                    next.preventDefault();
            }
        }
        const view = new $eve_openable_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_openable, {
        samples: {
            'showed': true,
        },
    });
    $eve_testing_conformance($eve_openable, {
        channels: {
            'showed': true,
            'animated': false,
            'hide_on_escape': false,
            'hide_on_outside_click': true,
        },
    });
    $eve_testing_overlay({
        make: openable_make,
        showed: view => view.showed(),
        show: view => { view.show(); },
        hide: (view, event) => { view.hide(event); },
        key_down: (view, event) => { view.event_key_down(event); },
        outside: (view, event) => { view.interact_outside(event); },
        veto: (view, on) => { view.veto = on; },
        outside_option: (view, on) => { view.hide_on_outside_click(on); },
        presence: view => view.presence(),
        presence_end: view => { view.presence_end(); },
        skip: [
            // Стек уровней и возврат фокуса живут в $eve_dismissable
            'overlay: escape closes only top level',
            'overlay: focus returns to trigger',
        ],
    });
    $mol_test({
        'openable: defaults follow ariakit'($) {
            const view = openable_make($);
            $mol_assert_equal(view.hide_on_escape(), true);
            $mol_assert_equal(view.hide_on_outside_click(), false);
            $mol_assert_equal(view.showed(), false);
        },
        'openable: toggle flips showed'($) {
            const view = openable_make($);
            view.toggle();
            $mol_assert_equal(view.showed(), true);
            view.toggle();
            $mol_assert_equal(view.showed(), false);
        },
        'openable: hide request is explicit cancelable event'($) {
            const view = openable_make($);
            view.show();
            view.hide();
            $mol_assert_equal(view.log.length, 1);
            $mol_assert_equal(view.log[0].cancelable, true);
            $mol_assert_equal(view.log[0].type, 'hide_request');
        },
        'openable: source event serves as hide request'($) {
            const view = openable_make($);
            view.show();
            const event = $eve_testing_key_event($mol_keyboard_code.escape);
            view.hide(event);
            $mol_assert_equal(view.log[0], event);
            $mol_assert_equal(view.showed(), false);
        },
        'openable: already prevented event is ignored'($) {
            const view = openable_make($);
            view.show();
            const event = $eve_testing_click_event();
            event.preventDefault();
            view.hide(event);
            $mol_assert_equal(view.showed(), true);
            $mol_assert_equal(view.log.length, 0);
        },
        'openable: escape ignored when option off'($) {
            const view = openable_make($);
            view.hide_on_escape(false);
            view.show();
            view.event_key_down($eve_testing_key_event($mol_keyboard_code.escape));
            $mol_assert_equal(view.showed(), true);
        },
        'openable: other keys do not hide'($) {
            const view = openable_make($);
            view.show();
            view.event_key_down($eve_testing_key_event($mol_keyboard_code.enter));
            view.event_key_down($eve_testing_key_event($mol_keyboard_code.left));
            $mol_assert_equal(view.showed(), true);
        },
        'openable: outside click with option hides'($) {
            const view = openable_make($);
            view.hide_on_outside_click(true);
            view.show();
            const event = $eve_testing_click_event();
            view.interact_outside(event);
            $mol_assert_equal(view.showed(), false);
        },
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
        /**
         * Жизненный цикл открытости (Ariakit Disclosure поверх Presence).
         *
         * Показ/скрытие идут через отменяемый запрос закрытия `hide_request?event`:
         * обработчик может вызвать `event.preventDefault()` («вы уверены, что хотите
         * закрыть?») — тогда слой остаётся открытым. Правило checkbox-каналов:
         * уже пойманное (`defaultPrevented`) событие не обрабатывается повторно.
         */
        class $eve_openable extends $.$eve_openable {
            show(next) {
                this.showed(true);
            }
            /** Закрытие по запросу: `hide_request?event` ветируется через `preventDefault`. */
            hide(next) {
                const event = next ?? new this.$.$mol_dom_context.Event('hide_request', { cancelable: true });
                // Как в checkbox: событие уже обработано — ничего не делаем
                if (event.defaultPrevented)
                    return;
                this.hide_request(event);
                if (event.defaultPrevented)
                    return;
                this.showed(false);
            }
            toggle(next) {
                if (this.showed())
                    this.hide(next);
                else
                    this.show(next);
            }
            /** Взаимодействие вне слоя (клик/фокус): закрытие по опции `hide_on_outside_click`. */
            interact_outside(next) {
                if (!next)
                    return;
                if (next.defaultPrevented)
                    return;
                if (!this.hide_on_outside_click())
                    return;
                this.hide(next);
            }
            escape_key(next) {
                return next.keyCode === $mol_keyboard_code.escape;
            }
            event_key_down(next) {
                super.event_key_down(next);
                if (!next)
                    return;
                if (next.defaultPrevented)
                    return;
                if (!this.escape_key(next))
                    return;
                if (!this.hide_on_escape())
                    return;
                this.hide(next);
            }
        }
        $$.$eve_openable = $eve_openable;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    /**
     * Стек уровней оверлеев: глобальное поведение — синглтон-реестр (PLAN §2.5).
     *
     * * Escape действует только на верхний уровень (`topmost`).
     * * Клик мимо раздаётся уровням сверху вниз; первый закрывшийся поглощает событие.
     * * Уровни выше данного остаются активными при `inert` снаружи модалки.
     */
    class $eve_dismissable_stack {
        static stack = [];
        /** Открытые уровни снизу вверх. */
        static levels() {
            return this.stack;
        }
        /** Верхний (последний открытый) уровень. */
        static top() {
            return this.stack[this.stack.length - 1] ?? null;
        }
        static push(level) {
            this.pull(level);
            this.stack.push(level);
            this.hook(true);
        }
        static pull(level) {
            const index = this.stack.indexOf(level);
            if (index >= 0)
                this.stack.splice(index, 1);
            if (this.stack.length === 0)
                this.hook(false);
        }
        /** Один глобальный слушатель кликов на все уровни (план §2.5: глобальное — плагины). */
        static outside_bind = (event) => {
            this.outside(event);
        };
        static hooked = false;
        static hook(on) {
            const doc = $mol_dom_context.document;
            if (!doc)
                return;
            if (on === this.hooked)
                return;
            this.hooked = on;
            if (on)
                doc.addEventListener('pointerdown', this.outside_bind);
            else
                doc.removeEventListener('pointerdown', this.outside_bind);
        }
        /** Верхний ли уровень: только он закрывается по Escape. */
        static topmost(level) {
            return this.top() === level;
        }
        /** Уровни выше данного: остаются интерактивными при inert-ности модалки. */
        static above(level) {
            const index = this.stack.indexOf(level);
            return index < 0 ? [] : this.stack.slice(index + 1);
        }
        /** Клик мимо: сверху вниз, закрывшийся уровень поглощает событие. */
        static outside(event) {
            for (const level of [...this.stack].reverse()) {
                if (event.defaultPrevented)
                    return;
                level.interact_outside(event);
            }
        }
    }
    $.$eve_dismissable_stack = $eve_dismissable_stack;
})($ || ($ = {}));

;
	($.$eve_dismissable) = class $eve_dismissable extends ($.$eve_openable) {
		modal(next){
			if(next !== undefined) return next;
			return false;
		}
		focus_return(next){
			if(next !== undefined) return next;
			return true;
		}
		trigger(next){
			if(next !== undefined) return next;
			return null;
		}
		level_top(){
			return true;
		}
	};
	($mol_mem(($.$eve_dismissable.prototype), "modal"));
	($mol_mem(($.$eve_dismissable.prototype), "focus_return"));
	($mol_mem(($.$eve_dismissable.prototype), "trigger"));


;
"use strict";
var $;
(function ($_1) {
    function dismissable_make($) {
        // Класс-тест создаётся при прогоне: impl-класс переписывает
        // `$.$eve_dismissable` после eval-модуля тестов в бандле.
        class $eve_dismissable_test extends $eve_dismissable {
            veto = false;
            log = [];
            hide_request(next) {
                if (next)
                    this.log.push(next);
                super.hide_request(next);
                if (this.veto && next)
                    next.preventDefault();
            }
        }
        const view = new $eve_dismissable_test();
        view.$ = $;
        return view;
    }
    $eve_testing_conformance($eve_dismissable, {
        channels: {
            // `showed` не в round-trip: запись открывает уровень в синглтон-стеке,
            // conformance не закрывает его. Показ/скрытие покрыт $eve_testing_overlay.
            'modal': true,
            'focus_return': false,
        },
    });
    $eve_testing_overlay({
        make: dismissable_make,
        showed: view => view.showed(),
        show: view => { view.show(); },
        hide: (view, event) => { view.hide(event); },
        key_down: (view, event) => { view.event_key_down(event); },
        outside: (view, event) => { view.interact_outside(event); },
        veto: (view, on) => { view.veto = on; },
        outside_option: (view, on) => { view.hide_on_outside_click(on); },
        presence: view => view.presence(),
        presence_end: view => { view.presence_end(); },
        focus_return: (view, trigger) => { view.trigger(trigger); },
    });
    $mol_test({
        'dismissable: stack keeps open order'($) {
            const bottom = dismissable_make($);
            const top = dismissable_make($);
            bottom.show();
            $mol_assert_equal($eve_dismissable_stack.top(), bottom);
            $mol_assert_equal(bottom.level_top(), true);
            top.show();
            $mol_assert_equal($eve_dismissable_stack.top(), top);
            $mol_assert_equal(top.level_top(), true);
            $mol_assert_equal(bottom.level_top(), false);
            $mol_assert_equal($eve_dismissable_stack.above(bottom).length, 1);
            top.hide();
            $mol_assert_equal($eve_dismissable_stack.top(), bottom);
            bottom.hide();
            $mol_assert_equal($eve_dismissable_stack.top(), null);
        },
        'dismissable: outside clicks close only top level'($) {
            const doc = $mol_dom_context.document;
            const bottom = dismissable_make($);
            const top = dismissable_make($);
            doc.body.appendChild(bottom.dom_tree());
            doc.body.appendChild(top.dom_tree());
            bottom.hide_on_outside_click(true);
            top.hide_on_outside_click(true);
            bottom.show();
            top.show();
            $eve_dismissable_stack.outside($eve_testing_click_event());
            $mol_assert_equal(top.showed(), false);
            $mol_assert_equal(bottom.showed(), true);
            $eve_dismissable_stack.outside($eve_testing_click_event());
            $mol_assert_equal(bottom.showed(), false);
            bottom.dom_node().remove();
            top.dom_node().remove();
        },
        'dismissable: click inside own node is not outside'($) {
            const doc = $mol_dom_context.document;
            const view = dismissable_make($);
            const node = view.dom_tree();
            doc.body.appendChild(node);
            view.hide_on_outside_click(true);
            view.show();
            const inside = $eve_testing_click_event();
            node.dispatchEvent(inside);
            view.interact_outside(inside);
            $mol_assert_equal(view.showed(), true);
            view.hide();
            node.remove();
        },
        'dismissable: modal marks outside inert'($) {
            const doc = $mol_dom_context.document;
            const view = dismissable_make($);
            const node = view.dom_tree();
            const sibling = doc.createElement('div');
            doc.body.appendChild(node);
            doc.body.appendChild(sibling);
            view.modal(true);
            view.show();
            $mol_assert_equal(sibling.hasAttribute('inert'), true);
            $mol_assert_equal(node.hasAttribute('inert'), false);
            view.hide();
            $mol_assert_equal(sibling.hasAttribute('inert'), false);
            node.remove();
            sibling.remove();
        },
        'dismissable: focus return is switchable'($) {
            const doc = $mol_dom_context.document;
            const view = dismissable_make($);
            const node = view.dom_tree();
            doc.body.appendChild(node);
            const trigger = doc.createElement('button');
            doc.body.appendChild(trigger);
            trigger.focus();
            view.focus_return(false);
            view.trigger(trigger);
            view.show();
            const other = doc.createElement('button');
            doc.body.appendChild(other);
            other.focus();
            view.hide();
            $mol_assert_equal(doc.activeElement, other);
            trigger.remove();
            other.remove();
            node.remove();
        },
    });
    // После сценариев: `show`/`toggle`-диспетчеры suite открывают уровень в
    // глобальном `$eve_dismissable_stack` — сценарии выше проверяют стек на
    // пустоте и должны идти до этой помехи (порядок регистрации = порядок прогона).
    $eve_testing_props_suite($eve_dismissable, {
        samples: {
            // Теневые значения: голый вызов диспетчеров `show`/`hide`/`toggle`
            // двигает глобальный стек уровней — поведение покрыто сценариями выше.
            'modal': true,
            'focus_return': true,
        },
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
        /**
         * Слой, который «мимо не закрывают» (Ariakit Dialog modal / Reka DismissableLayer):
         *
         * * стек уровней `$eve_dismissable_stack` — Escape и клик мимо действуют по одному слою;
         * * `modal?` — снаружи ставится `inert`, уровни выше остаются интерактивными;
         * * `hide_request?event` (у `$eve_openable`) — отменяемое закрытие;
         * * `focus_return?` — фокус возвращается триггеру, с которого слой открыли.
         */
        class $eve_dismissable extends $.$eve_dismissable {
            trigger(next) {
                return super.trigger(next) ?? null;
            }
            /** Верхний ли слой в стеке: только верхний реагирует на Escape. */
            level_top() {
                return $eve_dismissable_stack.topmost(this);
            }
            showed(next) {
                const prev = super.showed();
                if (next !== undefined && next !== prev) {
                    if (next)
                        this.level_open();
                    else
                        this.level_close();
                }
                return super.showed(next);
            }
            level_open() {
                $eve_dismissable_stack.push(this);
                this.focus_keep();
                this.inert_apply(true);
            }
            level_close() {
                $eve_dismissable_stack.pull(this);
                this.inert_apply(false);
                this.focus_back();
            }
            /** Запоминаем фокус перед открытием — он же триггер возврата. */
            focus_keep() {
                if (!this.focus_return())
                    return;
                if (this.trigger())
                    return;
                const active = this.$.$mol_dom_context.document.activeElement;
                if (active instanceof this.$.$mol_dom_context.HTMLElement)
                    this.trigger(active);
            }
            /** Возврат фокуса триггеру после закрытия (Ariakit: фокус — к disclosure). */
            focus_back() {
                if (!this.focus_return())
                    return;
                const trigger = this.trigger();
                this.trigger(null);
                if (trigger)
                    trigger.focus();
            }
            /** `inert` для всего снаружи слоя (кроме уровней выше по стеку). */
            inert_apply(next) {
                if (!this.modal())
                    return;
                const node = this.dom_node();
                const parent = node.parentNode;
                if (!parent)
                    return;
                const levels = $eve_dismissable_stack.above(this);
                for (const item of Array.from(parent.children)) {
                    if (item === node)
                        continue;
                    if (levels.some(level => level.dom_node().contains(item)))
                        continue;
                    if (next)
                        item.setAttribute('inert', '');
                    else
                        item.removeAttribute('inert');
                }
            }
            /** Клик мимо: только вне слоя, и закрытый уровень поглощает событие. */
            interact_outside(next) {
                if (!next)
                    return;
                if (next.defaultPrevented)
                    return;
                if (!this.outside(next.target))
                    return;
                super.interact_outside(next);
                if (!this.showed())
                    next.preventDefault();
            }
            /** Живёт ли цель события вне слоя. */
            outside(target) {
                if (!target)
                    return true;
                if (!(target instanceof this.$.$mol_dom_context.Node))
                    return true;
                return !this.dom_node().contains(target);
            }
            event_key_down(next) {
                // Escape закрывает только верхний уровень стека
                if (next && !next.defaultPrevented && this.escape_key(next) && !this.level_top())
                    return;
                super.event_key_down(next);
            }
            escape_key(next) {
                return next.keyCode === $mol_keyboard_code.escape;
            }
            destructor() {
                $eve_dismissable_stack.pull(this);
                super.destructor();
            }
        }
        __decorate([
            $mol_mem
        ], $eve_dismissable.prototype, "trigger", null);
        $$.$eve_dismissable = $eve_dismissable;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
	($.$eve_popper) = class $eve_popper extends ($.$eve_dismissable) {
		placement(next){
			if(next !== undefined) return next;
			return "bottom";
		}
		gutter(next){
			if(next !== undefined) return next;
			return 8;
		}
		shift(next){
			if(next !== undefined) return next;
			return 0;
		}
		flip(next){
			if(next !== undefined) return next;
			return true;
		}
		same_width(next){
			if(next !== undefined) return next;
			return false;
		}
		anchor_rect(){
			return null;
		}
		content_rect(){
			return null;
		}
		viewport_rect(){
			return null;
		}
		position(){
			return null;
		}
	};
	($mol_mem(($.$eve_popper.prototype), "placement"));
	($mol_mem(($.$eve_popper.prototype), "gutter"));
	($mol_mem(($.$eve_popper.prototype), "shift"));
	($mol_mem(($.$eve_popper.prototype), "flip"));
	($mol_mem(($.$eve_popper.prototype), "same_width"));


;
"use strict";
var $;
(function ($) {
    /**
     * Чистая геометрия позиционирования оверлеев (Ariakit Popover / Reka Popper).
     *
     * На вход — синтетические прямоугольники якоря/контента/вьюпорта и настройки,
     * на выход — фактический placement и смещения. Никакого DOM: функции проверяются
     * в node на синтетических прямоугольниках, тонкий DOM-слой только меряет
     * `getBoundingClientRect()` в браузере.
     */
    function $eve_popper_side_opposite(side) {
        if (side === 'top')
            return 'bottom';
        if (side === 'bottom')
            return 'top';
        if (side === 'left')
            return 'right';
        return 'left';
    }
    $.$eve_popper_side_opposite = $eve_popper_side_opposite;
    /** Разбор placement на сторону и выравнивание (без суффикса — центр). */
    function $eve_popper_parse(placement) {
        const [side, align = 'center'] = placement.split('-');
        return { side, align };
    }
    $.$eve_popper_parse = $eve_popper_parse;
    function $eve_popper_format(side, align) {
        if (side === 'top')
            return align === 'start' ? 'top-start' : align === 'end' ? 'top-end' : 'top';
        if (side === 'bottom')
            return align === 'start' ? 'bottom-start' : align === 'end' ? 'bottom-end' : 'bottom';
        if (side === 'left')
            return align === 'start' ? 'left-start' : align === 'end' ? 'left-end' : 'left';
        return align === 'start' ? 'right-start' : align === 'end' ? 'right-end' : 'right';
    }
    $.$eve_popper_format = $eve_popper_format;
    /** Свободное место от якоря до края вьюпорта на стороне (с учётом gutter). */
    function $eve_popper_free(side, anchor, viewport, gutter) {
        if (side === 'bottom')
            return viewport.top + viewport.height - (anchor.top + anchor.height) - gutter;
        if (side === 'top')
            return anchor.top - viewport.top - gutter;
        if (side === 'right')
            return viewport.left + viewport.width - (anchor.left + anchor.width) - gutter;
        return anchor.left - viewport.left - gutter;
    }
    $.$eve_popper_free = $eve_popper_free;
    /** Выравнивание контента `view` вдоль якоря `size` (start / center / end). */
    function $eve_popper_align_at(start, size, view, align) {
        if (align === 'start')
            return start;
        if (align === 'end')
            return start + size - view;
        return start + (size - view) / 2;
    }
    $.$eve_popper_align_at = $eve_popper_align_at;
    /** Итоговое положение контента относительно якоря: с flip, gutter, shift, same_width. */
    function $eve_popper_place(anchor, content, viewport, options = {}) {
        const gutter = options.gutter ?? 0;
        const shift = options.shift ?? 0;
        const flip = options.flip ?? true;
        const wanted = $eve_popper_parse(options.placement ?? 'bottom');
        const width = options.same_width ? anchor.width : content.width;
        const height = content.height;
        let side = wanted.side;
        if (flip) {
            const need = (side === 'top' || side === 'bottom') ? height : width;
            const here = $eve_popper_free(side, anchor, viewport, gutter);
            const there = $eve_popper_free($eve_popper_side_opposite(side), anchor, viewport, gutter);
            if (here < need && there > here)
                side = $eve_popper_side_opposite(side);
        }
        let x = 0;
        let y = 0;
        if (side === 'bottom')
            y = anchor.top + anchor.height + gutter;
        if (side === 'top')
            y = anchor.top - height - gutter;
        if (side === 'right')
            x = anchor.left + anchor.width + gutter;
        if (side === 'left')
            x = anchor.left - width - gutter;
        if (side === 'top' || side === 'bottom') {
            x = $eve_popper_align_at(anchor.left, anchor.width, width, wanted.align) + shift;
        }
        else {
            y = $eve_popper_align_at(anchor.top, anchor.height, height, wanted.align) + shift;
        }
        const available_width = (side === 'left' || side === 'right')
            ? $eve_popper_free(side, anchor, viewport, gutter)
            : viewport.width;
        const available_height = (side === 'top' || side === 'bottom')
            ? $eve_popper_free(side, anchor, viewport, gutter)
            : viewport.height;
        return {
            placement: $eve_popper_format(side, wanted.align),
            x,
            y,
            width,
            height,
            anchor_width: anchor.width,
            available_width,
            available_height,
        };
    }
    $.$eve_popper_place = $eve_popper_place;
    /** Прямоугольник из чего угодно с метриками (DOMRect, view_rect). */
    function $eve_popper_rect_of(rect) {
        return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
    }
    $.$eve_popper_rect_of = $eve_popper_rect_of;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function popper_make($) {
        // Класс-тест создаётся при прогоне: impl-класс переписывает
        // `$.$eve_popper` после eval-модуля тестов в бандле.
        class $eve_popper_test extends $eve_popper {
            veto = false;
            hide_request(next) {
                super.hide_request(next);
                if (this.veto && next)
                    next.preventDefault();
            }
        }
        const view = new $eve_popper_test();
        view.$ = $;
        return view;
    }
    const anchor = { left: 100, top: 100, width: 50, height: 20 };
    const content = { left: 0, top: 0, width: 80, height: 40 };
    const viewport = { left: 0, top: 0, width: 800, height: 600 };
    $eve_testing_conformance($eve_popper, {
        channels: {
            'gutter': 4,
            'shift': 2,
            'flip': false,
            'same_width': true,
        },
    });
    $eve_testing_overlay({
        make: popper_make,
        showed: view => view.showed(),
        show: view => { view.show(); },
        hide: (view, event) => { view.hide(event); },
        key_down: (view, event) => { view.event_key_down(event); },
        outside: (view, event) => { view.interact_outside(event); },
        veto: (view, on) => { view.veto = on; },
        outside_option: (view, on) => { view.hide_on_outside_click(on); },
        presence: view => view.presence(),
        presence_end: view => { view.presence_end(); },
        focus_return: (view, trigger) => { view.trigger(trigger); },
    });
    $mol_test({
        'popper: places below with gutter and centered align'($) {
            const pos = $eve_popper_place(anchor, content, viewport, { gutter: 8, placement: 'bottom' });
            $mol_assert_equal(pos.placement, 'bottom');
            $mol_assert_equal(pos.y, 128);
            $mol_assert_equal(pos.x, 85);
        },
        'popper: align start and end hug the anchor'($) {
            const start = $eve_popper_place(anchor, content, viewport, { gutter: 8, placement: 'bottom-start' });
            const end = $eve_popper_place(anchor, content, viewport, { gutter: 8, placement: 'bottom-end' });
            $mol_assert_equal(start.x, 100);
            $mol_assert_equal(end.x, 70);
            $mol_assert_equal(start.placement, 'bottom-start');
        },
        'popper: side placements measure along the other axis'($) {
            const right = $eve_popper_place(anchor, content, viewport, { gutter: 8, placement: 'right' });
            $mol_assert_equal(right.x, 158);
            $mol_assert_equal(right.y, 90);
            const left = $eve_popper_place(anchor, content, viewport, { gutter: 8, placement: 'left-start' });
            $mol_assert_equal(left.x, 12);
            $mol_assert_equal(left.y, 100);
        },
        'popper: shift moves along the anchor'($) {
            const pos = $eve_popper_place(anchor, content, viewport, { gutter: 8, shift: 10, placement: 'bottom-start' });
            $mol_assert_equal(pos.x, 110);
            $mol_assert_equal(pos.y, 128);
        },
        'popper: flips when the side is too tight'($) {
            const near_bottom = { left: 100, top: 250, width: 50, height: 20 };
            const tall = { left: 0, top: 0, width: 80, height: 100 };
            const small = { left: 0, top: 0, width: 800, height: 300 };
            const pos = $eve_popper_place(near_bottom, tall, small, { gutter: 8, placement: 'bottom' });
            $mol_assert_equal(pos.placement, 'top');
            $mol_assert_equal(pos.y, 142);
            const held = $eve_popper_place(near_bottom, tall, small, { gutter: 8, placement: 'bottom', flip: false });
            $mol_assert_equal(held.placement, 'bottom');
        },
        'popper: same width takes the anchor width'($) {
            const pos = $eve_popper_place(anchor, content, viewport, {
                gutter: 8,
                placement: 'bottom-end',
                same_width: true,
            });
            $mol_assert_equal(pos.width, 50);
            $mol_assert_equal(pos.x, 100);
            $mol_assert_equal(pos.anchor_width, 50);
        },
        'popper: metrics expose available space per side'($) {
            const below = $eve_popper_place(anchor, content, viewport, { gutter: 8, placement: 'bottom' });
            $mol_assert_equal(below.available_height, 472);
            $mol_assert_equal(below.available_width, 800);
            const above = $eve_popper_place(anchor, content, viewport, { gutter: 8, placement: 'top' });
            $mol_assert_equal(above.available_height, 92);
            const right = $eve_popper_place(anchor, content, viewport, { gutter: 8, placement: 'right' });
            $mol_assert_equal(right.available_width, 642);
            $mol_assert_equal(right.available_height, 600);
        },
        'popper: wild rects do not throw'($) {
            const zero = $eve_popper_place({ left: 0, top: 0, width: 0, height: 0 }, { left: 0, top: 0, width: 0, height: 0 }, { left: 0, top: 0, width: 0, height: 0 });
            $mol_assert_equal(zero.placement, 'bottom');
            $mol_assert_equal(Number.isFinite(zero.x + zero.y), true);
        },
        'popper: css metrics are published as variables'($) {
            const view = popper_make($);
            const style = view.style();
            $mol_assert_equal(style['--eve_popper_anchor_width'].endsWith('px'), true);
            $mol_assert_equal(style['--eve_popper_available_width'].endsWith('px'), true);
            $mol_assert_equal(style['--eve_popper_available_height'].endsWith('px'), true);
        },
    });
    // После сценариев: `show`/`toggle`-диспетчеры suite открывают уровень в
    // глобальном `$eve_dismissable_stack` — сценарии overlay-сьюты должны идти
    // до этой помехи (порядок регистрации = порядок прогона).
    $eve_testing_props_suite($eve_popper, {
        samples: {
            'placement': 'top',
            'gutter': 4,
            'shift': 2,
            'flip': false,
            'same_width': true,
            // Теневые значения: голый вызов двигает глобальный стек уровней.
            'level_open': true,
            'level_close': true,
        },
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
        /**
         * Позиционирование оверлея к якорю (Ariakit Popover поверх Dismissable).
         *
         * Расчёт — чистые функции `$eve_popper_place` и др. (popper.ts): в node тестируются
         * flip/shift/gutter/same_width на синтетических прямоугольниках. Этот слой только
         * меряет прямоугольники (`getBoundingClientRect` — браузер) и выкладывает метрики
         * css-переменными `--eve_popper_*`.
         */
        class $eve_popper extends $.$eve_popper {
            placement(next) {
                return next ?? 'bottom';
            }
            /** Прямоугольник якоря: точка расширения (контекстное меню — rect клика). */
            anchor_rect() {
                return { left: 0, top: 0, width: 0, height: 0 };
            }
            content_rect() {
                return $eve_popper_rect_of(this.dom_node().getBoundingClientRect());
            }
            viewport_rect() {
                const size = this.$.$mol_window.size();
                return { left: 0, top: 0, width: size.width, height: size.height };
            }
            /** Фактическое положение контента (placement + смещения + метрики). */
            position() {
                return $eve_popper_place(this.anchor_rect(), this.content_rect(), this.viewport_rect(), {
                    placement: this.placement(),
                    gutter: this.gutter(),
                    shift: this.shift(),
                    flip: this.flip(),
                    same_width: this.same_width(),
                });
            }
            /** Метрики наружу — css-переменными, динамика не инлайнится в api. */
            style() {
                const position = this.position();
                return {
                    ...super.style(),
                    '--eve_popper_anchor_width': `${position.anchor_width}px`,
                    '--eve_popper_available_width': `${position.available_width}px`,
                    '--eve_popper_available_height': `${position.available_height}px`,
                    ...this.same_width() ? { width: 'var(--eve_popper_anchor_width)' } : {},
                };
            }
        }
        __decorate([
            $mol_mem
        ], $eve_popper.prototype, "placement", null);
        __decorate([
            $mol_mem
        ], $eve_popper.prototype, "position", null);
        $$.$eve_popper = $eve_popper;
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        /** Значение css-переменной для типизированных полей стилей. */
        const var_metric = (name) => `var(${name})`;
        $mol_style_define($eve_popper, {
            // Контент не выходит за свободное место на своей стороне (fitViewport)
            maxWidth: var_metric('--eve_popper_available_width'),
            maxHeight: var_metric('--eve_popper_available_height'),
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_page);
    $eve_testing_conformance($eve_page, {
        attr: {
            'tabindex': '-1',
        },
    });
    $mol_test({
        'page: title renders into heading'($) {
            const view = $eve_testing_make($eve_page, $, { title: () => 'Demo' });
            const node = $eve_testing_dom(view);
            $mol_assert_equal(node.querySelector('h1')?.textContent, 'Demo');
        },
        'page: body content renders below head'($) {
            const view = $eve_testing_make($eve_page, $, {
                title: () => 'Demo',
                body: () => ['Body text'],
            });
            const node = $eve_testing_dom(view);
            $mol_assert_equal(node.querySelector('h1')?.textContent, 'Demo');
            $mol_assert_equal(node.textContent?.includes('Body text'), true);
            $mol_assert_equal(node.querySelector('[mol_view_error]'), null);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    // Контракт идентики: строгость (fail-fast, без молчаливых фолбэков),
    // many-to-one маппинг ролей, изоляция сессии и компонентные биндинги.
    function with_identity(pack, body) {
        $eve_identity_reset();
        try {
            $eve_identity_ensure(pack);
            body();
        }
        finally {
            $eve_identity_reset();
        }
    }
    /** Ловец fail-fast падений идентики: строго класс $eve_identity_failure. */
    function identity_fail(handler) {
        try {
            handler();
        }
        catch (error) {
            $mol_assert_ok(error instanceof $eve_identity_failure);
            return;
        }
        $mol_fail(new Error('Expected $eve_identity_failure'));
    }
    $mol_test({
        'identity: role resolves to brand text style'($) {
            with_identity($eve_identity_mol, () => {
                const { name, style } = $eve_identity_text_style('heading');
                $mol_assert_equal(name, 'headingXl');
                $mol_assert_equal(style.size, 1.25);
            });
        },
        'identity: many-to-one mapping flattens brand hierarchy'($) {
            with_identity($eve_identity_wildberries, () => {
                // Несколько ролей — один стиль бренда: это законный режим.
                $mol_assert_equal($eve_identity_text_style('heading').name, 'wb_title');
                $mol_assert_equal($eve_identity_text_style('subheading').name, 'wb_title');
                $mol_assert_equal($eve_identity_text_style('caption').name, 'wb_caption');
                $mol_assert_equal($eve_identity_text_style('field_hint').name, 'wb_caption');
                $mol_assert_equal($eve_identity_text_style('field_error').name, 'wb_caption');
            });
        },
        'identity: uncovered role fails fast instead of fallback'($) {
            const sparse = $eve_identity_define({
                name: 'sparse',
                title: 'Sparse brand',
                themes: [],
                theme_default: '',
                text_styles: {
                    only: { size: 1, line: 1.5, weight: 400 },
                },
                text_roles: {
                    heading: 'only',
                    subheading: 'only',
                    body: 'only',
                    caption: 'only',
                    button_label: 'only',
                    link_text: 'only',
                    field_label: 'only',
                    field_hint: 'only',
                    field_error: 'only',
                    input_text: 'only',
                    chip_label: 'only',
                    badge_text: null,
                    tab_label: 'only',
                    menu_item: 'only',
                    option_text: 'only',
                },
                surfaces: {},
            });
            with_identity(sparse, () => {
                $mol_assert_equal($eve_identity_text_style('body').name, 'only');
                identity_fail(() => $eve_identity_text_style('badge_text'));
            });
        },
        'identity: foreign or unknown style name fails fast'($) {
            with_identity($eve_identity_wildberries, () => {
                $mol_assert_equal($eve_identity_text_style_by_name('wb_title').size, 1.25);
                // Стиль другой идентики (headingXl — $mol) и несуществующий — падение.
                identity_fail(() => $eve_identity_text_style_by_name('headingXl'));
                identity_fail(() => $eve_identity_text_style_by_name('ge_body2'));
            });
        },
        'identity: theme assert admits only own themes'($) {
            with_identity($eve_identity_geist, () => {
                $mol_assert_equal([...$eve_identity_theme_names()].join(), 'geist_dark,geist_light');
                $eve_identity_theme_assert('geist_dark');
                identity_fail(() => $eve_identity_theme_assert('mol_light'));
                identity_fail(() => $eve_identity_theme_assert('wb_dark'));
            });
        },
        'identity: surface registry resolves keys and inline recipes'($) {
            with_identity($eve_identity_wildberries, () => {
                const surface = $eve_identity_surface_of('wb_plate');
                $mol_assert_equal(surface.color, 'primary');
                $mol_assert_equal(surface.variant, 'soft');
                // Инлайн-рецептура проходит как есть, чужой ключ реестра — падение.
                const inline = { color: 'danger', variant: 'outline' };
                $mol_assert_equal($eve_identity_surface_of(inline), inline);
                identity_fail(() => $eve_identity_surface_of('card2'));
            });
        },
        'identity: component bindings default in core, override per brand'($) {
            // Мол без агрегатов — действует мнение unstyled-ядра.
            with_identity($eve_identity_mol, () => {
                const plate = $eve_identity_part('segmented', 'plate');
                $mol_assert_equal(plate.surface.color, 'primary');
                $mol_assert_equal(plate.surface.variant, 'solid');
            });
            // WB перекрывает компонент целиком: своя подложка и своя плашка.
            with_identity($eve_identity_wildberries, () => {
                const substrate = $eve_identity_part('segmented', 'substrate');
                $mol_assert_equal(substrate.text, null);
                const plate = $eve_identity_part('segmented', 'plate');
                $mol_assert_equal(plate.surface.variant, 'soft');
                const option = $eve_identity_part('segmented', 'option');
                $mol_assert_equal(option.text, 'option_text');
            });
        },
        'identity: session locks on first resolve, switch is a new session'($) {
            $eve_identity_reset();
            try {
                // До закрепления переключение селектором допустимо.
                $eve_identity_ensure($eve_identity_geist);
                $mol_assert_equal($eve_identity_session_name(), 'geist');
                $eve_identity_ensure($eve_identity_mol);
                $mol_assert_equal($eve_identity_session_name(), 'mol');
                // Первый резолв закрепляет сессию.
                $eve_identity_active();
                identity_fail(() => $eve_identity_ensure($eve_identity_wildberries));
                $mol_assert_equal($eve_identity_session_name(), 'mol');
                // Новая сессия — новый старт.
                $eve_identity_reset();
                $eve_identity_ensure($eve_identity_wildberries);
                $mol_assert_equal($eve_identity_session_name(), 'wildberries');
            }
            finally {
                $eve_identity_reset();
            }
        },
        'identity: every brand pack covers the used role profile'($) {
            for (const pack of [$eve_identity_mol, $eve_identity_geist, $eve_identity_wildberries]) {
                $eve_identity_check_roles(pack, $eve_identity_book_roles);
            }
        },
        'identity: text styles css emits brand style rules'($) {
            const css = $eve_identity_text_styles_css({
                only: { size: 1, line: 1.5, weight: 400 },
                fancy: { size: 0.875, line: 1.3, weight: 500, font: 'Fancy, sans-serif' },
            });
            $mol_assert_ok(css.includes('[eve_text_variant="only"]'));
            $mol_assert_ok(css.includes('--eve_text_size: 1rem'));
            $mol_assert_ok(css.includes('[eve_text_variant="fancy"]'));
            $mol_assert_ok(css.includes('--eve_text_font: Fancy, sans-serif'));
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        async 'storage level'() {
            // prevent async in tests
            await $mol_wire_async($mol_storage).level();
        }
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'local get set delete'() {
            var key = '$mol_state_local_test:' + Math.random();
            $mol_assert_equal($mol_state_local.value(key), null);
            $mol_state_local.value(key, 123);
            $mol_assert_equal($mol_state_local.value(key), 123);
            $mol_state_local.value(key, null);
            $mol_assert_equal($mol_state_local.value(key), null);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test_mocks.push(context => {
        class $mol_state_local_mock extends $mol_state_local {
            static state = {};
            static value(key, next = this.state[key]) {
                return this.state[key] = (next || null);
            }
        }
        __decorate([
            $mol_mem_key
        ], $mol_state_local_mock, "value", null);
        context.$mol_state_local = $mol_state_local_mock;
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    // `$eve_theme_auto` — `$mol_plugin` без собственного DOM: узел берётся у
    // владельца, а в голом node владельца нет. Суит рендерит, поэтому в тестовой
    // обёртке плагин получает собственный элемент; сам виджет не меняется.
    const klass = class extends $eve_theme_auto {
        dom_node_external(next) {
            return next ?? this.$.$mol_dom_context.document.createElement(this.dom_name());
        }
    };
    Object.defineProperty(klass, 'name', { value: '$eve_theme_auto' });
    $eve_testing_props_suite(klass);
    $mol_test({
        'theme_auto: preset resolves to its theme name'($) {
            const preset = $eve_palette_theme_presets.find(theme => $eve_identity_theme_names().includes(theme.name));
            const view = $eve_testing_make($eve_theme_auto, $, { preset: () => preset.name });
            $mol_assert_equal(view.preset(), preset.name);
            $mol_assert_equal(view.theme(), preset.names[0]);
        },
        'theme_auto: without preset theme follows screen lights within identity'($) {
            const allowed = $eve_palette_theme_presets.filter(theme => $eve_identity_theme_names().includes(theme.name));
            const light_theme = allowed.find(theme => theme.mode === 'light');
            const dark_theme = allowed.find(theme => theme.mode === 'dark');
            const light_ctx = Object.create($);
            light_ctx.$mol_lights = () => true;
            const light = $eve_testing_make($eve_theme_auto, light_ctx, { preset: () => '' });
            $mol_assert_equal(light.theme(), light_theme.names[0]);
            const dark_ctx = Object.create($);
            dark_ctx.$mol_lights = () => false;
            const dark = $eve_testing_make($eve_theme_auto, dark_ctx, { preset: () => '' });
            $mol_assert_equal(dark.theme(), dark_theme.names[0]);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    class TestClass extends Uint8Array {
    }
    $mol_test({
        'Uint8Array vs itself'() {
            $mol_assert_ok($mol_compare_array(new Uint8Array, new Uint8Array));
            $mol_assert_ok($mol_compare_array(new Uint8Array([0]), new Uint8Array([0])));
            $mol_assert_not($mol_compare_array(new Uint8Array([0]), new Uint8Array([1])));
        },
        'Uint8Array vs subclassed array'() {
            $mol_assert_not($mol_compare_array(new Uint8Array, new TestClass));
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'decode utf8 string'() {
            const str = 'Hello, ΧΨΩЫ';
            const encoded = new Uint8Array([72, 101, 108, 108, 111, 44, 32, 206, 167, 206, 168, 206, 169, 208, 171]);
            $mol_assert_equal($mol_charset_decode(encoded), str);
            $mol_assert_equal($mol_charset_decode(encoded, 'utf8'), str);
        },
        'decode empty string'() {
            const encoded = new Uint8Array([]);
            $mol_assert_equal($mol_charset_decode(encoded), '');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'encode empty'() {
            $mol_assert_equal($mol_charset_encode(''), new Uint8Array([]));
        },
        'encode 1 octet'() {
            $mol_assert_equal($mol_charset_encode('F'), new Uint8Array([0x46]));
        },
        'encode 2 octet'() {
            $mol_assert_equal($mol_charset_encode('Б'), new Uint8Array([0xd0, 0x91]));
        },
        'encode 3 octet'() {
            $mol_assert_equal($mol_charset_encode('ह'), new Uint8Array([0xe0, 0xa4, 0xb9]));
        },
        'encode 4 octet'() {
            $mol_assert_equal($mol_charset_encode('𐍈'), new Uint8Array([0xf0, 0x90, 0x8d, 0x88]));
        },
        'encode surrogate pair'() {
            $mol_assert_equal($mol_charset_encode('😀'), new Uint8Array([0xf0, 0x9f, 0x98, 0x80]));
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'auto name'() {
            class Invalid extends $mol_error_mix {
            }
            const mix = new Invalid('foo');
            $mol_assert_equal(mix.name, 'Invalid_Error');
        },
        'simpe mix'() {
            const mix = new $mol_error_mix('foo', {}, new Error('bar'), new Error('lol'));
            $mol_assert_equal(mix.message, 'foo');
            $mol_assert_equal(mix.errors.map(e => e.message), ['bar', 'lol']);
        },
        'provide additional info'() {
            class Invalid extends $mol_error_mix {
            }
            const mix = new $mol_error_mix('Wrong password', {}, new Invalid('Too short', { value: 'p@ssw0rd', hint: '> 8 letters' }), new Invalid('Too simple', { value: 'p@ssw0rd', hint: 'need capital letter' }));
            const hints = [];
            if (mix instanceof $mol_error_mix) {
                for (const er of mix.errors) {
                    if (er instanceof Invalid) {
                        hints.push(er.cause?.hint ?? '');
                    }
                }
            }
            $mol_assert_equal(hints, ['> 8 letters', 'need capital letter']);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    var $$;
    (function ($$) {
        $mol_test({
            async "Get and parse"($) {
                $mol_assert_equal(await $mol_wire_async($mol_fetch).text('data:text/plain,foo'), 'foo');
            },
        });
    })($$ = $_1.$$ || ($_1.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test_mocks.push($ => {
        class $mol_locale_mock extends $mol_locale {
            lang(next = 'en') { return next; }
            static source(lang) {
                return {};
            }
        }
        __decorate([
            $mol_mem
        ], $mol_locale_mock.prototype, "lang", null);
        __decorate([
            $mol_mem_key
        ], $mol_locale_mock, "source", null);
        $.$mol_locale = $mol_locale_mock;
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    var $$;
    (function ($$) {
        $mol_test({
            'handle clicks by default'($) {
                let clicked = false;
                const clicker = $mol_button.make({
                    $,
                    click: (event) => { clicked = true; },
                });
                const element = clicker.dom_tree();
                const event = $mol_dom_context.document.createEvent('mouseevent');
                event.initEvent('click', true, true);
                element.dispatchEvent(event);
                $mol_assert_ok(clicked);
            },
            'no handle clicks if disabled'($) {
                let clicked = false;
                const clicker = $mol_button.make({
                    $,
                    click: (event) => { clicked = true; },
                    enabled: () => false,
                });
                const element = clicker.dom_tree();
                const event = $mol_dom_context.document.createEvent('mouseevent');
                event.initEvent('click', true, true);
                element.dispatchEvent(event);
                $mol_assert_not(clicked);
            },
            async 'Store error'($) {
                const clicker = $mol_button.make({
                    $,
                    click: (event) => $.$mol_fail(new Error('Test error')),
                });
                const event = $mol_dom_context.document.createEvent('mouseevent');
                $mol_assert_fail(() => clicker.event_activate(event), 'Test error');
                await Promise.resolve();
                $mol_assert_equal(clicker.status()[0].message, 'Test error');
            },
        });
    })($$ = $_1.$$ || ($_1.$$ = {}));
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'escape'() {
            const specials = $mol_regexp.from('.*+?^${}()|[]\\');
            $mol_assert_equal(specials.source, '\\.\\*\\+\\?\\^\\$\\{\\}\\(\\)\\|\\[\\]\\\\');
        },
        'char code'() {
            const space = $mol_regexp.from(32);
            $mol_assert_like(' '.match(space), [' ']);
        },
        'repeat fixed'() {
            const { repeat, decimal_only: digit } = $mol_regexp;
            const year = repeat(digit, 4, 4);
            $mol_assert_like('#2020#'.match(year), ['2020']);
        },
        'greedy repeat'() {
            const { repeat, repeat_greedy, latin_only: letter } = $mol_regexp;
            $mol_assert_like('abc'.match(repeat(letter, 1, 2)), ['a', 'b', 'c']);
            $mol_assert_like('abc'.match(repeat_greedy(letter, 1, 2)), ['ab', 'c']);
        },
        'repeat range'() {
            const { repeat_greedy, decimal_only: digit } = $mol_regexp;
            const year = repeat_greedy(digit, 2, 4);
            $mol_assert_like('#2#'.match(year), null);
            $mol_assert_like('#20#'.match(year), ['20']);
            $mol_assert_like('#2020#'.match(year), ['2020']);
            $mol_assert_like('#20201#'.match(year), ['2020']);
        },
        'repeat from'() {
            const { repeat_greedy, latin_only: letter } = $mol_regexp;
            const name = repeat_greedy(letter, 2);
            $mol_assert_like('##'.match(name), null);
            $mol_assert_like('#a#'.match(name), null);
            $mol_assert_like('#ab#'.match(name), ['ab']);
            $mol_assert_like('#abc#'.match(name), ['abc']);
        },
        'from string'() {
            const regexp = $mol_regexp.from('[\\d]');
            $mol_assert_equal(regexp.source, '\\[\\\\d\\]');
            $mol_assert_equal(regexp.flags, 'gsu');
        },
        'from regexp'() {
            const regexp = $mol_regexp.from(/[\d]/i);
            $mol_assert_equal(regexp.source, '[\\d]');
            $mol_assert_equal(regexp.flags, 'i');
        },
        'split'() {
            const regexp = $mol_regexp.from(';');
            $mol_assert_like('aaa;bbb;ccc'.split(regexp), ['aaa', ';', 'bbb', ';', 'ccc']);
            $mol_assert_like('aaa;;ccc'.split(regexp), ['aaa', ';', '', ';', 'ccc']);
            $mol_assert_like('aaa'.split(regexp), ['aaa']);
            $mol_assert_like(''.split(regexp), ['']);
        },
        'test for matching'() {
            const regexp = $mol_regexp.from('foo');
            $mol_assert_like(regexp.test(''), false);
            $mol_assert_like(regexp.test('fo'), false);
            $mol_assert_like(regexp.test('foo'), true);
            $mol_assert_like(regexp.test('foobar'), true);
            $mol_assert_like(regexp.test('barfoo'), true);
        },
        'case ignoring'() {
            const xxx = $mol_regexp.from('x', { ignoreCase: true });
            $mol_assert_like(xxx.flags, 'gisu');
            $mol_assert_like(xxx.exec('xx')[0], 'x');
            $mol_assert_like(xxx.exec('XX')[0], 'X');
        },
        'multiline mode'() {
            const { end, from } = $mol_regexp;
            const xxx = from(['x', end], { multiline: true });
            $mol_assert_like(xxx.exec('x\ny')[0], 'x');
            $mol_assert_like(xxx.flags, 'gmsu');
        },
        'flags override'() {
            const triplet = $mol_regexp.from($mol_regexp.from(/.../, { ignoreCase: true }), { multiline: true });
            $mol_assert_like(triplet.toString(), '/.../gmsu');
        },
        'sequence'() {
            const { begin, end, decimal_only: digit, repeat, from } = $mol_regexp;
            const year = repeat(digit, 4, 4);
            const dash = '-';
            const month = repeat(digit, 2, 2);
            const day = repeat(digit, 2, 2);
            const date = from([begin, year, dash, month, dash, day, end]);
            $mol_assert_like(date.exec('2020-01-02')[0], '2020-01-02');
        },
        'optional'() {
            const name = $mol_regexp.from(['A', ['4']]);
            $mol_assert_equal('AB'.match(name)[0], 'A');
            $mol_assert_equal('A4'.match(name)[0], 'A4');
        },
        'anon variants'() {
            const name = $mol_regexp.from(['A', $mol_regexp.vary(['4', '5'])]);
            $mol_assert_equal('AB'.match(name), null);
            $mol_assert_equal('A4'.match(name)[0], 'A4');
            $mol_assert_equal('A5'.match(name)[0], 'A5');
        },
        'only groups'() {
            const regexp = $mol_regexp.from({ dog: '@' });
            $mol_assert_like([...'#'.matchAll(regexp)][0].groups, undefined);
            $mol_assert_like([...'@'.matchAll(regexp)][0].groups, { dog: '@' });
        },
        'catch skipped'() {
            const regexp = $mol_regexp.from(/(@)(\d?)/g);
            $mol_assert_like([...'[[@]]'.matchAll(regexp)].map(f => [...f]), [
                ['[['],
                ['@', '@', ''],
                [']]'],
            ]);
        },
        'enum variants'() {
            let Sex;
            (function (Sex) {
                Sex["male"] = "male";
                Sex["female"] = "female";
            })(Sex || (Sex = {}));
            const sexism = $mol_regexp.from(Sex);
            $mol_assert_like([...''.matchAll(sexism)].length, 0);
            $mol_assert_like([...'trans'.matchAll(sexism)][0].groups, undefined);
            $mol_assert_like([...'male'.matchAll(sexism)][0].groups, { male: 'male', female: '' });
            $mol_assert_like([...'female'.matchAll(sexism)][0].groups, { male: '', female: 'female' });
        },
        'recursive only groups'() {
            let Sex;
            (function (Sex) {
                Sex["male"] = "male";
                Sex["female"] = "female";
            })(Sex || (Sex = {}));
            const sexism = $mol_regexp.from({ Sex });
            $mol_assert_like([...''.matchAll(sexism)].length, 0);
            $mol_assert_like([...'male'.matchAll(sexism)][0].groups, { Sex: 'male', male: 'male', female: '' });
            $mol_assert_like([...'female'.matchAll(sexism)][0].groups, { Sex: 'female', male: '', female: 'female' });
        },
        'sequence with groups'() {
            const { begin, end, decimal_only: digit, repeat, from } = $mol_regexp;
            const year = repeat(digit, 4, 4);
            const dash = '-';
            const month = repeat(digit, 2, 2);
            const day = repeat(digit, 2, 2);
            const regexp = from([begin, { year }, dash, { month }, dash, { day }, end]);
            const found = [...'2020-01-02'.matchAll(regexp)];
            $mol_assert_like(found[0].groups, {
                year: '2020',
                month: '01',
                day: '02',
            });
        },
        'sequence with groups of mixed type'() {
            const prefix = '/';
            const postfix = '/';
            const regexp = $mol_regexp.from([{ prefix }, /(\w+)/, { postfix }, /([gumi]*)/]);
            $mol_assert_like([...'/foo/mi'.matchAll(regexp)], [
                Object.assign(["/foo/mi", "/", "foo", "/", "mi"], {
                    groups: {
                        prefix: '/',
                        postfix: '/',
                    },
                    index: 0,
                    input: "/",
                }),
            ]);
        },
        'recursive sequence with groups'() {
            const { begin, end, decimal_only: digit, repeat, from } = $mol_regexp;
            const year = repeat(digit, 4, 4);
            const dash = '-';
            const month = repeat(digit, 2, 2);
            const day = repeat(digit, 2, 2);
            const regexp = from([
                begin, { date: [{ year }, dash, { month }] }, dash, { day }, end
            ]);
            const found = [...'2020-01-02'.matchAll(regexp)];
            $mol_assert_like(found[0].groups, {
                date: '2020-01',
                year: '2020',
                month: '01',
                day: '02',
            });
        },
        'parse multiple'() {
            const { decimal_only: digit, from } = $mol_regexp;
            const regexp = from({ digit });
            $mol_assert_like([...'123'.matchAll(regexp)].map(f => f.groups), [
                { digit: '1' },
                { digit: '2' },
                { digit: '3' },
            ]);
        },
        'named variants'() {
            const { begin, or, end, from } = $mol_regexp;
            const sexism = from([
                begin, 'sex = ', { sex: ['male', or, 'female'] }, end
            ]);
            $mol_assert_like([...'sex = male'.matchAll(sexism)][0].groups, { sex: 'male' });
            $mol_assert_like([...'sex = female'.matchAll(sexism)][0].groups, { sex: 'female' });
            $mol_assert_like([...'sex = malefemale'.matchAll(sexism)][0].groups, undefined);
        },
        'force after'() {
            const { latin_only: letter, force_after, from } = $mol_regexp;
            const regexp = from([letter, force_after('.')]);
            $mol_assert_like('x.'.match(regexp), ['x']);
            $mol_assert_like('x,'.match(regexp), null);
        },
        'forbid after'() {
            const { latin_only: letter, forbid_after, from } = $mol_regexp;
            const regexp = from([letter, forbid_after('.')]);
            $mol_assert_like('x.'.match(regexp), null);
            $mol_assert_like('x,'.match(regexp), ['x']);
        },
        'char except'() {
            const { char_except, latin_only, tab } = $mol_regexp;
            const name = char_except(latin_only, tab);
            $mol_assert_like('a'.match(name), null);
            $mol_assert_like('\t'.match(name), null);
            $mol_assert_like('('.match(name), ['(']);
        },
        'unicode only'() {
            const { unicode_only, from } = $mol_regexp;
            const name = from([
                unicode_only('Script', 'Cyrillic'),
                unicode_only('Hex_Digit'),
            ]);
            $mol_assert_like('FF'.match(name), null);
            $mol_assert_like('ФG'.match(name), null);
            $mol_assert_like('ФF'.match(name), ['ФF']);
        },
        'generate by optional with inner group'() {
            const { begin, end, from } = $mol_regexp;
            const animals = from([begin, '#', ['^', { dog: '@' }], end]);
            $mol_assert_equal(animals.generate({}), '#');
            $mol_assert_equal(animals.generate({ dog: false }), '#');
            $mol_assert_equal(animals.generate({ dog: true }), '#^@');
            $mol_assert_fail(() => animals.generate({ dog: '$' }), 'Wrong param: dog=$');
        },
        'generate by optional with inner group with variants'() {
            const { begin, end, from } = $mol_regexp;
            const animals = from([begin, '#', ['^', { animal: { dog: '@', fox: '&' } }], end]);
            $mol_assert_equal(animals.generate({}), '#');
            $mol_assert_equal(animals.generate({ dog: true }), '#^@');
            $mol_assert_equal(animals.generate({ fox: true }), '#^&');
            $mol_assert_fail(() => animals.generate({ dog: '$' }), 'Wrong param: dog=$');
        },
        'complex example'() {
            const { begin, end, char_only, char_range, latin_only, slash_back, repeat_greedy, from, } = $mol_regexp;
            const atom_char = char_only(latin_only, "!#$%&'*+/=?^`{|}~-");
            const atom = repeat_greedy(atom_char, 1);
            const dot_atom = from([atom, repeat_greedy(['.', atom])]);
            const name_letter = char_only(char_range(0x01, 0x08), 0x0b, 0x0c, char_range(0x0e, 0x1f), 0x21, char_range(0x23, 0x5b), char_range(0x5d, 0x7f));
            const quoted_pair = from([
                slash_back,
                char_only(char_range(0x01, 0x09), 0x0b, 0x0c, char_range(0x0e, 0x7f))
            ]);
            const name = repeat_greedy({ name_letter, quoted_pair });
            const quoted_name = from(['"', { name }, '"']);
            const local_part = from({ dot_atom, quoted_name });
            const domain = dot_atom;
            const mail = from([begin, local_part, '@', { domain }, end]);
            $mol_assert_equal('foo..bar@example.org'.match(mail), null);
            $mol_assert_equal('foo..bar"@example.org'.match(mail), null);
            $mol_assert_like([...'foo.bar@example.org'.matchAll(mail)][0].groups, {
                dot_atom: "foo.bar",
                quoted_name: "",
                name: "",
                name_letter: "",
                quoted_pair: "",
                domain: "example.org",
            });
            $mol_assert_like([...'"foo..bar"@example.org'.matchAll(mail)][0].groups, {
                dot_atom: "",
                quoted_name: '"foo..bar"',
                name: "foo..bar",
                name_letter: "r",
                quoted_pair: "",
                domain: "example.org",
            });
            $mol_assert_equal(mail.generate({ dot_atom: 'foo.bar', domain: 'example.org' }), 'foo.bar@example.org');
            $mol_assert_equal(mail.generate({ name: 'foo..bar', domain: 'example.org' }), '"foo..bar"@example.org');
            $mol_assert_fail(() => mail.generate({ dot_atom: 'foo..bar', domain: 'example.org' }), 'Wrong param: dot_atom=foo..bar');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    var $$;
    (function ($$) {
        $mol_test({
            'Empty needle'() {
                const app = new $mol_dimmer;
                app.needle = () => '  ';
                app.haystack = () => 'foo  bar';
                $mol_assert_like(app.strings(), ['foo  bar']);
            },
            'Empty haystack'() {
                const app = new $mol_dimmer;
                app.needle = () => 'foo  bar';
                app.haystack = () => '';
                $mol_assert_like(app.strings(), ['']);
            },
            'Not found'() {
                const app = new $mol_dimmer;
                app.needle = () => 'foo';
                app.haystack = () => ' bar ';
                $mol_assert_like(app.strings(), [' bar ']);
            },
            'One found'() {
                const app = new $mol_dimmer;
                app.needle = () => 'foo';
                app.haystack = () => ' barfoo ';
                $mol_assert_like(app.strings(), [' bar', 'foo', ' ']);
            },
            'Multiple found'() {
                const app = new $mol_dimmer;
                app.needle = () => 'foo';
                app.haystack = () => ' foobarfoo foo';
                $mol_assert_like(app.strings(), [' ', 'foo', 'bar', 'foo', ' ', 'foo']);
            },
            'Fuzzy search'() {
                const app = new $mol_dimmer;
                app.needle = () => 'foo bar';
                app.haystack = () => ' barfoo ';
                $mol_assert_like(app.strings(), [' ', 'bar', '', 'foo', ' ']);
            },
        });
    })($$ = $.$$ || ($.$$ = {}));
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_flex, {
        samples: {
            'colors': 'low',
            'variant': 'ghost',
            'direction': 'column',
            'justify_content': 'center',
            'align_items': 'center',
            'wrap': 'wrap',
            'gap': '0.5rem',
        },
    });
    $eve_testing_conformance($eve_flex, {
        attr: {
            'role': null,
        },
    });
    $mol_test({
        'flex: layout channels map into prefixed attributes'($) {
            const view = $eve_testing_make($eve_flex, $);
            $eve_testing_channel(view, 'direction')('row-reverse');
            $eve_testing_channel(view, 'justify_content')('space-between');
            $eve_testing_channel(view, 'align_items')('flex-end');
            $eve_testing_channel(view, 'wrap')('wrap-reverse');
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'eve_flex_direction'), 'row-reverse');
            $mol_assert_equal($eve_testing_attr(view, 'eve_flex_justify_content'), 'space-between');
            $mol_assert_equal($eve_testing_attr(view, 'eve_flex_align_items'), 'flex-end');
            $mol_assert_equal($eve_testing_attr(view, 'eve_flex_wrap'), 'wrap-reverse');
        },
        'flex: gap flows into style channel'($) {
            const view = $eve_testing_make($eve_flex, $);
            $eve_testing_channel(view, 'gap')('2px');
            $eve_testing_dom(view);
            $mol_assert_equal(view.style()['gap'], '2px');
        },
        'flex: layout defaults'($) {
            const view = $eve_testing_make($eve_flex, $);
            $eve_testing_dom(view);
            $mol_assert_equal(view.direction(), 'row');
            $mol_assert_equal(view.justify_content(), 'flex-start');
            $mol_assert_equal(view.align_items(), 'stretch');
            $mol_assert_equal(view.wrap(), 'nowrap');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        '$mol_syntax2_md_flow'() {
            const check = (input, right) => {
                const tokens = [];
                $mol_syntax2_md_flow.tokenize(input, (...token) => tokens.push(token));
                $mol_assert_equal(tokens, right);
            };
            check('Hello,\nWorld..\r\n\r\n\nof Love!', [
                ['block', 'Hello,\n', ['Hello,', '\n'], 0],
                ['block', 'World..\r\n\r\n\n', ['World..', '\r\n\r\n\n'], 7],
                ['block', 'of Love!', ['of Love!', ''], 19],
            ]);
            check('# Header1\n\nHello!\n\n## Header2', [
                ['header', '# Header1\n\n', ['#', ' ', 'Header1', '\n\n'], 0],
                ['block', 'Hello!\n\n', ['Hello!', '\n\n'], 11],
                ['header', '## Header2', ['##', ' ', 'Header2', ''], 19],
            ]);
            check('```\nstart()\n```\n\n```jam.js\nrestart()\n```\n\nHello!\n\n```\nstop()\n```', [
                ['code', '```\nstart()\n```\n\n', ['```', '', 'start()\n', '```', '\n\n'], 0],
                ['code', '```jam.js\nrestart()\n```\n\n', ['```', 'jam.js', 'restart()\n', '```', '\n\n'], 17],
                ['block', 'Hello!\n\n', ['Hello!', '\n\n'], 42],
                ['code', '```\nstop()\n```', ['```', '', 'stop()\n', '```', ''], 50],
            ]);
            check('| header1 | header2\n|----|----\n| Cell11 | Cell12\n| Cell21 | Cell22\n\n| Cell11 | Cell12\n| Cell21 | Cell22\n', [
                ['table', '| header1 | header2\n|----|----\n| Cell11 | Cell12\n| Cell21 | Cell22\n\n', ['| header1 | header2\n|----|----\n| Cell11 | Cell12\n| Cell21 | Cell22\n', '\n'], 0],
                ['table', '| Cell11 | Cell12\n| Cell21 | Cell22\n', ['| Cell11 | Cell12\n| Cell21 | Cell22\n', ''], 68],
            ]);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'null by default'() {
            const key = String(Math.random());
            $mol_assert_equal($mol_state_session.value(key), null);
        },
        'storing'() {
            const key = String(Math.random());
            $mol_state_session.value(key, '$mol_state_session_test');
            $mol_assert_equal($mol_state_session.value(key), '$mol_state_session_test');
            $mol_state_session.value(key, null);
            $mol_assert_equal($mol_state_session.value(key), null);
        },
    });
})($ || ($ = {}));

;
"use strict";
/** @jsx $mol_jsx */
/** @jsxFrag $mol_jsx_frag */
var $;
(function ($) {
    $mol_test({
        'safe tag'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("div", null, "foo")])[0]), $mol_dom_serialize($mol_jsx("div", null, "foo")));
        },
        'bad tag'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("script", null, "alert('ahtung!')")])[0]), $mol_dom_serialize($mol_jsx($mol_jsx_frag, null, "alert('ahtung!')")));
        },
        'common attr'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("a", { id: "foo" }, "foo")])[0]), $mol_dom_serialize($mol_jsx("a", { id: "foo" }, "foo")));
        },
        'safe attr'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("a", { href: "https://example.org/" }, "foo")])[0]), $mol_dom_serialize($mol_jsx("a", { href: "https://example.org/" }, "foo")));
        },
        'bad attr'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("a", { onclick: "alert('ahtung!')" }, "foo")])[0]), $mol_dom_serialize($mol_jsx("a", null, "foo")));
        },
        'danger attr'() {
            $mol_assert_equal($mol_dom_serialize($$.$mol_dom_safe([$mol_jsx("a", { href: "javascript:alert('ahtung!')" }, "foo")])[0]), $mol_dom_serialize($mol_jsx("a", { href: "about:blank#javascript:alert('ahtung!')" }, "foo")));
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_conformance($eve_text, {
        attr: {
            'role': null,
        },
        channels: {
            'colors': 'medium',
            'text_variant': 'headingXl',
            'text_align': 'end',
            'font_weight_override': 'bold',
            'variable_font': true,
            'content': 'hello',
        },
    });
    $eve_testing_props_suite($eve_text, {
        samples: {
            'colors': 'danger',
            'text_align': 'center',
            'font_weight_override': 'bold',
            'content': 'sample text',
            'modifiers': ['underline', 'strikethrough'],
        },
    });
    $mol_test({
        'text: modifiers render into style'($) {
            const view = $eve_testing_make($eve_text, $);
            $eve_testing_channel(view, 'modifiers')(['underline']);
            const node = $eve_testing_dom(view);
            $mol_assert_equal(node.querySelector('[mol_view_error]'), null);
        },
        'text: content renders as body text'($) {
            const view = $eve_testing_make($eve_text, $);
            $eve_testing_channel(view, 'content')('The quick brown fox');
            const node = $eve_testing_dom(view);
            $mol_assert_equal(node.textContent?.includes('The quick brown fox'), true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_link, {
        samples: {
            'colors': 'danger',
            'content': 'click me',
            'modifiers': ['underline'],
        },
    });
    $mol_test({
        'link: extends text semantics'($) {
            const view = $eve_testing_make($eve_link, $);
            $mol_assert_equal(view instanceof $eve_text, true);
            $eve_testing_dom(view);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    class $eve_button_test extends $eve_button {
        label_text = '';
        hint_text = '';
        enabled_state = true;
        fail = false;
        log = [];
        label() {
            return this.label_text;
        }
        hint() {
            return this.hint_text;
        }
        enabled() {
            return this.enabled_state;
        }
        click(next) {
            if (next === undefined)
                return null;
            if (this.fail)
                throw new Error('boom');
            this.log.push(next);
            return next;
        }
    }
    class $eve_button_bad_hint extends $eve_button_test {
        hint() {
            throw new Error('hint boom');
        }
    }
    function button_make($) {
        const view = new $eve_button_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_button, {
        samples: {
            'colors': 'danger',
            'variant': 'outline',
            'size': 's',
            'enabled': false,
            'interactive': false,
            'status': [new Error('boom')],
        },
    });
    $eve_testing_conformance($eve_button, {
        role: 'button',
        attr: {
            'role': 'button',
            'tabindex': '0',
            'disabled': null,
            'title': '',
        },
        channels: {
            'colors': 'danger',
            'variant': 'outline',
            'size': 's',
        },
    });
    $eve_testing_action({
        make: button_make,
        enable: (view, on) => { view.enabled_state = on; },
        activate: (view, event) => { view.activate(event); },
        key: (view, event) => { view.key_press(event); },
        events: view => view.log,
    });
    $mol_test({
        'button: label is rendered as text content'($) {
            const view = button_make($);
            view.label_text = 'Go';
            $mol_assert_equal(view.Label().content(), 'Go');
            $mol_assert_equal($eve_testing_dom(view).textContent, 'Go');
        },
        'button: hint becomes title attribute'($) {
            const view = button_make($);
            view.hint_text = 'Help';
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'title'), 'Help');
        },
        'button: hint error degrades to empty title'($) {
            const view = new $eve_button_bad_hint();
            view.$ = $;
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'title'), '');
        },
        'button: enabled state hides disabled attribute'($) {
            const view = button_make($);
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'disabled'), null);
            $mol_assert_equal($eve_testing_attr(view, 'tabindex'), '0');
        },
        'button: disabled state blocks tab stop'($) {
            const view = button_make($);
            view.enabled_state = false;
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'disabled'), 'true');
            $mol_assert_equal($eve_testing_attr(view, 'tabindex'), '-1');
        },
        'button: click error moves to status and speck'($) {
            const view = button_make($);
            view.fail = true;
            $mol_assert_fail(() => { view.activate($eve_testing_click_event()); }, 'boom');
            return Promise.resolve().then(() => {
                $mol_assert_equal(view.error() !== '', true);
                $mol_assert_equal(view.sub_visible().length, 2);
                view.fail = false;
                view.activate($eve_testing_click_event());
                $mol_assert_equal(view.error(), '');
                $mol_assert_equal(view.sub_visible().length, 1);
            });
        },
        'button: activation without event is ignored'($) {
            const view = button_make($);
            view.event_activate(undefined);
            $mol_assert_equal(view.log.length, 0);
        },
        'button: sub visible hides speck without error'($) {
            const view = button_make($);
            $mol_assert_equal(view.sub_visible().length, 1);
        },
        'button: status keeps error codes from actions'($) {
            const view = button_make($);
            $mol_assert_equal(view.status().length, 0);
            view.activate($eve_testing_click_event());
            $mol_assert_equal(view.status().length, 1);
        },
        'button: dom node is interactive surface with single text slot'($) {
            const view = button_make($);
            $mol_assert_equal(view.interactive(), true);
            $mol_assert_equal(view.sub().length, 1);
            $mol_assert_equal(view.dom_name(), $eve_testing_dom(view).nodeName.toLowerCase());
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    // Сюит покрывает добавленные виджетом слоты (`packs`, действие переключения);
    // контрактные `value`/`options`/`option_label`/`event_select` наследованы
    // от `$mol_select` (machinery `$mol_*` не в инвентаре) и гоняются сценариями
    // ниже. `switch_navigate` — реальная навигация документа, сценарий мокает её.
    $eve_testing_props_suite($eve_identity_select, {
        handlers: [
            'switch_go',
        ],
        samples: {
            'switch_name': 'geist',
        },
        skip: {
            'switch_navigate': 'реальная навигация/перезагрузка документа; сценарий ниже мокает её',
        },
    });
    function identity_select_make($) {
        return $eve_testing_make($eve_identity_select, $);
    }
    $mol_test({
        'identity_select: lists brand packs of the bundle'($) {
            const view = identity_select_make($);
            $eve_identity_reset();
            try {
                $mol_assert_equal($eve_testing_channel(view, 'options')().join(), 'mol,geist,wildberries');
                $mol_assert_equal($eve_testing_channel(view, 'option_label')('geist'), 'Vercel Geist');
                $mol_assert_equal($eve_testing_channel(view, 'option_label')('wildberries'), 'Wildberries');
            }
            finally {
                $eve_identity_reset();
            }
        },
        'identity_select: choice pins identity, session is never mixed'($) {
            const view = identity_select_make($);
            $eve_identity_reset();
            try {
                // До закрепления сессии выбор работает и пишет бренд сессии.
                $eve_testing_channel(view, 'value')('geist');
                $mol_assert_equal($eve_testing_channel(view, 'value')(), 'geist');
                $mol_assert_equal($eve_identity_session_name(), 'geist');
                // Первый резолв лочит сессию в выбранной идентике.
                $eve_identity_active();
                // Программный контракт остаётся fail-fast.
                try {
                    $eve_testing_channel(view, 'value')('wildberries');
                    $mol_fail(new Error('Expected $eve_identity_failure'));
                }
                catch (error) {
                    $mol_assert_ok(error instanceof $eve_identity_failure);
                }
                $mol_assert_equal($eve_identity_session_name(), 'geist');
            }
            finally {
                $eve_identity_reset();
            }
        },
        'identity_select: locked session click becomes explicit switch action'($) {
            // Шаблон действия перекрыт sample-ом: сценарий проверяет сборку
            // «<шаблон> + бренд», не завися от локалей тестового раннера.
            const view = $eve_testing_make($eve_identity_select, $, {
                switch_text: 'Switch to {brand} →',
            });
            $eve_identity_reset();
            try {
                $eve_testing_channel(view, 'value')('geist');
                $eve_identity_active();
                // Клик по опции в живой сессии НЕ валит рендер и НЕ смешивает бренды.
                view.event_select('wildberries', $eve_testing_click_event());
                $mol_assert_equal($eve_identity_session_name(), 'geist');
                $mol_assert_equal($eve_testing_channel(view, 'value')(), 'geist');
                // …а даёт явное действие «Переключить на <бренд> →».
                $mol_assert_equal($eve_testing_channel(view, 'switch_name')(), 'wildberries');
                $mol_assert_equal(view.switch_title(), 'Wildberries');
                $mol_assert_equal(view.switch_label(), 'Switch to Wildberries →');
                const rows = view.menu_content();
                $mol_assert_equal(rows.some(item => item === view.Switch()), true);
                // Успешный выбор целевого действия не появляется.
                $eve_testing_channel(view, 'switch_name')('');
                $mol_assert_equal(view.switch_label(), '');
                // Манифест-safe: мол-локаль при непереведённом ключе возвращает
                // сам ключ — в подписи остаётся имя бренда, не сырой ключ.
                const bare = $eve_testing_make($eve_identity_select, $, {
                    switch_text: '$eve_identity_select_switch_text',
                    switch_name: 'wildberries',
                });
                $mol_assert_equal(bare.switch_label(), 'Wildberries');
            }
            finally {
                $eve_identity_reset();
            }
        },
        'identity_select: switch action navigates by state arg link'($) {
            $eve_testing_state_arg_safe($);
            const navigated = [];
            const test = $eve_testing_make($eve_identity_select, $, {
                switch_navigate: (href) => { navigated.push(href); },
            });
            $eve_identity_reset();
            try {
                const arg = $.$mol_state_arg;
                $eve_testing_channel(test, 'switch_name')('wildberries');
                // Адрес новой сессии строится ссылкой аргументов, не отложенной записью.
                const href = test.switch_href();
                $mol_assert_equal(href, arg.link({ identity: 'wildberries' }));
                $mol_assert_ok(href.includes('identity=wildberries'));
                test.switch_go($eve_testing_click_event());
                $mol_assert_equal(navigated.join(), href);
                // Путь строго навигационный: канал аргументов не переписан,
                // перезагрузка отдана браузеру по новому адресу.
                $mol_assert_equal(arg.value('identity'), null);
            }
            finally {
                $eve_identity_reset();
            }
        },
        'identity_select: unknown identity name is rejected'($) {
            const view = identity_select_make($);
            $eve_identity_reset();
            try {
                try {
                    $eve_testing_channel(view, 'value')('unknown_brand');
                    $mol_fail(new Error('Expected $eve_identity_failure'));
                }
                catch (error) {
                    $mol_assert_ok(error instanceof $eve_identity_failure);
                }
                $mol_assert_equal($eve_testing_channel(view, 'switch_name')(), '');
            }
            finally {
                $eve_identity_reset();
            }
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_theme_select);
    $mol_test({
        'theme_select: lists auto plus identity themes'($) {
            const view = $eve_testing_make($eve_theme_select, $);
            $mol_assert_equal(view.options(), ['auto', ...$eve_identity_theme_names()]);
        },
        'theme_select: labels come from the palette'($) {
            const view = $eve_testing_make($eve_theme_select, $);
            $mol_assert_equal(view.option_label('auto'), 'Auto');
            $mol_assert_equal(view.option_label(''), 'Auto');
            const name = $eve_identity_theme_names()[0];
            const preset = $eve_palette_theme_presets.find(theme => theme.name === name);
            $mol_assert_equal(view.option_label(name), preset ? preset.title : name);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'span for same uri'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 4);
            const child = span.span(4, 5, 8);
            $mol_assert_equal(child.uri, 'test.ts');
            $mol_assert_equal(child.row, 4);
            $mol_assert_equal(child.col, 5);
            $mol_assert_equal(child.length, 8);
        },
        'span after of given position'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 4);
            const child = span.after(11);
            $mol_assert_equal(child.uri, 'test.ts');
            $mol_assert_equal(child.row, 1);
            $mol_assert_equal(child.col, 7);
            $mol_assert_equal(child.length, 11);
        },
        'slice span - regular'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 5);
            const child = span.slice(1, 4);
            $mol_assert_equal(child.row, 1);
            $mol_assert_equal(child.col, 4);
            $mol_assert_equal(child.length, 3);
            const child2 = span.slice(2, 2);
            $mol_assert_equal(child2.col, 5);
            $mol_assert_equal(child2.length, 0);
        },
        'slice span - negative'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 5);
            const child = span.slice(-3, -1);
            $mol_assert_equal(child.row, 1);
            $mol_assert_equal(child.col, 5);
            $mol_assert_equal(child.length, 2);
        },
        'slice span - out of range'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 5);
            $mol_assert_fail(() => span.slice(-1, 3), `End value '3' can't be less than begin value (test.ts#1:3/5)`);
            $mol_assert_fail(() => span.slice(1, 6), `End value '6' out of range (test.ts#1:3/5)`);
            $mol_assert_fail(() => span.slice(1, 10), `End value '10' out of range (test.ts#1:3/5)`);
        },
        'error handling'($) {
            const span = new $mol_span('test.ts', '', 1, 3, 4);
            const error = span.error('Some error');
            $mol_assert_equal(error.message, 'Some error (test.ts#1:3/4)');
        }
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'tree parsing'($) {
            $mol_assert_equal($.$mol_tree2_from_string("foo\nbar\n").kids.length, 2);
            $mol_assert_equal($.$mol_tree2_from_string("foo\nbar\n").kids[1].type, "bar");
            $mol_assert_equal($.$mol_tree2_from_string("foo\n\n\n").kids.length, 1);
            $mol_assert_equal($.$mol_tree2_from_string("=foo\n\\bar\n").kids.length, 2);
            $mol_assert_equal($.$mol_tree2_from_string("=foo\n\\bar\n").kids[1].value, "bar");
            $mol_assert_equal($.$mol_tree2_from_string("foo bar \\pol\n").kids[0].kids[0].kids[0].value, "pol");
            $mol_assert_equal($.$mol_tree2_from_string("foo bar\n\t\\pol\n\t\\men\n").kids[0].kids[0].kids[1].value, "men");
            $mol_assert_equal($.$mol_tree2_from_string('foo bar \\text\n').toString(), 'foo bar \\text\n');
        },
        'Too many tabs'($) {
            const tree = `
				foo
						bar
			`;
            $mol_assert_fail(() => {
                $.$mol_tree2_from_string(tree, 'test');
            }, 'Too many tabs\ntest#3:1/6\n!!!!!!\n\t\t\t\t\t\tbar');
        },
        'Too few tabs'($) {
            const tree = `
					foo
				bar
			`;
            $mol_assert_fail(() => {
                $.$mol_tree2_from_string(tree, 'test');
            }, 'Too few tabs\ntest#3:1/4\n!!!!\n\t\t\t\tbar');
        },
        'Wrong nodes separator at start'($) {
            const tree = `foo\n \tbar\n`;
            $mol_assert_fail(() => {
                $.$mol_tree2_from_string(tree, 'test');
            }, 'Wrong nodes separator\ntest#2:1/2\n!!\n \tbar');
        },
        'Wrong nodes separator in the middle'($) {
            const tree = `foo  bar\n`;
            $mol_assert_fail(() => {
                $.$mol_tree2_from_string(tree, 'test');
            }, 'Wrong nodes separator\ntest#1:5/1\n    !\nfoo  bar');
        },
        'Unexpected EOF, LF required'($) {
            const tree = `	foo`;
            $mol_assert_fail(() => {
                $.$mol_tree2_from_string(tree, 'test');
            }, 'Unexpected EOF, LF required\ntest#1:5/1\n	   !\n	foo');
        },
        'Errors skip and collect'($) {
            const tree = `foo  bar`;
            const errors = [];
            const $$ = $.$mol_ambient({
                $mol_fail: (error) => {
                    errors.push(error.message);
                    return null;
                }
            });
            const res = $$.$mol_tree2_from_string(tree, 'test');
            $mol_assert_like(errors, [
                'Wrong nodes separator\ntest#1:5/1\n    !\nfoo  bar',
                'Unexpected EOF, LF required\ntest#1:9/1\n        !\nfoo  bar',
            ]);
            $mol_assert_equal(res.toString(), 'foo bar\n');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function check(tree, ideal) {
        $mol_assert_equal(tree.toString(), $$.$mol_tree2_from_string(ideal).toString());
    }
    $mol_test({
        'inserting'($) {
            check($.$mol_tree2_from_string(`
					a b c d
				`).insert($mol_tree2.struct('x'), 'a', 'b', 'c'), `
					a b x
				`);
            check($.$mol_tree2_from_string(`
					a b
				`).insert($mol_tree2.struct('x'), 'a', 'b', 'c', 'd'), `
					a b c x
				`);
            check($.$mol_tree2_from_string(`
					a b c d
				`)
                .insert($mol_tree2.struct('x'), 0, 0, 0), `
					a b x
				`);
            check($.$mol_tree2_from_string(`
					a b
				`)
                .insert($mol_tree2.struct('x'), 0, 0, 0, 0), `
					a b \\
						x
				`);
            check($.$mol_tree2_from_string(`
					a b c d
				`)
                .insert($mol_tree2.struct('x'), null, null, null), `
					a b x
				`);
            check($.$mol_tree2_from_string(`
					a b
				`)
                .insert($mol_tree2.struct('x'), null, null, null, null), `
					a b \\
						x
				`);
        },
        'updating'($) {
            check($.$mol_tree2_from_string(`
					a b c d
				`).update([], 'a', 'b', 'c')[0], `
					a b
				`);
            check($.$mol_tree2_from_string(`
					a b c d
				`).update([$mol_tree2.struct('x')])[0], `
					x
				`);
            check($.$mol_tree2_from_string(`
					a b c d
				`).update([$mol_tree2.struct('x'), $mol_tree2.struct('y')], 'a', 'b', 'c')[0], `
					a b
						x
						y
				`);
        },
        'deleting'($) {
            const base = $.$mol_tree2_from_string(`
				a b c d
			`);
            check(base.insert(null, 'a', 'b', 'c'), `
					a b
				`);
            check(base.update(base.select('a', 'b', 'c', null).kids, 'a', 'b', 'c')[0], `
					a b d
				`);
            check(base.insert(null, 0, 0, 0), `
					a b
				`);
        },
        'hack'($) {
            const res = $.$mol_tree2_from_string(`
				foo bar xxx
			`)
                .hack({
                'bar': (input, belt) => [input.struct('777', input.hack(belt))],
            });
            $mol_assert_equal(res.map(String), ['foo 777 xxx\n']);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_tab, {
        samples: {
            'label': 'Tab',
            'selected': true,
            'tab_colors': 'low',
        },
    });
    $mol_test({
        'tab: selection mirrors into aria and eve_selected'($) {
            const on = $eve_testing_make($eve_tab, $, {
                label: () => 'Tab',
                selected: () => true,
            });
            $eve_testing_dom(on);
            $mol_assert_equal($eve_testing_attr(on, 'aria-checked'), 'true');
            $mol_assert_equal($eve_testing_attr(on, 'aria-selected'), 'true');
            $mol_assert_equal($eve_testing_attr(on, 'eve_selected'), 'true');
            const off = $eve_testing_make($eve_tab, $, {
                label: () => 'Tab',
                selected: () => false,
            });
            $eve_testing_dom(off);
            $mol_assert_equal($eve_testing_attr(off, 'aria-checked'), 'false');
            $mol_assert_equal($eve_testing_attr(off, 'eve_selected'), null);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_tab_panel, {
        samples: {
            'label_id': 'tab/home',
            'content': [],
        },
    });
    $eve_testing_conformance($eve_tab_panel, {
        role: 'tabpanel',
        attr: {
            'role': 'tabpanel',
            'tabindex': '0',
            'aria-labelledby': null,
        },
        channels: {
            'label_id': 'tab/home',
        },
    });
    $mol_test({
        'tab_panel: labelled by the tab and hosting its content'($) {
            const view = $eve_testing_make($eve_tab_panel, $, {
                label_id: () => 'tab/home',
                content: () => ['Body'],
            });
            const node = $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'aria-labelledby'), 'tab/home');
            $mol_assert_equal(node.textContent, 'Body');
        },
        'tab_panel: empty label link is not rendered'($) {
            const view = $eve_testing_make($eve_tab_panel, $);
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'aria-labelledby'), null);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    // Ключевые слоты `spread_title( id )` / `option_selected( id )` без ключа
    // не читаются ($mol_mem_key требует id) — гоняются с probe-ключом.
    $eve_testing_props_suite($eve_tab_container, {
        handlers: [
            'option_click',
            'option_selected',
            'spread_title',
        ],
        samples: {
            'option_click': 'probe',
            'option_selected': 'probe',
            'spread_title': 'probe',
            'value': 'code',
        },
    });
    $mol_test({
        'tab_container: content follows the value channel'($) {
            const view = $eve_testing_make($eve_tab_container, $, {
                spreads: () => ({ code: new $mol_view(), props: new $mol_view() }),
            });
            $eve_testing_channel(view, 'value')('props');
            $mol_assert_equal(view.spread_ids(), ['code', 'props']);
            $mol_assert_equal(view.content().length, 1);
        },
        'tab_container: panel and tabs are linked both ways'($) {
            const view = $eve_testing_make($eve_tab_container, $, {
                spreads: () => ({ code: new $mol_view(), props: new $mol_view() }),
            });
            $eve_testing_channel(view, 'value')('code');
            // Панель ссылается на активный язычок
            $mol_assert_equal(view.tab_label_id(), view.Tabs().option_dom_id('code'));
            // Язычки ссылаются на панель
            const panel_id = view.Content().dom_id();
            $mol_assert_equal(view.Tabs().option_controls('code'), panel_id);
            $mol_assert_equal(view.Tabs().option_controls('props'), panel_id);
            // Атрибуты связи видны в DOM
            const panel = view.Content();
            $eve_testing_dom(panel);
            $mol_assert_equal($eve_testing_attr(panel, 'aria-labelledby'), view.Tabs().option_dom_id('code'));
            $mol_assert_equal($eve_testing_attr(panel, 'role'), 'tabpanel');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    // Ключевые слоты реестра `option_*( id )` без ключа не читаются
    // ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом.
    // Наследие `$eve_composite` (roving/typeahead) — probe-хелперы по образцу
    // composite.test.ts.
    $eve_testing_props_suite($eve_tab_group, {
        handlers: [
            'char_of',
            'focus_option',
            'nearest_id',
            'typeahead_push',
            'option_activatable',
            'option_active',
            'option_aria_disabled',
            'option_click',
            'option_controls',
            'option_disabled',
            'option_dom_id',
            'option_index',
            'option_key',
            'option_navigable',
            'option_row',
            'option_select',
            'option_selected',
            'option_tab_index',
            'option_typeahead',
            'option_value',
        ],
        samples: {
            'char_of': 'a',
            'focus_option': 'probe',
            'nearest_id': [],
            'typeahead_push': 'a',
            'option_activatable': 'probe',
            'option_active': 'probe',
            'option_aria_disabled': 'probe',
            'option_click': 'probe',
            'option_controls': 'probe',
            'option_disabled': 'probe',
            'option_dom_id': 'probe',
            'option_index': 'probe',
            'option_key': 'probe',
            'option_navigable': 'probe',
            'option_row': 'probe',
            'option_select': 'probe',
            'option_selected': 'probe',
            'option_tab_index': 'probe',
            'option_typeahead': 'probe',
            'option_value': 'probe',
            'value': 'home',
            'options': { home: 'Home', profile: 'Profile' },
        },
    });
    $mol_test({
        'tab_group: option click selects the tab'($) {
            const view = $eve_testing_make($eve_tab_group, $, {
                options: () => ({ home: 'Home', profile: 'Profile' }),
            });
            view.option_click('profile', $eve_testing_click_event());
            $mol_assert_equal(view.value(), 'profile');
            $mol_assert_equal(view.option_selected('profile'), true);
            $mol_assert_equal(view.option_selected('home'), false);
            $mol_assert_equal(view.Options().length, 2);
        },
        'tab_group: roving tab stop and arrows walk the tabs'($) {
            const view = $eve_testing_make($eve_tab_group, $, {
                options: () => ({ home: 'Home', profile: 'Profile', settings: 'Settings' }),
            });
            $mol_assert_equal(view.active_id(), 'home');
            $mol_assert_equal(view.option_tab_index('home'), 0);
            $mol_assert_equal(view.option_tab_index('profile'), -1);
            view.event_key($eve_testing_key_event($mol_keyboard_code.right));
            $mol_assert_equal(view.active_id(), 'profile');
            // Ручная активация (дефолт APG): фокус едет, выбор не следует
            $mol_assert_equal(view.value(), '');
            view.event_key($eve_testing_key_event($mol_keyboard_code.end));
            $mol_assert_equal(view.active_id(), 'settings');
            view.event_key($eve_testing_key_event($mol_keyboard_code.home));
            $mol_assert_equal(view.active_id(), 'home');
        },
        'tab_group: focus_select makes activation follow the focus'($) {
            const view = $eve_testing_make($eve_tab_group, $, {
                options: () => ({ home: 'Home', profile: 'Profile' }),
                focus_select: () => true,
            });
            view.event_key($eve_testing_key_event($mol_keyboard_code.right));
            $mol_assert_equal(view.value(), 'profile');
        },
        'tab_group: every tab exposes its aria-controls link'($) {
            const view = $eve_testing_make($eve_tab_group, $, {
                options: () => ({ home: 'Home', profile: 'Profile' }),
            });
            $mol_assert_equal(view.option_dom_id('home'), view.Option('home').dom_id());
            $mol_assert_equal(view.Option('home').aria_controls_valid(), view.option_controls('home') || null);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'min'() {
            $mol_assert_equal($mol_vlq_encode(Number.MIN_SAFE_INTEGER), '//////H');
        },
        'negative'() {
            $mol_assert_equal($mol_vlq_encode(-1), 'D');
        },
        'zero'() {
            $mol_assert_equal($mol_vlq_encode(0), 'A');
        },
        'binom'() {
            $mol_assert_equal($mol_vlq_encode(67), 'mE');
        },
        'max'() {
            $mol_assert_equal($mol_vlq_encode(Number.MAX_SAFE_INTEGER), '+/////H');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'sample source mapped lang'($) {
            const source = {
                script1: `1@\n2`,
                script2: `***`
            };
            const span = {
                script1: $mol_span.entire('script1', source.script1),
                script2: $mol_span.entire('script2', source.script2),
            };
            const tree = $mol_tree2.list([
                $mol_tree2.struct('line', [
                    $mol_tree2.data('"use strict";', [], span.script1.after()),
                    $mol_tree2.data('console.log(11);', [], span.script1.slice(0, 1)),
                    $mol_tree2.data('console.log(21);', [], span.script2),
                    $mol_tree2.data('console.log(12);', [], span.script1.span(2, 1, 1)),
                ], span.script1),
            ], span.script1);
            $mol_assert_like($.$mol_tree2_text_to_string(tree), '"use strict";console.log(11);console.log(21);console.log(12);\n');
            $mol_assert_like($.$mol_tree2_text_to_sourcemap(tree), {
                "version": 3,
                "sources": [
                    "script1",
                    "script2"
                ],
                "sourcesContent": [source.script1, source.script2],
                "mappings": "AAAA,AAAI,aAAJ,gBCAA,gBDCA;"
            });
        }
    });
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
    function $mol_data_setup(value, config) {
        return Object.assign(value, {
            config,
            Value: null
        });
    }
    $.$mol_data_setup = $mol_data_setup;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'config by value'() {
            const N = $mol_data_setup((a) => a, 5);
            $mol_assert_equal(N.config, 5);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    function $mol_func_is_class(func) {
        return Object.getOwnPropertyDescriptor(func, 'prototype')?.writable === false;
    }
    $.$mol_func_is_class = $mol_func_is_class;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        'function'() {
            $mol_assert_not($mol_func_is_class(function () { }));
        },
        'generator'() {
            $mol_assert_not($mol_func_is_class(function* () { }));
        },
        'async'() {
            $mol_assert_not($mol_func_is_class(async function () { }));
        },
        'arrow'() {
            $mol_assert_not($mol_func_is_class(() => null));
        },
        'named class'() {
            $mol_assert_ok($mol_func_is_class(class Foo {
            }));
        },
        'unnamed class'() {
            $mol_assert_ok($mol_func_is_class(class {
            }));
        },
    });
})($ || ($ = {}));

;
"use strict";

;
"use strict";

;
"use strict";
var $;
(function ($) {
    /**
     * Combines list of unary functions/classes to one function.
     *
     * 	const reparse = $mol_data_pipe( JSON.stringify , JSON.parse )
     **/
    function $mol_data_pipe(...funcs) {
        return $mol_data_setup(function (input) {
            let value = input;
            for (const func of funcs)
                value = $mol_func_is_class(func) ? new func(value) : func.call(this, value);
            return value;
        }, { funcs });
    }
    $.$mol_data_pipe = $mol_data_pipe;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    $mol_test({
        // @todo enable on strict
        // 'no functions'() {
        // 	const stringify = $mol_data_pipe()
        // 	type Type = $mol_type_assert<
        // 		typeof stringify,
        // 		( input : never )=> never
        // 	>
        // },
        'single function'() {
            const stringify = $mol_data_pipe((input) => input.toString());
            $mol_assert_equal(stringify(5), '5');
        },
        'two functions'() {
            const isLong = $mol_data_pipe((input) => input.toString(), (input) => input.length > 2);
            $mol_assert_equal(isLong(5.0), false);
            $mol_assert_equal(isLong(5.1), true);
        },
        'three functions'() {
            const pattern = $mol_data_pipe((input) => input.toString(), (input) => new RegExp(input), (input) => input.toString());
            $mol_assert_equal(pattern(5), '/5/');
        },
        'classes'() {
            class Box {
                value;
                constructor(value) {
                    this.value = value;
                }
            }
            const boxify = $mol_data_pipe((input) => input.toString(), Box);
            $mol_assert_ok(boxify(5) instanceof Box);
            $mol_assert_like(boxify(5).value, '5');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($) {
    const convert = $mol_data_pipe($mol_tree2_from_string, $mol_tree2_js_to_text, $mol_tree2_text_to_string);
    $mol_test({
        'boolean'() {
            $mol_assert_equal(convert(`
					true
				`), 'true\n');
        },
        'number'() {
            $mol_assert_equal(convert(`
					1.2
				`), '1.2\n');
            $mol_assert_equal(convert(`
					1e+2
				`), '1e+2\n');
            $mol_assert_equal(convert(`
					-Infinity
				`), '-Infinity\n');
            $mol_assert_equal(convert(`
					NaN
				`), 'NaN\n');
        },
        'variable'() {
            $mol_assert_equal(convert(`
					a
				`), 'a\n');
            $mol_assert_equal(convert(`
					$
				`), '$\n');
            $mol_assert_equal(convert(`
					a0
				`), 'a0\n');
        },
        'string'() {
            $mol_assert_equal(convert(`
					\\
						\\foo
						\\bar
				`), '"foo\\nbar"\n');
            $mol_assert_equal(convert(`
					\`\`
						\\foo
						bar
				`), '`foo${bar}`\n');
        },
        'wrong name'() {
            $mol_assert_fail(() => convert(`
					foo+bar
				`), 'Wrong node type\nfoo+bar\n?#2:6/7');
        },
        'array'() {
            $mol_assert_equal(convert(`
					[,]
				`), '[]\n');
            $mol_assert_equal(convert(`
					[,]
						1
						2
				`), '[1, 2]\n');
        },
        'last'() {
            $mol_assert_equal(convert(`
					(,)
						1
						2
				`), '(1, 2)\n');
        },
        'scope'() {
            $mol_assert_equal(convert(`
					{;}
						1
						2
				`), '{\n\t1;\n\t2;\n}\n');
        },
        'object'() {
            $mol_assert_equal(convert(`
					{,}
				`), '{}\n');
            $mol_assert_equal(convert(`
					{,}
						foo
						bar
				`), '{foo, bar}\n');
            $mol_assert_equal(convert(`
					{,}
						:
							\\foo
							1
						:
							bar
							2
				`), '{"foo": 1, [bar]: 2}\n');
        },
        'regexp'() {
            $mol_assert_equal(convert(`
					/./
						.source \\foo\\n
						.multiline
						.ignoreCase
						.global
				`), '/foo\\\\n/mig\n');
        },
        'unary'() {
            $mol_assert_equal(convert(`
					void yield* yield await ~ ! - + 1
				`), 'void yield* yield await ~!-+1\n');
        },
        'binary'() {
            $mol_assert_equal(convert(`
					(+)
						1
						2
						3
				`), '(\n\t1 + \n\t2 + \n\t3\n)\n');
            $mol_assert_equal(convert(`
					@++ foo
				`), 'foo++\n');
        },
        'chain'() {
            $mol_assert_equal(convert(`
					()
						foo
						[] \\bar
						[] 1
				`), '(foo.bar[1])\n');
            $mol_assert_equal(convert(`
					()
						foo
						[] 1
						(,)
				`), '(foo[1]())\n');
            $mol_assert_equal(convert(`
					()
						[,] 0
						[] 1
						(,)
							2
							3
				`), '([0][1](2, 3))\n');
        },
        'function'() {
            $mol_assert_equal(convert(`
					=>
						(,)
						1
				`), '() => 1\n');
            $mol_assert_equal(convert(`
					async=>
						(,)
						1
				`), 'async () => 1\n');
            $mol_assert_equal(convert(`
					function
						foo
						(,)
						{;}
				`), 'function foo(){}\n');
            $mol_assert_equal(convert(`
					function
						(,) foo
						{;} debugger
				`), 'function (foo){\n\tdebugger;\n}\n');
            $mol_assert_equal(convert(`
					function*
						(,)
						{;}
				`), 'function* (){}\n');
            $mol_assert_equal(convert(`
					async
						(,)
						{;}
				`), 'async function (){}\n');
            $mol_assert_equal(convert(`
					async*
						(,) foo
						{;} debugger
				`), 'async function* (foo){\n\tdebugger;\n}\n');
        },
        'class'() {
            $mol_assert_equal(convert(`
					class
						Foo
						{}
				`), 'class Foo {}\n');
            $mol_assert_equal(convert(`
					class
						Foo
						extends Bar
						{}
				`), 'class Foo extends Bar {}\n');
            $mol_assert_equal(convert(`
					class {}
						.
							\\foo
							(,)
							{;}
				`), 'class {\n\tfoo(){}\n}\n');
            $mol_assert_equal(convert(`
					class {}
						static
							\\foo
							(,)
							{;}
				`), 'class {\n\tstatic ["foo"](){}\n}\n');
            $mol_assert_equal(convert(`
					class {}
						get
							\\foo
							(,)
							{;}
				`), 'class {\n\tget ["foo"](){}\n}\n');
            $mol_assert_equal(convert(`
					class {}
						set
							\\foo
							(,) bar
							{;}
				`), 'class {\n\tset ["foo"](bar){}\n}\n');
        },
        'if'() {
            $mol_assert_equal(convert(`
					?:
						1
						2
						3
				`), '1 ? 2 : 3\n');
            $mol_assert_equal(convert(`
					if
						() 1
						{;} 2
				`), 'if(1) {\n\t2;\n}\n');
            $mol_assert_equal(convert(`
					if
						() 1
						{;} 2
						{;} 3
				`), 'if(1) {\n\t2;\n}else{\n\t3;\n}\n');
        },
        'assign'() {
            $mol_assert_equal(convert(`
					=
						foo
						bar
				`), 'foo = bar\n');
            $mol_assert_equal(convert(`
					=
						[,]
							foo
							bar
						[,]
							1
							2
				`), '[foo, bar] = [1, 2]\n');
            $mol_assert_equal(convert(`
					let foo
				`), 'let foo\n');
            $mol_assert_equal(convert(`
					let
						foo
						bar
				`), 'let foo = bar\n');
            $mol_assert_equal(convert(`
					+=
						foo
						bar
				`), 'foo += bar\n');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function get_parts(str) {
        return $$.$mol_view_tree2_prop_parts($mol_tree2.struct(str));
    }
    $mol_test({
        'wrong order'($) {
            $mol_assert_fail(() => {
                get_parts('some_bla?*');
            }, 'Required prop like some*? at `?#1:1/0`');
        },
        'empty'($) {
            $mol_assert_fail(() => {
                get_parts('');
            }, 'Required prop like some*? at `?#1:1/0`');
        },
        'prop in upper case'($) {
            const parts = get_parts('Close_icon');
            $mol_assert_equal(parts.name, 'Close_icon');
            $mol_assert_equal(parts.key, '');
            $mol_assert_equal(parts.next, '');
        },
        'prop with index'($) {
            const parts = get_parts('some_bla*');
            $mol_assert_equal(parts.name, 'some_bla');
            $mol_assert_equal(parts.key, '*');
            $mol_assert_equal(parts.next, '');
        },
        'prop with index and value'($) {
            const parts = get_parts('some_bla*?');
            $mol_assert_equal(parts.name, 'some_bla');
            $mol_assert_equal(parts.key, '*');
            $mol_assert_equal(parts.next, '?');
        },
        'legacy indexed'($) {
            const parts = get_parts('Some*default');
            $mol_assert_equal(parts.name, 'Some');
            $mol_assert_equal(parts.key, '*default');
            $mol_assert_equal(parts.next, '');
        },
        'legacy indexed value'($) {
            const parts = get_parts('Some*k?v');
            $mol_assert_equal(parts.name, 'Some');
            $mol_assert_equal(parts.key, '*k');
            $mol_assert_equal(parts.next, '?');
        }
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    var $$;
    (function ($$) {
        const d = '$';
        const file_name = '/mol/view/tree2/class/props.test.ts';
        function normalize($, src, dest) {
            const mod = $.$mol_tree2_from_string(src, file_name);
            const input = $.$mol_view_tree2_class_props(mod.kids[0]).join('');
            const output = dest ? $$.$mol_tree2_from_string(dest, 'reference').toString() : '';
            return { input, output };
        }
        $mol_test({
            'dupes merge'($) {
                const src = `
				${d}my_test ${d}my_super
					query? \\
					Query $mol_string
						value? <=> query? \\
					Suggest_label ${d}mol_dimmer
						needle <= query? \\
						key * escape? <=> clear? null
					Clear ${d}mol_button_minor
						click? <=> clear? null
			`;
                const dest = `
				query? \\
				clear? null
				Query $mol_string value? <=> query?
				Suggest_label $mol_dimmer
					needle <= query?
					key * escape? <=> clear?
				Clear $mol_button_minor click? <=> clear?
			`;
                const res = normalize($, src, dest);
                $mol_assert_equal(res.input, res.output);
            },
            'left and bidi common'($) {
                const src = `
				${d}my_test ${d}my_super
					title @ \\title
					sub2 /
						<= Close_icon ${d}mol_icon_cross
					sub /
						<= Title ${d}mol_view
							sub /
								<= title
						<= Close ${d}mol_button
							title \\close
							click? <=> close? null
			`;
                const dest = `
				Close_icon ${d}mol_icon_cross
				Title ${d}mol_view sub / <= title
				close? null
				Close ${d}mol_button
					title \\close
					click? <=> close?
				title @ \\title
				sub2 / <= Close_icon
				sub /
					<= Title
					<= Close
			`;
                const res = normalize($, src, dest);
                $mol_assert_equal(res.input, res.output);
            },
            'right bind levels'($) {
                const src = `
				${d}my_test ${d}my_super
					Dog ${d}mol_view_tree2_class_test_dog
						Mouth => Dog_mouth
							animation => dog_animation
					plugins /
						<= Human* ${d}mol_view_tree2_class_test_human
							Mouth => Human_mouth
								animation => human_animation
									text => human_text
			`;
                const dest = `
				Dog_mouth = Dog Mouth
				dog_animation = Dog_mouth animation
				Human_mouth = Human* Mouth
				human_animation = Human_mouth animation
				human_text = human_animation text
				Human* $mol_view_tree2_class_test_human Mouth => Human_mouth animation => human_animation text => human_text
				Dog $mol_view_tree2_class_test_dog Mouth => Dog_mouth animation => dog_animation
				plugins / <= Human*
			`;
                const res = normalize($, src, dest);
                $mol_assert_equal(res.input, res.output);
            },
            'good right bind dupes'($) {
                const src = `
				${d}my_test ${d}my_super
					Suggest_label ${d}mol_dimmer
						clear? => clear?
					Clear ${d}mol_button_minor
						click?e <=> clear?e
			`;
                const dest = `
				clear? = Suggest_label clear?
				Suggest_label $mol_dimmer clear? => clear?
				Clear $mol_button_minor click? <=> clear?
			`;
                const res = normalize($, src, dest);
                $mol_assert_equal(res.input, res.output);
            },
            'conflicting right bind dupes'($) {
                const src = `
				${d}my_test ${d}my_super
					Suggest_label ${d}mol_dimmer
						clear => clear
					Clear ${d}mol_button_minor
						click? <=> clear? null
			`;
                $mol_assert_fail(() => normalize($, src).input, `Need an equal default values at \`/mol/view/tree2/class/props.test.ts#4:16/5\` vs \`/mol/view/tree2/class/props.test.ts#6:18/6\`
<=>
/mol/view/tree2/class/props.test.ts#6:14/3
click?
/mol/view/tree2/class/props.test.ts#6:7/6
$mol_button_minor
/mol/view/tree2/class/props.test.ts#5:12/17
Clear
/mol/view/tree2/class/props.test.ts#5:6/5`);
            },
        });
    })($$ = $_1.$$ || ($_1.$$ = {}));
})($ || ($ = {}));

;
	($.$mol_view_tree2_to_js_test_ex_array_slot_foo) = class $mol_view_tree2_to_js_test_ex_array_slot_foo extends ($.$mol_object) {
		ins1(){
			return "ins1";
		}
		sub_ins1(){
			return 1;
		}
		sub_ins(){
			return [(this.sub_ins1())];
		}
		ins2(){
			return "ins2";
		}
		insert(){
			return [
				2, 
				3, 
				(this.ins1()), 
				...(this.sub_ins()), 
				(this.ins2())
			];
		}
		foot2(){
			return "foot2";
		}
		foot(){
			return [
				1, 
				true, 
				"foot1", 
				...(this.insert()), 
				(this.foot2())
			];
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_simple_nan_foo) = class $mol_view_tree2_to_js_test_ex_simple_nan_foo extends ($.$mol_object) {
		a(){
			return NaN;
		}
		b(){
			return +NaN;
		}
		c(){
			return -NaN;
		}
		d(){
			return +Infinity;
		}
		e(){
			return -Infinity;
		}
		f(){
			return Infinity;
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_structural_foo) = class $mol_view_tree2_to_js_test_ex_structural_foo extends ($.$mol_object) {
		lol(){
			return 2;
		}
		bar(){
			return {
				"alpha": 1, 
				"beta": {}, 
				"xxx": (this.lol())
			};
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_array_union_foo) = class $mol_view_tree2_to_js_test_ex_array_union_foo extends ($.$mol_object) {
		foo(){
			return "c";
		}
		bar(){
			return [
				"a", 
				(this.foo()), 
				"b"
			];
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_array_number_foo) = class $mol_view_tree2_to_js_test_ex_array_number_foo extends ($.$mol_object) {
		bar(){
			return [
				-NaN, 
				-Infinity, 
				+Infinity, 
				0
			];
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_bidi_indexed_foo) = class $mol_view_tree2_to_js_test_ex_bidi_indexed_foo extends ($.$mol_object) {
		owner(id, next){
			if(next !== undefined) return next;
			return null;
		}
		indexed(id, next){
			return (this.owner(id, next));
		}
	};
	($mol_mem_key(($.$mol_view_tree2_to_js_test_ex_bidi_indexed_foo.prototype), "owner"));


;
	($.$mol_view_tree2_to_js_test_ex_array_boolean_foo) = class $mol_view_tree2_to_js_test_ex_array_boolean_foo extends ($.$mol_object) {
		bar(){
			return [false, true];
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_array_indexed_foo) = class $mol_view_tree2_to_js_test_ex_array_indexed_foo extends ($.$mol_object) {
		tag1(id){
			return "t1";
		}
		tag2(id){
			return "t2";
		}
		slot(id){
			return [(this.tag2(id))];
		}
		tags(id){
			return [(this.tag1(id)), ...(this.slot(id))];
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_bidi_chaining_foo) = class $mol_view_tree2_to_js_test_ex_bidi_chaining_foo extends ($.$mol_object) {
		c(next){
			if(next !== undefined) return next;
			return null;
		}
		b(next){
			return (this.c(next));
		}
		a(next){
			return (this.b(next));
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_bidi_chaining_foo.prototype), "c"));


;
	($.$mol_view_tree2_to_js_test_ex_bidi_fallback_foo) = class $mol_view_tree2_to_js_test_ex_bidi_fallback_foo extends ($.$mol_object) {
		bar2(next){
			if(next !== undefined) return next;
			return 1;
		}
		bar1(next){
			return (this.bar2(next));
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_bidi_fallback_foo.prototype), "bar2"));


;
	($.$mol_view_tree2_to_js_test_ex_left_chaining_foo) = class $mol_view_tree2_to_js_test_ex_left_chaining_foo extends ($.$mol_object) {
		d(next){
			if(next !== undefined) return next;
			return 0;
		}
		c(next){
			if(next !== undefined) return next;
			return (this.d());
		}
		b(){
			return (this.c());
		}
		a(){
			return (this.b());
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_left_chaining_foo.prototype), "d"));
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_left_chaining_foo.prototype), "c"));


;
	($.$mol_view_tree2_to_js_test_ex_right_indexed_foo) = class $mol_view_tree2_to_js_test_ex_right_indexed_foo extends ($.$mol_object) {
		a(next){
			if(next !== undefined) return next;
			return {"some": 123};
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_right_indexed_foo.prototype), "a"));
	($.$mol_view_tree2_to_js_test_ex_right_indexed_bar) = class $mol_view_tree2_to_js_test_ex_right_indexed_bar extends ($.$mol_object) {
		b(id){
			return (this.Cls(id).a());
		}
		Cls(id){
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_right_indexed_foo();
			return obj;
		}
	};
	($mol_mem_key(($.$mol_view_tree2_to_js_test_ex_right_indexed_bar.prototype), "Cls"));


;
	($.$mol_view_tree2_to_js_test_ex_simple_string_foo) = class $mol_view_tree2_to_js_test_ex_simple_string_foo extends ($.$mol_object) {
		hardcoded(){
			return "First\nSecond";
		}
		localized(){
			return (this.$.$mol_locale.text("$mol_view_tree2_to_js_test_ex_simple_string_foo_localized"));
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_left_read_only_foo) = class $mol_view_tree2_to_js_test_ex_left_read_only_foo extends ($.$mol_object) {
		bar2(next){
			if(next !== undefined) return next;
			return 1;
		}
		bar1(){
			return (this.bar2());
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_left_read_only_foo.prototype), "bar2"));


;
	($.$mol_view_tree2_to_js_test_ex_right_hierarchy_foo) = class $mol_view_tree2_to_js_test_ex_right_hierarchy_foo extends ($.$mol_object) {
		indexed_title(id, next){
			return (this.Indexed(id).title(next));
		}
		indexed_id(id){
			return 0;
		}
		prj_domain(id){
			return (this.prj().domain(id));
		}
		prj_user(id){
			return (this.prj_domain(id).user());
		}
		prj_user_id(id){
			return (this.prj_user(id).id());
		}
		Indexed(id){
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_right_hierarchy_bar();
			(obj.id) = () => ((this.indexed_id(id)));
			return obj;
		}
		prj(){
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_right_hierarchy_bar();
			return obj;
		}
	};
	($mol_mem_key(($.$mol_view_tree2_to_js_test_ex_right_hierarchy_foo.prototype), "Indexed"));
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_right_hierarchy_foo.prototype), "prj"));


;
	($.$mol_view_tree2_to_js_test_ex_right_read_only_foo) = class $mol_view_tree2_to_js_test_ex_right_read_only_foo extends ($.$mol_object) {
		a(id, next){
			if(next !== undefined) return next;
			return null;
		}
	};
	($mol_mem_key(($.$mol_view_tree2_to_js_test_ex_right_read_only_foo.prototype), "a"));
	($.$mol_view_tree2_to_js_test_ex_right_read_only_bar) = class $mol_view_tree2_to_js_test_ex_right_read_only_bar extends ($.$mol_object) {
		b(id, next){
			return (this.Obj().a(id, next));
		}
		Obj(){
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_right_read_only_foo();
			return obj;
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_right_read_only_bar.prototype), "Obj"));


;
	($.$mol_view_tree2_to_js_test_ex_structural_dict_foo) = class $mol_view_tree2_to_js_test_ex_structural_dict_foo extends ($.$mol_object) {
		bar(){
			return {"alpha": 1, "beta": "a"};
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_array_with_types_foo) = class $mol_view_tree2_to_js_test_ex_array_with_types_foo extends ($.$mol_object) {
		arr(){
			return [];
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_array_inheritance_foo) = class $mol_view_tree2_to_js_test_ex_array_inheritance_foo extends ($.$mol_object) {
		arr(){
			return ["v1"];
		}
	};
	($.$mol_view_tree2_to_js_test_ex_array_inheritance_bar) = class $mol_view_tree2_to_js_test_ex_array_inheritance_bar extends ($.$mol_view_tree2_to_js_test_ex_array_inheritance_foo) {
		arr(){
			return [
				"v3", 
				...(super.arr()), 
				"v4"
			];
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_bidi_legacy_value_foo) = class $mol_view_tree2_to_js_test_ex_bidi_legacy_value_foo extends ($.$mol_object) {
		b(next){
			if(next !== undefined) return next;
			return 1;
		}
		a(next){
			return (this.b(next));
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_bidi_legacy_value_foo.prototype), "b"));


;
	($.$mol_view_tree2_to_js_test_ex_simple_typed_null_foo) = class $mol_view_tree2_to_js_test_ex_simple_typed_null_foo extends ($.$mol_object) {
		a(){
			return null;
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_bidi_in_dictionary_foo) = class $mol_view_tree2_to_js_test_ex_bidi_in_dictionary_foo extends ($.$mol_object) {
		run(next){
			if(next !== undefined) return next;
			return null;
		}
		event(){
			return {"click": (next) => (this.run(next))};
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_bidi_in_dictionary_foo.prototype), "run"));


;
	($.$mol_view_tree2_to_js_test_ex_right_in_left_foo) = class $mol_view_tree2_to_js_test_ex_right_in_left_foo extends ($.$mol_object) {
		a(){
			return null;
		}
	};
	($.$mol_view_tree2_to_js_test_ex_right_in_left_bar) = class $mol_view_tree2_to_js_test_ex_right_in_left_bar extends ($.$mol_object) {
		b(){
			return (this.Cls().a());
		}
		Cls(){
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_right_in_left_foo();
			return obj;
		}
		Menu_title(){
			return (this.Menu().Title());
		}
		Menu(){
			const obj = new this.$.$mol_page();
			return obj;
		}
		foo(){
			return (this.Cls());
		}
		pages(){
			return [(this.Menu())];
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_right_in_left_bar.prototype), "Cls"));
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_right_in_left_bar.prototype), "Menu"));


;
	($.$mol_view_tree2_to_js_test_ex_simple_empty_class_foo) = class $mol_view_tree2_to_js_test_ex_simple_empty_class_foo extends ($.$mol_object) {};


;
	($.$mol_view_tree2_to_js_test_ex_simple_two_classes_foo) = class $mol_view_tree2_to_js_test_ex_simple_two_classes_foo extends ($.$mol_object) {
		str(){
			return "some";
		}
	};
	($.$mol_view_tree2_to_js_test_ex_simple_two_classes_bar) = class $mol_view_tree2_to_js_test_ex_simple_two_classes_bar extends ($.$mol_view_tree2_to_js_test_ex_simple_two_classes_foo) {
		str(){
			return "some2";
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_simple_factory_props_bar) = class $mol_view_tree2_to_js_test_ex_simple_factory_props_bar extends ($.$mol_object) {
		sub(){
			return [];
		}
		loc(){
			return "v2";
		}
		deep(){
			return {"loc": (this.$.$mol_locale.text("$mol_view_tree2_to_js_test_ex_simple_factory_props_bar_deep_loc"))};
		}
		some(){
			return false;
		}
	};
	($.$mol_view_tree2_to_js_test_ex_simple_factory_props_foo) = class $mol_view_tree2_to_js_test_ex_simple_factory_props_foo extends ($.$mol_object) {
		button(){
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_simple_factory_props_bar();
			(obj.some) = () => (true);
			(obj.loc) = () => ((this.$.$mol_locale.text("$mol_view_tree2_to_js_test_ex_simple_factory_props_foo_button_loc")));
			(obj.deep) = () => ({"loc": (this.$.$mol_locale.text("$mol_view_tree2_to_js_test_ex_simple_factory_props_foo_button_deep_loc"))});
			(obj.sub) = () => ([1]);
			return obj;
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_simple_factory_props_foo.prototype), "button"));


;
	($.$mol_view_tree2_to_js_test_ex_simple_default_indexed_foo) = class $mol_view_tree2_to_js_test_ex_simple_default_indexed_foo extends ($.$mol_object) {
		a_b(id, next){
			if(next !== undefined) return next;
			return 0;
		}
		legacy(id, next){
			if(next !== undefined) return next;
			return 0;
		}
	};
	($mol_mem_key(($.$mol_view_tree2_to_js_test_ex_simple_default_indexed_foo.prototype), "a_b"));
	($mol_mem_key(($.$mol_view_tree2_to_js_test_ex_simple_default_indexed_foo.prototype), "legacy"));


;
	($.$mol_view_tree2_to_js_test_ex_structural_complex_key_foo) = class $mol_view_tree2_to_js_test_ex_structural_complex_key_foo extends ($.$mol_object) {
		dictionary(){
			return {
				"raw data key": "1", 
				"key2": "2", 
				"key3": "3"
			};
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_array_constructor_tuple_foo) = class $mol_view_tree2_to_js_test_ex_array_constructor_tuple_foo extends ($.$mol_object) {
		text(){
			return "123";
		}
		text_blob(next){
			if(next !== undefined) return next;
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_klass_tuple([(this.text())], {"type": "text/plain"});
			return obj;
		}
		blobs(){
			return [(this.text_blob())];
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_array_constructor_tuple_foo.prototype), "text_blob"));


;
	($.$mol_view_tree2_to_js_test_ex_left_second_level_index_bar) = class $mol_view_tree2_to_js_test_ex_left_second_level_index_bar extends ($.$mol_object) {
		localized(){
			return "";
		}
	};
	($.$mol_view_tree2_to_js_test_ex_left_second_level_index_foo) = class $mol_view_tree2_to_js_test_ex_left_second_level_index_foo extends ($.$mol_object) {
		some(id, next){
			if(next !== undefined) return next;
			return (this.$.$mol_locale.text("$mol_view_tree2_to_js_test_ex_left_second_level_index_foo_some"));
		}
		owner(id, next){
			if(next !== undefined) return next;
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_left_second_level_index_bar();
			(obj.localized) = () => ((this.some(id)));
			return obj;
		}
		cls(id){
			return (this.owner(id));
		}
	};
	($mol_mem_key(($.$mol_view_tree2_to_js_test_ex_left_second_level_index_foo.prototype), "some"));
	($mol_mem_key(($.$mol_view_tree2_to_js_test_ex_left_second_level_index_foo.prototype), "owner"));


;
	($.$mol_view_tree2_to_js_test_ex_structural_quoted_props_foo) = class $mol_view_tree2_to_js_test_ex_structural_quoted_props_foo extends ($.$mol_object) {
		bar(){
			return {"a$": 1, "b-t": {}};
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_structural_spread_other_foo) = class $mol_view_tree2_to_js_test_ex_structural_spread_other_foo extends ($.$mol_object) {
		test(){
			return {"aaa": 123};
		}
		field(){
			return {"bbb": 321, ...(this.test())};
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_array_of_array_or_object_foo) = class $mol_view_tree2_to_js_test_ex_array_of_array_or_object_foo extends ($.$mol_object) {
		complex(){
			return [
				"1", 
				[true], 
				["1", 21], 
				{"a": 1, "str": "some"}
			];
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_bidi_localized_in_object_foo) = class $mol_view_tree2_to_js_test_ex_bidi_localized_in_object_foo extends ($.$mol_object) {
		outer(next){
			if(next !== undefined) return next;
			return (this.$.$mol_locale.text("$mol_view_tree2_to_js_test_ex_bidi_localized_in_object_foo_outer"));
		}
		obj(){
			return {"loc": (next) => (this.outer(next))};
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_bidi_localized_in_object_foo.prototype), "outer"));


;
	($.$mol_view_tree2_to_js_test_ex_bidi_with_default_object_foo) = class $mol_view_tree2_to_js_test_ex_bidi_with_default_object_foo extends ($.$mol_object) {
		owner(next){
			if(next !== undefined) return next;
			const obj = new this.$.$mol_object();
			return obj;
		}
		class(next){
			return (this.owner(next));
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_bidi_with_default_object_foo.prototype), "owner"));


;
	($.$mol_view_tree2_to_js_test_ex_left_in_array_and_object_bar) = class $mol_view_tree2_to_js_test_ex_left_in_array_and_object_bar extends ($.$mol_object) {
		rows(){
			return [];
		}
	};
	($.$mol_view_tree2_to_js_test_ex_left_in_array_and_object_foo) = class $mol_view_tree2_to_js_test_ex_left_in_array_and_object_foo extends ($.$mol_object) {
		content(){
			return [];
		}
		Obj(){
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_left_in_array_and_object_bar();
			(obj.rows) = () => ((this.content()));
			return obj;
		}
		obj(){
			return {"prop": (this.Obj())};
		}
		arr(){
			return [(this.Obj())];
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_left_in_array_and_object_foo.prototype), "Obj"));


;
	($.$mol_view_tree2_to_js_test_ex_bidi_indexed_second_level_bar) = class $mol_view_tree2_to_js_test_ex_bidi_indexed_second_level_bar extends ($.$mol_object) {
		expanded(){
			return "";
		}
	};
	($.$mol_view_tree2_to_js_test_ex_bidi_indexed_second_level_foo) = class $mol_view_tree2_to_js_test_ex_bidi_indexed_second_level_foo extends ($.$mol_object) {
		owner(id, next){
			if(next !== undefined) return next;
			return "w";
		}
		indexed(id, next){
			if(next !== undefined) return next;
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_bidi_indexed_second_level_bar();
			(obj.expanded) = (next) => ((this.owner(id, next)));
			return obj;
		}
	};
	($mol_mem_key(($.$mol_view_tree2_to_js_test_ex_bidi_indexed_second_level_foo.prototype), "owner"));
	($mol_mem_key(($.$mol_view_tree2_to_js_test_ex_bidi_indexed_second_level_foo.prototype), "indexed"));


;
	($.$mol_view_tree2_to_js_test_ex_array_spread_other_bar) = class $mol_view_tree2_to_js_test_ex_array_spread_other_bar extends ($.$mol_object) {
		sup(){
			return ["v1"];
		}
		arr(){
			return ["v2", ...(this.sup())];
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_simple_factory_inheritance_bar) = class $mol_view_tree2_to_js_test_ex_simple_factory_inheritance_bar extends ($.$mol_object) {
		config(){
			return {"ips": ["127.0.0.1"]};
		}
	};
	($.$mol_view_tree2_to_js_test_ex_simple_factory_inheritance_foo) = class $mol_view_tree2_to_js_test_ex_simple_factory_inheritance_foo extends ($.$mol_object) {
		addon(){
			return ["1.1.1.1"];
		}
		Having(){
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_simple_factory_inheritance_bar();
			(obj.config) = () => ({"ips": [
				...(this.$.$mol_view_tree2_to_js_test_ex_simple_factory_inheritance_bar.prototype.config.call(obj).ips), 
				"0.0.0.0", 
				...(this.addon())
			]});
			return obj;
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_simple_factory_inheritance_foo.prototype), "Having"));


;
	($.$mol_view_tree2_to_js_test_ex_structural_with_inheritance_foo) = class $mol_view_tree2_to_js_test_ex_structural_with_inheritance_foo extends ($.$mol_object) {
		field(){
			return {"xxx": 123, "xxy": "test"};
		}
	};
	($.$mol_view_tree2_to_js_test_ex_structural_with_inheritance_bar) = class $mol_view_tree2_to_js_test_ex_structural_with_inheritance_bar extends ($.$mol_view_tree2_to_js_test_ex_structural_with_inheritance_foo) {
		field(){
			return {
				"yyy": 234, 
				...(super.field()), 
				"zzz": 345
			};
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_bidi_localized_default_value_foo) = class $mol_view_tree2_to_js_test_ex_bidi_localized_default_value_foo extends ($.$mol_object) {
		b(next){
			if(next !== undefined) return next;
			return (this.$.$mol_locale.text("$mol_view_tree2_to_js_test_ex_bidi_localized_default_value_foo_b"));
		}
		a(next){
			return (this.b(next));
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_bidi_localized_default_value_foo.prototype), "b"));


;
	($.$mol_view_tree2_to_js_test_ex_simple_mutable_and_read_only_foo) = class $mol_view_tree2_to_js_test_ex_simple_mutable_and_read_only_foo extends ($.$mol_object) {
		readonly(){
			return null;
		}
		mutable(next){
			if(next !== undefined) return next;
			return null;
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_simple_mutable_and_read_only_foo.prototype), "mutable"));


;
	($.$mol_view_tree2_to_js_test_ex_structural_localized_prop_value_foo) = class $mol_view_tree2_to_js_test_ex_structural_localized_prop_value_foo extends ($.$mol_object) {
		bar(){
			return {"loc": (this.$.$mol_locale.text("$mol_view_tree2_to_js_test_ex_structural_localized_prop_value_foo_bar_loc")), "baz": {"loc2": (this.$.$mol_locale.text("$mol_view_tree2_to_js_test_ex_structural_localized_prop_value_foo_bar_baz_loc2"))}};
		}
	};


;
	($.$mol_view_tree2_to_js_test_ex_left_with_separate_default_and_comment_bar) = class $mol_view_tree2_to_js_test_ex_left_with_separate_default_and_comment_bar extends ($.$mol_object) {
		rows(){
			return [];
		}
	};
	($.$mol_view_tree2_to_js_test_ex_left_with_separate_default_and_comment_foo) = class $mol_view_tree2_to_js_test_ex_left_with_separate_default_and_comment_foo extends ($.$mol_object) {
		content(){
			return 123;
		}
		Obj(){
			const obj = new this.$.$mol_view_tree2_to_js_test_ex_left_with_separate_default_and_comment_bar();
			(obj.rows) = () => ([(this.content())]);
			return obj;
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_left_with_separate_default_and_comment_foo.prototype), "Obj"));


;
	($.$mol_view_tree2_to_js_test_ex_bidi_with_separate_default_in_right_part_foo) = class $mol_view_tree2_to_js_test_ex_bidi_with_separate_default_in_right_part_foo extends ($.$mol_object) {
		b(next){
			if(next !== undefined) return next;
			return false;
		}
		a(next){
			return (this.b(next));
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_bidi_with_separate_default_in_right_part_foo.prototype), "b"));


;
	($.$mol_view_tree2_to_js_test_ex_bidi_doubing_right_part_with_same_default_foo) = class $mol_view_tree2_to_js_test_ex_bidi_doubing_right_part_with_same_default_foo extends ($.$mol_object) {
		b(next){
			if(next !== undefined) return next;
			return false;
		}
		a(next){
			return (this.b(next));
		}
		c(next){
			return (this.b(next));
		}
	};
	($mol_mem(($.$mol_view_tree2_to_js_test_ex_bidi_doubing_right_part_with_same_default_foo.prototype), "b"));


;
"use strict";
var $;
(function ($) {
    class $mol_view_tree2_to_js_test_ex_klass_tuple extends $mol_object {
        tuple;
        some;
        constructor(tuple = [], some) {
            super();
            this.tuple = tuple;
            this.some = some;
        }
    }
    $.$mol_view_tree2_to_js_test_ex_klass_tuple = $mol_view_tree2_to_js_test_ex_klass_tuple;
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


;
"use strict";


;
"use strict";


;
"use strict";
var $;
(function ($) {
    class $mol_view_tree2_to_js_test_ex_right_hierarchy_bar extends $mol_object {
        title(next) {
            return 123 + (next ?? 0);
        }
        id() {
            return 0;
        }
        domain(id) {
            return {
                user() {
                    return {
                        id() {
                            return 1 + id;
                        }
                    };
                }
            };
        }
    }
    __decorate([
        $mol_mem
    ], $mol_view_tree2_to_js_test_ex_right_hierarchy_bar.prototype, "title", null);
    __decorate([
        $mol_mem_key
    ], $mol_view_tree2_to_js_test_ex_right_hierarchy_bar.prototype, "domain", null);
    $.$mol_view_tree2_to_js_test_ex_right_hierarchy_bar = $mol_view_tree2_to_js_test_ex_right_hierarchy_bar;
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
(function ($_1) {
    const str2js = (function (data, url) {
        const tree = this.$mol_tree2_from_string(data, url);
        const js_tree = this.$mol_view_tree2_to_js(tree);
        const js_text = this.$mol_tree2_js_to_text(js_tree);
        const js_str = this.$mol_tree2_text_to_string_mapped_js(js_text);
        return js_str;
    }).bind($);
    function $mol_view_tree2_to_js_test_run(tree) {
        class $mol_view_mock extends $mol_object {
        }
        const $ = { $mol_object: $mol_view_mock };
        $mol_view_mock[$mol_ambient_ref] = $;
        const src_uri = `.view.tree`;
        const js = str2js(tree, src_uri);
        eval(js);
        return $;
    }
    $_1.$mol_view_tree2_to_js_test_run = $mol_view_tree2_to_js_test_run;
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'Bidi bind fallback'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_fallback_foo;
            const foo = _foo.make({});
            $mol_assert_equal(foo.bar1(), foo.bar2(), 1);
            $mol_assert_equal(foo.bar2(2), foo.bar1(), 2);
            $mol_assert_equal(foo.bar1(1), foo.bar1(), 1);
            $mol_assert_equal(foo.bar1(1), foo.bar2(), 1);
            $mol_assert_equal(foo.bar2(3), foo.bar2(), foo.bar1(), 3);
        },
        'Bidi bind legacy value'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_legacy_value_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.a(), foo.b(), 1);
            $mol_assert_like(foo.b(2), foo.a(), 2);
        },
        'Bidi bind in dictionary'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_in_dictionary_foo;
            $mol_assert_like(_foo.make({ $ }).event().click({}), {});
        },
        'Bidi bind chaining'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_chaining_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.c(), foo.b(), foo.a());
        },
        'Bidi bind indexed'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_indexed_foo;
            const foo = _foo.make({ $ });
            foo.owner(1, 'a');
            foo.owner(2, 'b'),
                $mol_assert_like(foo.owner(1), foo.indexed(1), 'a');
            $mol_assert_like(foo.owner(1, 'a2'), foo.indexed(1), 'a2');
            $mol_assert_like(foo.owner(2), foo.indexed(2), 'b');
        },
        'Bidi bind indexed second level'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_indexed_second_level_foo;
            const _bar = $mol_view_tree2_to_js_test_ex_bidi_indexed_second_level_bar;
            _foo.$.$mol_view_tree2_to_js_test_ex_bidi_indexed_second_level_bar = _bar;
            const foo = _foo.make({ $ });
            foo.owner(1, 'a');
            foo.owner(2, 'b');
            $mol_assert_like(foo.owner(1), foo.indexed(1).expanded(), 'a');
            $mol_assert_like(foo.owner(2), foo.indexed(2).expanded(), 'b');
        },
        'Bidi bind doubing right part with same default'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_doubing_right_part_with_same_default_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.b(), foo.c(), foo.a(), false);
        },
        'Bidi bind with separate default in right part'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_with_separate_default_in_right_part_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.b(), foo.a());
        },
        'Bidi bind index from outer scope throws error'($) {
            $mol_assert_fail(() => {
                $mol_view_tree2_to_js_test_run(`
					Foo $mol_view
						a!? $mol_view
							expanded? <=> cell_test_expanded!? null
				`);
            }, `Required prop like some*? at \`.view.tree#4:22/20\`
<=>
.view.tree#4:18/3
expanded?
.view.tree#4:8/9
$mol_view
.view.tree#3:11/9
a!?
.view.tree#3:7/3`);
        },
        'Bidi bind with default object'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_with_default_object_foo;
            const foo = _foo.make({ $ });
            const view = new $mol_object;
            foo.owner(view);
            $mol_assert_like(foo.owner(), foo.class(), view);
        },
        'Bidi bind localized default value'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_localized_default_value_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.b(), foo.a(), `$mol_view_tree2_to_js_test_ex_bidi_localized_default_value_foo_b`);
        },
        'Bidi bind localized in object'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_bidi_localized_in_object_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.obj().loc(), foo.outer(), `$mol_view_tree2_to_js_test_ex_bidi_localized_in_object_foo_outer`);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'Left bind read only'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_left_read_only_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.bar1(), 
            // @ts-ignore
            foo.bar1(2), foo.bar1(), foo.bar2(), 1);
            $mol_assert_like(foo.bar2(2), foo.bar1(), 2);
        },
        'Left bind second level index'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_left_second_level_index_foo;
            const foo = _foo.make({ $ });
            $mol_assert_ok(foo.owner(1) instanceof $mol_object);
            $mol_assert_like(foo.some(1), foo.some(1), `$mol_view_tree2_to_js_test_ex_left_second_level_index_foo_some`);
            $mol_assert_equal(foo.owner(1), foo.cls(1));
            $mol_assert_equal(foo.owner(1).localized(), foo.some(1));
            $mol_assert_equal(foo.cls(2), foo.owner(2));
        },
        'Left bind in array and object'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_left_in_array_and_object_foo;
            const foo = _foo.make({ $ });
            $mol_assert_equal(foo.obj().prop, foo.arr()[0], foo.Obj());
        },
        'Left bind with separate default and comment'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_left_with_separate_default_and_comment_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.Obj().rows(), [123]);
        },
        'Left bind chaining'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_left_chaining_foo;
            const foo = _foo.make({ $ });
            $mol_assert_equal(foo.d(), foo.c(), foo.b(), foo.a(), 0);
            $mol_assert_equal(foo.d(1), foo.c(), foo.b(), foo.a(), 1);
            $mol_assert_equal(
            // @ts-ignore
            foo.a(2), 
            // @ts-ignore
            foo.b(2), foo.c(), foo.d(), 1);
            $mol_assert_equal(foo.c(2), foo.b(), foo.a(), 2);
            $mol_assert_equal(foo.d(1), 1);
            $mol_assert_equal(foo.d(3), foo.c(), foo.b(), foo.a(), 3);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'Array boolean'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_array_boolean_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.bar(), [false, true]);
        },
        'Array number'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_array_number_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.bar(), [
                Number.NaN,
                Number.NEGATIVE_INFINITY,
                Number.POSITIVE_INFINITY,
                0,
            ]);
        },
        'Array with types'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_array_with_types_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.arr(), []);
        },
        'Array of array or object'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_array_of_array_or_object_foo;
            const foo = _foo.make({ $ });
            // type a1 = $mol_type_assert<
            // 	ReturnType<typeof foo.complex>,
            // 	readonly (readonly(number | string)[] | Record<string, number | string>)[]
            // >
            $mol_assert_like(foo.complex(), ['1', [true], ['1', 21], { a: 1, str: 'some' }]);
        },
        'Array inheritance'($) {
            const _bar = $mol_view_tree2_to_js_test_ex_array_inheritance_bar;
            $mol_assert_like(_bar.make({ $ }).arr(), ['v3', 'v1', 'v4']);
        },
        'Array spread other'($) {
            const _bar = $mol_view_tree2_to_js_test_ex_array_spread_other_bar;
            const bar = _bar.make({ $ });
            $mol_assert_like(bar.arr(), ['v2', 'v1']);
            $mol_assert_like(bar.arr()[1], bar.sup()[0]);
        },
        'Array slot'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_array_slot_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.foot(), [1, true, 'foot1', 2, 3, 'ins1', 1, 'ins2', 'foot2']);
        },
        'Array indexed'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_array_indexed_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.tags(1), ['t1', 't2']);
            $mol_assert_like(foo.slot(1), ['t2']);
        },
        'Array union'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_array_union_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.bar(), ['a', 'c', 'b']);
        },
        'Array constructor tuple'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_array_constructor_tuple_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.text_blob().tuple, ['123']);
            $mol_assert_like(foo.blobs(), [
                foo.text_blob(),
            ]);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'Right bind read only'($) {
            const _bar = $mol_view_tree2_to_js_test_ex_right_read_only_bar;
            const bar = _bar.make({ $: _bar.$ });
            $mol_assert_like(bar.Obj().a(1), bar.b(1));
        },
        'Right bind in left bind'($) {
            const _bar = $mol_view_tree2_to_js_test_ex_right_in_left_bar;
            const bar = _bar.make({ $: _bar.$ });
            $mol_assert_like(bar.foo(), bar.Cls());
            $mol_assert_like(bar.foo().a(), bar.Cls().a(), bar.b());
        },
        'Right bind indexed'($) {
            const _bar = $mol_view_tree2_to_js_test_ex_right_indexed_bar;
            const bar = _bar.make({ $: _bar.$ });
            $mol_assert_equal(bar.Cls(1).a(), bar.b(1));
            $mol_assert_like(bar.b(1), { some: 123 });
            $mol_assert_equal(bar.Cls(1).a() === bar.b(2), false);
        },
        'Right hierarchy'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_right_hierarchy_foo;
            const foo = _foo.make({ $: _foo.$ });
            $mol_assert_like(foo.prj_user_id(1), 2);
        },
        'Right mixed args'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_right_hierarchy_foo;
            const foo = _foo.make({ $: _foo.$ });
            foo.indexed_id = id => id + 25;
            $mol_assert_like(foo.indexed_title(1), 123);
            $mol_assert_like(foo.Indexed(0).id(), 25);
            $mol_assert_like(foo.Indexed(1).id(), 26);
            $mol_assert_like(foo.indexed_title(0, 2), 125);
        }
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'simple empty class'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_simple_empty_class_foo;
            $mol_assert_ok(_foo.make({ $ }) instanceof _foo);
        },
        'simple mutable and read only channels'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_simple_mutable_and_read_only_foo;
            const foo = _foo.make({ $ });
            $mol_assert_equal(foo.readonly(), 
            // @ts-ignore
            foo.readonly(1), foo.readonly(), null);
            $mol_assert_equal(foo.mutable(), null);
            $mol_assert_equal(foo.mutable(2), foo.mutable(), 2);
        },
        'simple string channel'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_simple_string_foo;
            $mol_assert_equal(_foo.make({ $ }).hardcoded(), 'First\nSecond');
            $mol_assert_equal(_foo.make({ $ }).localized(), `$mol_view_tree2_to_js_test_ex_simple_string_foo_localized`);
        },
        'simple default indexed channel'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_simple_default_indexed_foo;
            const foo = _foo.make({ $ });
            $mol_assert_equal(foo.a_b(0, 1), foo.a_b(0), 1);
            $mol_assert_equal(foo.legacy(0, 1), foo.legacy(0), 1);
        },
        'simple throw if cyrillic name'($) {
            $mol_assert_fail(() => {
                $mol_view_tree2_to_js_test_run(`
					Foo $mol_object
						sub / <= Чlose_icon $mol_object
				`);
            }, `Required prop like some*? at \`.view.tree#3:16/10\`
<=
.view.tree#3:13/2
/
.view.tree#3:11/1
sub
.view.tree#3:7/3`);
        },
        'simple empty legacy indexed channel throws error'($) {
            $mol_assert_fail(() => {
                $mol_view_tree2_to_js_test_run(`
					Foo $mol_object
						a!? null
				`);
            }, 'Required prop like some*? at `.view.tree#3:7/3`');
            $mol_assert_fail(() => {
                $mol_view_tree2_to_js_test_run(`
					Foo $mol_object
						b! 1
				`);
            }, 'Required prop like some*? at `.view.tree#3:7/2`');
        },
        'simple throw if unnamed sub component in override'($) {
            $mol_assert_fail(() => {
                $mol_view_tree2_to_js_test_run(`
					Foo $mol_object
						Bar $mol_object
							baz $mol_object
				`);
            }, `Sub component must be named at \`.view.tree#4:12/11\`, use \`baz\` <= Name \`$mol_object\`
$mol_object
.view.tree#3:11/11 at .view.tree#3:7/3`);
        },
        'simple two classes'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_simple_two_classes_foo;
            const _bar = $mol_view_tree2_to_js_test_ex_simple_two_classes_bar;
            const a = _foo.make({ $ });
            const b = _bar.make({ $ });
            $mol_assert_ok(b instanceof _foo);
            $mol_assert_ok(b instanceof _bar);
            $mol_assert_equal(a.str(), 'some');
            $mol_assert_equal(b.str(), 'some2');
        },
        'simple commented node'($) {
            const { Foo } = $mol_view_tree2_to_js_test_run(`
				- Foo $mol_object
					a!? $mol_object
						expanded <=> cell_test_expanded!? null
			`);
            $mol_assert_ok(Foo === undefined);
        },
        'simple factory props'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_simple_factory_props_foo;
            const foo = _foo.make({ $ });
            $mol_assert_ok(typeof foo.button().sub === 'function');
            $mol_assert_ok(typeof foo.button().some === 'function');
            $mol_assert_equal(foo.button().loc(), `$mol_view_tree2_to_js_test_ex_simple_factory_props_foo_button_loc`);
            $mol_assert_equal(foo.button().deep().loc, `$mol_view_tree2_to_js_test_ex_simple_factory_props_foo_button_deep_loc`);
            $mol_assert_equal(foo.button().sub()[0], 1);
        },
        'simple factory inheritance'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_simple_factory_inheritance_foo;
            const foo = _foo.make({ $ });
            $mol_assert_equal(foo.Having().config(), { ips: ['127.0.0.1', '0.0.0.0', '1.1.1.1'] });
        },
        'simple nan'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_simple_nan_foo;
            const foo = _foo.make({ $ });
            $mol_assert_equal(foo.a(), foo.b(), foo.c(), NaN);
            $mol_assert_equal(foo.d(), Infinity);
            $mol_assert_equal(foo.e(), -Infinity);
            $mol_assert_equal(foo.f(), Infinity);
        },
        'simple typed null'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_simple_typed_null_foo;
            const foo = _foo.make({ $ });
            $mol_assert_equal(foo.a(), null);
        },
        'extra char'($) {
            $mol_assert_fail(() => {
                $mol_view_tree2_to_js_test_run(`
					Foo $mol_object
						item_чount 50
				`);
            }, 'Required prop like some*? at `.view.tree#3:7/10`');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $mol_test({
        'Structural channel'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_structural_foo;
            $mol_assert_like(_foo.make({ $ }).bar(), {
                alpha: 1,
                beta: {},
                xxx: 2,
            });
        },
        'Structural dict'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_structural_dict_foo;
            $mol_assert_like(_foo.make({ $ }).bar(), {
                alpha: 1,
                beta: 'a',
            });
        },
        'Structural channel with inheritance'($) {
            const _bar = $mol_view_tree2_to_js_test_ex_structural_with_inheritance_bar;
            $mol_assert_like(_bar.make({ $ }).field(), {
                yyy: 234,
                xxx: 123,
                xxy: 'test',
                zzz: 345,
            });
        },
        'Structural channel spread other'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_structural_spread_other_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.field(), {
                bbb: 321,
                aaa: 123,
            });
        },
        'Structural channel localized prop value'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_structural_localized_prop_value_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.bar(), {
                'loc': `$mol_view_tree2_to_js_test_ex_structural_localized_prop_value_foo_bar_loc`,
                'baz': { 'loc2': `$mol_view_tree2_to_js_test_ex_structural_localized_prop_value_foo_bar_baz_loc2` }
            });
        },
        'Structural channel quoted props'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_structural_quoted_props_foo;
            $mol_assert_like(_foo.make({ $ }).bar(), {
                'a$': 1,
                'b-t': {},
            });
        },
        'Structural complex key'($) {
            const _foo = $mol_view_tree2_to_js_test_ex_structural_complex_key_foo;
            const foo = _foo.make({ $ });
            $mol_assert_like(foo.dictionary(), {
                'raw data key': '1',
                'key2': '2',
                'key3': '3'
            });
        }
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_button_inline, {
        samples: {
            'label': 'More',
            'colors': 'primary',
            'variant': 'ghost',
            'size': 's',
            'enabled': false,
            'interactive': false,
            'status': [],
        },
    });
    $mol_test({
        'button_inline: compact ghost preset'($) {
            const view = $eve_testing_make($eve_button_inline, $, { label: () => 'More' });
            $mol_assert_equal(view.variant(), 'ghost');
            $mol_assert_equal(view.colors(), 'primary');
            $mol_assert_equal(view.size(), 's');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    // Рендер в голом node падает: `$mol_state_arg.href()` даёт пустую базу и
    // `new URL( uri, '' )` бросает Invalid URL. Суит обязан рендерить, поэтому
    // даём ссылке резолвимую базу; семантика ниже — на настоящем классе с
    // `$eve_testing_state_arg_safe`.
    const klass = class extends $eve_menu_link {
        uri_native() {
            return new URL(this.uri() ?? '', 'http://localhost/');
        }
    };
    Object.defineProperty(klass, 'name', { value: '$eve_menu_link' });
    $eve_testing_props_suite(klass, {
        samples: {
            'colors': 'danger',
            'size': 'l',
            'selected': true,
        },
    });
    $mol_test({
        'menu_link: surface colors map onto the link'($) {
            $eve_testing_state_arg_safe($, 'tab=home');
            const view = $eve_testing_make($eve_menu_link, $);
            $eve_testing_channel(view, 'colors')('primary');
            $eve_testing_channel(view, 'size')('l');
            $eve_testing_channel(view, 'selected')(true);
            const node = $eve_testing_dom(view);
            $mol_assert_equal(node.getAttribute('eve_menu_link_color'), 'primary');
            $mol_assert_equal(node.getAttribute('eve_menu_link_size'), 'l');
            $mol_assert_equal(node.getAttribute('eve_selected'), 'true');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    class $eve_checkbox_test extends $eve_checkbox {
        log = [];
        event_click(next) {
            if (!next)
                return super.event_click(next);
            this.log.push(next);
            return super.event_click(next);
        }
    }
    function checkbox_make($) {
        const view = new $eve_checkbox_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_checkbox, {
        samples: {
            'checked': true,
            'enabled': false,
        },
    });
    $eve_testing_conformance($eve_checkbox, {
        role: 'checkbox',
        attr: {
            'role': 'checkbox',
            'aria-checked': 'false',
            'mol_check_checked': null,
            'disabled': null,
        },
        channels: {
            'checked': true,
            'disabled': true,
            'indeterminate': true,
            'click_toggle': false,
        },
    });
    $eve_testing_toggle({
        make: checkbox_make,
        disable: (view, on) => { view.disabled(on); },
        toggle: (view, event) => { view.event_click(event); },
        check: view => view.checked(),
        aria: view => view.aria_checked(),
        indeterminate: (view, on) => { view.indeterminate(on); },
    });
    $mol_test({
        'checkbox: variant mirrors checked state'($) {
            const view = checkbox_make($);
            $mol_assert_equal(view.variant(), 'outline');
            view.checked(true);
            $mol_assert_equal(view.variant(), 'solid');
        },
        'checkbox: indeterminate wins over checked in aria'($) {
            const view = checkbox_make($);
            view.checked(true);
            view.indeterminate(true);
            $mol_assert_equal(view.aria_checked(), 'mixed');
        },
        'checkbox: click_toggle false keeps external control'($) {
            const view = checkbox_make($);
            view.click_toggle(false);
            view.event_click($eve_testing_click_event());
            $mol_assert_equal(view.checked(), false);
        },
        'checkbox: disabled click reverts default without toggle'($) {
            const view = checkbox_make($);
            view.disabled(true);
            const event = $eve_testing_click_event();
            view.event_click(event);
            $mol_assert_equal(event.defaultPrevented, true);
            $mol_assert_equal(view.checked(), false);
        },
        'checkbox: click consumes event default'($) {
            const view = checkbox_make($);
            const event = $eve_testing_click_event();
            view.event_click(event);
            $mol_assert_equal(event.defaultPrevented, true);
            $mol_assert_equal(view.checked(), true);
        },
        'checkbox: already handled event is ignored'($) {
            const view = checkbox_make($);
            const event = $eve_testing_click_event();
            event.preventDefault();
            view.event_click(event);
            $mol_assert_equal(view.checked(), false);
        },
        'checkbox: dom reflects checked state'($) {
            const view = checkbox_make($);
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'mol_check_checked'), null);
            $mol_assert_equal($eve_testing_attr(view, 'aria-checked'), 'false');
            view.checked(true);
            view.dom_tree();
            $mol_assert_equal($eve_testing_attr(view, 'mol_check_checked'), 'true');
            $mol_assert_equal($eve_testing_attr(view, 'aria-checked'), 'true');
        },
        'checkbox: icon check slot is rendered'($) {
            const view = checkbox_make($);
            $mol_assert_equal(view.sub().length, 1);
            $mol_assert_equal(view.Icon() instanceof $mol_icon_check, true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    class $eve_checkbox_labelled_test extends $eve_checkbox_labelled {
        label_text = '';
        label() {
            return this.label_text;
        }
    }
    function labelled_make($) {
        const view = new $eve_checkbox_labelled_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_checkbox_labelled, {
        samples: {
            'label': 'Buy milk',
            'checked': true,
            'size': 's',
        },
    });
    $eve_testing_toggle({
        make: labelled_make,
        disable: (view, on) => { view.disabled(on); },
        toggle: (view, event) => { view.Checkbox().event_click(event); },
        check: view => view.checked(),
        aria: view => view.Checkbox().aria_checked(),
        indeterminate: (view, on) => { view.indeterminate(on); },
    });
    $mol_test({
        'checkbox labelled: label slot feeds the text slot'($) {
            const view = labelled_make($);
            view.label_text = 'Buy milk';
            $mol_assert_equal(view.Label().content(), 'Buy milk');
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_dom(view).nodeName.toLowerCase(), 'label');
        },
        'checkbox labelled: checkbox mirrors the row channels'($) {
            const view = labelled_make($);
            view.checked(true);
            view.indeterminate(true);
            $mol_assert_equal(view.Checkbox().checked(), true);
            $mol_assert_equal(view.Checkbox().aria_checked(), 'mixed');
        },
        'checkbox labelled: disabled row click is canceled'($) {
            const view = labelled_make($);
            view.disabled(true);
            const event = $eve_testing_click_event();
            view.click(event);
            $mol_assert_equal(event.defaultPrevented, true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    // Ключевые слоты реестра `option_*( id )` без ключа не читаются
    // ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом.
    $eve_testing_props_suite($eve_selection_multiple, {
        handlers: [
            'option_activatable',
            'option_aria_disabled',
            'option_click',
            'option_disabled',
            'option_dom_id',
            'option_index',
            'option_indeterminate',
            'option_key',
            'option_label',
            'option_navigable',
            'option_row',
            'option_selected',
            'option_typeahead',
            'option_value',
        ],
        samples: {
            'option_activatable': 'probe',
            'option_aria_disabled': 'probe',
            'option_click': 'probe',
            'option_disabled': 'probe',
            'option_dom_id': 'probe',
            'option_index': 'probe',
            'option_indeterminate': 'probe',
            'option_key': 'probe',
            'option_label': 'probe',
            'option_navigable': 'probe',
            'option_row': 'probe',
            'option_selected': 'probe',
            'option_typeahead': 'probe',
            'option_value': 'probe',
            'selected': ['x'],
            'options': { x: 'X', y: 'Y' },
        },
    });
    $mol_test({
        'eve_selection_multiple toggles members'($) {
            class App extends $eve_selection_multiple {
                options() {
                    return { x: 'X', y: 'Y' };
                }
            }
            const g = new App();
            g.$ = $;
            const ev = new Event('click');
            $mol_assert_equal(g.option_selected('x'), false);
            $mol_assert_equal(g.option_selected('y'), false);
            g.option_click('x', ev);
            $mol_assert_equal(g.option_selected('x'), true);
            $mol_assert_equal(g.option_selected('y'), false);
            g.option_click('x', ev);
            $mol_assert_equal(g.option_selected('x'), false);
            g.option_click('x', ev);
            g.option_click('y', ev);
            $mol_assert_equal(g.option_selected('x'), true);
            $mol_assert_equal(g.option_selected('y'), true);
        },
        'selection_multiple: disabled options are skipped'($) {
            class App extends $eve_selection_multiple {
                options() {
                    return { x: 'X', y: 'Y' };
                }
                option_disabled(id) {
                    return id === 'x';
                }
            }
            const g = new App();
            g.$ = $;
            g.option_click('x', new Event('click'));
            $mol_assert_equal(g.option_selected('x'), false);
            g.option_click('y', new Event('click'));
            $mol_assert_equal(g.option_selected('y'), true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    class $eve_checkbox_group_labelled_test extends $eve_checkbox_group_labelled {
        label_text = '';
        label() {
            return this.label_text;
        }
    }
    function labelled_make($) {
        const view = new $eve_checkbox_group_labelled_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_checkbox_group_labelled, {
        samples: {
            'label': 'Toggle me',
            'checked': true,
            'size': 's',
        },
    });
    // `$eve_testing_toggle` тут не уместен: строка группы сознательно не переключает
    // себя сама (`click_toggle? false`) — клик делегируется диспетчеру `option_click`,
    // выбор двигает группа (см. checkbox/group/group.test.ts).
    $mol_test({
        'checkbox group labelled: click delegates to the option_click dispatcher'($) {
            const view = labelled_make($);
            const event = $eve_testing_click_event();
            view.Checkbox().event_click(event);
            $mol_assert_equal($eve_testing_channel(view, 'option_click')(), event);
            $mol_assert_equal(view.checked(), false);
        },
        'checkbox group labelled: label slot feeds the text slot'($) {
            const view = labelled_make($);
            view.label_text = 'Banana';
            $mol_assert_equal(view.Label().content(), 'Banana');
        },
        'checkbox group labelled: checkbox mirrors the row channels'($) {
            const view = labelled_make($);
            view.checked(true);
            view.disabled(true);
            $mol_assert_equal(view.Checkbox().checked(), true);
            $mol_assert_equal(view.Checkbox().disabled(), true);
        },
        'checkbox group labelled: disabled row click is canceled'($) {
            const view = labelled_make($);
            view.disabled(true);
            const event = $eve_testing_click_event();
            view.click(event);
            $mol_assert_equal(event.defaultPrevented, true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    class $eve_checkbox_group_test extends $eve_checkbox_group {
        options() {
            return { a: 'Apple', b: 'Banana' };
        }
        option_indeterminate(id) {
            return id === 'a';
        }
        option_disabled(id) {
            return id === 'b';
        }
    }
    function group_make($) {
        const view = new $eve_checkbox_group_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_checkbox_group, {
        samples: {
            'group_aria_label': 'Toppings',
            'selected': ['a'],
            'options': { a: 'Apple' },
            'option_activatable': 'probe',
            'option_disabled': 'probe',
            'option_dom_id': 'probe',
            'option_index': 'probe',
            'option_indeterminate': 'probe',
            'option_label': 'probe',
            'option_navigable': 'probe',
            'option_row': 'probe',
            'option_selected': 'probe',
            'option_typeahead': 'probe',
            'option_value': 'probe',
        },
        // Ключевые слоты реестра (`option_*( id )` — $mol_mem_key требует ключ):
        // гоняются как диспетчеры пункта с probe-ключом.
        handlers: [
            'option_activatable',
            'option_disabled',
            'option_dom_id',
            'option_index',
            'option_indeterminate',
            'option_label',
            'option_navigable',
            'option_row',
            'option_selected',
            'option_typeahead',
            'option_value',
        ],
    });
    $eve_testing_conformance($eve_checkbox_group, {
        role: 'group',
        attr: {
            'role': 'group',
            'aria-label': 'Options',
        },
        channels: {
            'selected': ['a'],
        },
    });
    $mol_test({
        'checkbox group: options are rendered from the registry'($) {
            const view = group_make($);
            $mol_assert_equal(view.option_ids().join(), 'a,b');
            $mol_assert_equal(view.Options().length, 2);
            $mol_assert_equal(view.Option('a').label(), 'Apple');
            $mol_assert_equal(view.Option('b').label(), 'Banana');
        },
        'checkbox group: option click toggles membership in selected'($) {
            const view = group_make($);
            view.option_click('a', $eve_testing_click_event());
            $mol_assert_equal($eve_testing_channel(view, 'selected')().join(), 'a');
            view.option_click('a', $eve_testing_click_event());
            $mol_assert_equal($eve_testing_channel(view, 'selected')().join(), '');
        },
        'checkbox group: disabled option click is ignored'($) {
            const view = group_make($);
            view.option_click('b', $eve_testing_click_event());
            $mol_assert_equal($eve_testing_channel(view, 'selected')().join(), '');
        },
        'checkbox group: mixed and disabled flow into option checkboxes'($) {
            const view = group_make($);
            $mol_assert_equal(view.Option('a').indeterminate(), true);
            $mol_assert_equal(view.Option('a').Checkbox().aria_checked(), 'mixed');
            $mol_assert_equal(view.Option('b').disabled(), true);
        },
        'checkbox group: aria label is settable data'($) {
            const view = group_make($);
            view.group_aria_label('Toppings');
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'aria-label'), 'Toppings');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    class $eve_radio_test extends $eve_radio {
        name_text = '';
        value_text = '';
        name() {
            return this.name_text;
        }
        value() {
            return this.value_text;
        }
    }
    function radio_make($) {
        const view = new $eve_radio_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_radio, {
        samples: {
            'name': 'lang',
            'value': 'en',
            'checked': true,
        },
    });
    $eve_testing_conformance($eve_radio, {
        role: 'radio',
        attr: {
            'role': 'radio',
            'aria-checked': 'false',
            'mol_check_checked': null,
            'disabled': null,
        },
        channels: {
            'checked': true,
            'disabled': true,
        },
    });
    $mol_test({
        'radio: click selects the option'($) {
            const view = radio_make($);
            const event = $eve_testing_click_event();
            view.event_click(event);
            $mol_assert_equal(view.checked(), true);
            $mol_assert_equal(event.defaultPrevented, true);
        },
        'radio: click never unchecks the option'($) {
            const view = radio_make($);
            view.event_click($eve_testing_click_event());
            view.event_click($eve_testing_click_event());
            $mol_assert_equal(view.checked(), true);
            $mol_assert_equal(view.aria_checked(), 'true');
        },
        'radio: disabled click is canceled and ignored'($) {
            const view = radio_make($);
            view.disabled(true);
            const event = $eve_testing_click_event();
            view.event_click(event);
            $mol_assert_equal(event.defaultPrevented, true);
            $mol_assert_equal(view.checked(), false);
        },
        'radio: variant mirrors checked state'($) {
            const view = radio_make($);
            $mol_assert_equal(view.variant(), 'outline');
            view.checked(true);
            $mol_assert_equal(view.variant(), 'solid');
        },
        'radio: name and value feed the native input'($) {
            const view = radio_make($);
            view.name_text = 'lang';
            view.value_text = 'en';
            const node = view.Input().dom_tree();
            $mol_assert_equal(node.getAttribute('type'), 'radio');
            $mol_assert_equal(node.getAttribute('name'), 'lang');
            $mol_assert_equal(node.getAttribute('value'), 'en');
            $mol_assert_equal(node.id, view.dom_id());
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    class $eve_radio_labelled_test extends $eve_radio_labelled {
        name_text = '';
        value_text = '';
        label_text = '';
        name() {
            return this.name_text;
        }
        value() {
            return this.value_text;
        }
        label() {
            return this.label_text;
        }
    }
    function labelled_make($) {
        const view = new $eve_radio_labelled_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_radio_labelled, {
        samples: {
            'label': 'English',
            'name': 'lang',
            'value': 'en',
            'checked': true,
        },
    });
    $mol_test({
        'radio labelled: label is linked to the radio input'($) {
            const view = labelled_make($);
            $eve_testing_dom(view);
            $mol_assert_equal(view.radio_id(), view.Radio().Input().dom_node().id);
            $mol_assert_equal($eve_testing_attr(view, 'for'), view.radio_id());
        },
        'radio labelled: label slot feeds the text slot'($) {
            const view = labelled_make($);
            view.label_text = 'English';
            $mol_assert_equal(view.Label().content(), 'English');
        },
        'radio labelled: checked and disabled mirror into the radio'($) {
            const view = labelled_make($);
            view.name_text = 'lang';
            view.value_text = 'en';
            view.checked(true);
            view.disabled(true);
            $mol_assert_equal(view.Radio().checked(), true);
            $mol_assert_equal(view.Radio().disabled(), true);
            $mol_assert_equal(view.Radio().value(), 'en');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    class $eve_radio_group_test extends $eve_radio_group {
        options() {
            return { a: 'Apple', b: 'Banana' };
        }
    }
    function group_make($) {
        const view = new $eve_radio_group_test();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_radio_group, {
        samples: {
            'group_name': 'lang',
            'value': 'a',
            'options': { a: 'Apple' },
            'char_of': 'a',
            'focus_option': 'probe',
            'nearest_id': [],
            'typeahead_push': 'a',
            'option_activatable': 'probe',
            'option_active': 'probe',
            'option_aria_disabled': 'probe',
            'option_disabled': 'probe',
            'option_dom_id': 'probe',
            'option_index': 'probe',
            'option_label': 'probe',
            'option_navigable': 'probe',
            'option_row': 'probe',
            'option_select': 'probe',
            'option_selected': 'probe',
            'option_tab_index': 'probe',
            'option_typeahead': 'probe',
            'option_value': 'probe',
        },
        // Ключевые слоты реестра (`option_*( id )` — $mol_mem_key требует ключ) и
        // probe-хелперы наследия `$eve_composite`: гоняются как диспетчеры пункта
        // с probe-ключом.
        handlers: [
            'char_of',
            'focus_option',
            'nearest_id',
            'typeahead_push',
            'option_activatable',
            'option_active',
            'option_aria_disabled',
            'option_disabled',
            'option_dom_id',
            'option_index',
            'option_label',
            'option_navigable',
            'option_row',
            'option_select',
            'option_selected',
            'option_tab_index',
            'option_typeahead',
            'option_value',
        ],
    });
    $eve_testing_conformance($eve_radio_group, {
        role: 'radiogroup',
        attr: {
            'role': 'radiogroup',
        },
        channels: {
            'value': 'b',
        },
    });
    $mol_test({
        'radio group: options are rendered from the registry'($) {
            const view = group_make($);
            $mol_assert_equal(view.option_ids().join(), 'a,b');
            $mol_assert_equal(view.Options().length, 2);
            $mol_assert_equal(view.Option('a').label(), 'Apple');
            $mol_assert_equal(view.Option('b').label(), 'Banana');
        },
        'radio group: option click selects the single value'($) {
            const view = group_make($);
            view.option_click('a', $eve_testing_click_event());
            $mol_assert_equal(view.value(), 'a');
            view.option_click('b', $eve_testing_click_event());
            $mol_assert_equal(view.value(), 'b');
        },
        'radio group: group name is bound to every option'($) {
            const view = group_make($);
            $eve_testing_channel(view, 'group_name')('lang');
            $mol_assert_equal(view.Option('a').Radio().name(), 'lang');
            $mol_assert_equal(view.Option('b').Radio().name(), 'lang');
        },
        'radio group: selected option is checked and mirror-less others stay off'($) {
            const view = group_make($);
            view.value('b');
            $mol_assert_equal(view.option_selected('b'), true);
            $mol_assert_equal(view.Option('b').checked(), true);
            $mol_assert_equal(view.Option('a').checked(), false);
        },
        'radio group: composite keyboard stays out of native radios'($) {
            const view = group_make($);
            const events = view.event();
            $mol_assert_equal(events['keydown'] ?? null, null);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function field_make($) {
        const view = new $eve_field();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_field, {
        samples: {
            'label': 'Name',
            'descr': 'Hint',
            'error': 'Boom',
            'error_visible': true,
            'required': true,
            'disabled': true,
        },
    });
    $eve_testing_props_suite($eve_field_body, {
        samples: {
            'colors': 'low',
            'variant': 'solid',
            'size': 'm',
        },
    });
    $eve_testing_props_suite($eve_field_contract);
    $eve_testing_props_suite($eve_field_descr);
    $eve_testing_props_suite($eve_field_error);
    $eve_testing_props_suite($eve_field_label);
    $eve_testing_conformance($eve_field, {
        attr: {
            'role': null,
        },
        channels: {
            'label': 'Name',
            'descr': 'Hint',
            'error': 'Boom',
            'error_visible': true,
            'required': true,
            'disabled': true,
        },
    });
    $eve_testing_field({
        make: field_make,
        label: view => view.Label(),
        control: view => view.control(),
        descr: view => view.Descr(),
        error: view => view.Error(),
        set_descr: (view, text) => { view.descr(text); },
        set_error: (view, text, visible) => {
            view.error(text);
            view.error_visible(visible);
        },
        set_required: (view, on) => { view.required(on); },
    });
    $mol_test({
        'field: describedby is absent without description and error'($) {
            const view = field_make($);
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view.control(), 'aria-describedby'), null);
        },
        'field: error text is rendered only when visible'($) {
            const view = field_make($);
            view.error('Boom');
            $eve_testing_dom(view);
            const node = view.Error().dom_node();
            $mol_assert_equal(node.textContent, '');
            view.error_visible(true);
            view.dom_tree();
            $mol_assert_equal(node.textContent, 'Boom');
        },
        'field: disabled mirrors to aria-disabled of the control'($) {
            const view = field_make($);
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view.control(), 'aria-disabled'), null);
            view.disabled(true);
            view.dom_tree();
            $mol_assert_equal($eve_testing_attr(view.control(), 'aria-disabled'), 'true');
        },
        'field: label text channel fills the label node'($) {
            const view = field_make($);
            view.label('E-mail');
            $eve_testing_dom(view);
            const node = view.Label().dom_node();
            $mol_assert_equal(node.textContent, 'E-mail');
            $mol_assert_equal(node.tagName.toLowerCase(), 'label');
            $mol_assert_equal(node.getAttribute('for'), view.control().dom_node().id);
        },
        'field: label part renders as a native label element'($) {
            const view = field_make($);
            $eve_testing_dom(view);
            const node = view.Label().dom_node();
            $mol_assert_equal(node.tagName.toLowerCase(), 'label');
            $mol_assert_equal(view.Label().dom_name(), 'label');
        },
        'field: body wraps the control through the contract ghost'($) {
            const view = field_make($);
            $eve_testing_dom(view);
            $mol_assert_equal(view.Body().dom_node().contains(view.control().dom_node()), true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function input_make($) {
        const view = new $eve_input();
        view.$ = $;
        return view;
    }
    function input_node(view) {
        return view.control().dom_node();
    }
    $eve_testing_props_suite($eve_input, {
        samples: {
            'value': 'Hello',
            'length_max': 5,
            'type': 'password',
            'label': 'Name',
            'descr': 'Hint',
            'error': 'Boom',
            'error_visible': true,
            'required': true,
        },
    });
    $eve_testing_conformance($eve_input, {
        channels: {
            'value': 'Hello',
            'hint': 'Email',
            'clearable': true,
            'readonly': true,
            'length_max': 5,
            'type': 'password',
        },
    });
    $eve_testing_field({
        make: input_make,
        label: view => view.Label(),
        control: view => view.control(),
        descr: view => view.Descr(),
        error: view => view.Error(),
        set_descr: (view, text) => { view.descr(text); },
        set_error: (view, text, visible) => {
            view.error(text);
            view.error_visible(visible);
        },
        set_required: (view, on) => { view.required(on); },
    });
    $mol_test({
        'input: value round trip reaches the dom'($) {
            const view = input_make($);
            $eve_testing_dom(view);
            $mol_assert_equal(input_node(view).value, '');
            view.value('Hi');
            view.dom_tree();
            $mol_assert_equal(view.value(), 'Hi');
            $mol_assert_equal(input_node(view).value, 'Hi');
        },
        'input: uncontrolled value keeps internal state'($) {
            const view = input_make($);
            view.value('draft');
            $mol_assert_equal(view.value(), 'draft');
        },
        'input: controlled value delegates to the owner store'($) {
            class Controlled extends $eve_input {
                store = 'seed';
                value(next) {
                    if (next !== undefined)
                        this.store = next;
                    return this.store;
                }
            }
            const view = new Controlled();
            view.$ = $;
            $mol_assert_equal(view.value(), 'seed');
            view.value('typed');
            $mol_assert_equal(view.store, 'typed');
            $mol_assert_equal(view.value(), 'typed');
        },
        'input: allow clear empties the value'($) {
            const view = input_make($);
            view.value('Hi');
            $mol_assert_equal(view.content().length, 1);
            view.clearable(true);
            $mol_assert_equal(view.content().length, 2);
            view.clear($eve_testing_click_event());
            $mol_assert_equal(view.value(), '');
            $mol_assert_equal(view.content().length, 1);
        },
        'input: clear respects preventDefault'($) {
            const view = input_make($);
            view.clearable(true);
            view.value('Hi');
            const event = $eve_testing_click_event();
            event.preventDefault();
            view.clear(event);
            $mol_assert_equal(view.value(), 'Hi');
        },
        'input: disabled and readonly in two forms'($) {
            const view = input_make($);
            $eve_testing_dom(view);
            $mol_assert_equal(input_node(view).disabled, false);
            $mol_assert_equal(input_node(view).readOnly, false);
            view.readonly(true);
            view.dom_tree();
            $mol_assert_equal(input_node(view).readOnly, true);
            view.disabled(true);
            view.dom_tree();
            $mol_assert_equal(input_node(view).disabled, true);
            $mol_assert_equal($eve_testing_attr(view.control(), 'aria-disabled'), 'true');
        },
        'input: maxlength and hint map to dom'($) {
            const view = input_make($);
            view.length_max(5);
            view.hint('Email');
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view.control(), 'maxlength'), '5');
            $mol_assert_equal($eve_testing_attr(view.control(), 'placeholder'), 'Email');
        },
        'input: clear is hidden for disabled and empty states'($) {
            const view = input_make($);
            view.clearable(true);
            $mol_assert_equal(view.content().length, 1);
            view.value('Hi');
            $mol_assert_equal(view.content().length, 2);
            view.disabled(true);
            $mol_assert_equal(view.content().length, 1);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function switch_make($) {
        const view = new $eve_input_logical_switch();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_input_logical_switch, {
        samples: {
            'checked': true,
            'disabled': true,
            'colors': 'low',
            'variant': 'solid',
            'size': 'm',
        },
    });
    $eve_testing_conformance($eve_input_logical_switch, {
        role: 'switch',
        attr: {
            'role': 'switch',
            'aria-checked': 'false',
        },
        channels: {
            'checked': true,
            'disabled': true,
        },
    });
    $eve_testing_toggle({
        make: switch_make,
        disable: (view, on) => { view.disabled(on); },
        toggle: (view, event) => { view.event_click(event); },
        check: view => view.checked(),
        aria: view => view.aria_checked(),
    });
    $mol_test({
        'logical switch: click toggles and cancels the native action'($) {
            const view = switch_make($);
            const event = $eve_testing_click_event();
            view.event_click(event);
            $mol_assert_equal(view.checked(), true);
            $mol_assert_equal(event.defaultPrevented, true);
        },
        'logical switch: disabled click is canceled and ignored'($) {
            const view = switch_make($);
            view.disabled(true);
            const event = $eve_testing_click_event();
            view.event_click(event);
            $mol_assert_equal(event.defaultPrevented, true);
            $mol_assert_equal(view.checked(), false);
        },
        'logical switch: styles mirror the checked state'($) {
            const view = switch_make($);
            $mol_assert_equal(view.variant(), 'outline');
            $mol_assert_equal(view.direction(), 'row');
            $mol_assert_equal(view.switch_colors(), 'low');
            view.checked(true);
            $mol_assert_equal(view.variant(), 'solid');
            $mol_assert_equal(view.direction(), 'row-reverse');
            $mol_assert_equal(view.switch_colors(), 'primary');
        },
        'logical switch: slider is rendered inside the button'($) {
            const view = switch_make($);
            const node = $eve_testing_dom(view);
            $mol_assert_equal(node.querySelector('[mol_view_error]'), null);
            $mol_assert_equal(String(view.dom_name()), 'button');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function labelled_make($) {
        const view = new $eve_input_logical_switch_labelled();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_input_logical_switch_labelled, {
        samples: {
            'checked': true,
            'disabled': true,
            'colors': 'low',
            'variant': 'ghost',
            'size': 's',
        },
    });
    $eve_testing_toggle({
        make: labelled_make,
        disable: (view, on) => { view.disabled(on); },
        toggle: (view, event) => { view.Switch().event_click(event); },
        check: view => view.checked(),
        aria: view => view.Switch().aria_checked(),
    });
    $mol_test({
        'logical switch labelled: root is a native label'($) {
            const view = labelled_make($);
            $mol_assert_equal(String(view.dom_name()), 'label');
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_dom(view).querySelector('[mol_view_error]'), null);
        },
        'logical switch labelled: row channels mirror into the switch'($) {
            const view = labelled_make($);
            view.checked(true);
            view.disabled(true);
            $mol_assert_equal(view.Switch().checked(), true);
            $mol_assert_equal(view.Switch().disabled(), true);
            view.Switch().event_click($eve_testing_click_event());
            $mol_assert_equal(view.checked(), true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function switch_make($) {
        const view = new $eve_switch();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_switch, {
        samples: {
            'checked': true,
            'disabled': true,
            'colors': 'low',
            'variant': 'solid',
            'size': 'm',
        },
    });
    $eve_testing_toggle({
        make: switch_make,
        disable: (view, on) => { view.disabled(on); },
        toggle: (view, event) => { view.event_click(event); },
        check: view => view.checked(),
        aria: view => view.aria_checked(),
    });
    $mol_test({
        'switch: behaves as the logical switch it extends'($) {
            const view = switch_make($);
            const event = $eve_testing_click_event();
            view.event_click(event);
            $mol_assert_equal(view.checked(), true);
            $mol_assert_equal(view.aria_checked(), 'true');
            $mol_assert_equal(view.variant(), 'solid');
            $mol_assert_equal(event.defaultPrevented, true);
        },
        'switch: renders without holes'($) {
            const view = switch_make($);
            $mol_assert_equal($eve_testing_dom(view).querySelector('[mol_view_error]'), null);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function labelled_make($) {
        const view = new $eve_switch_labelled();
        view.$ = $;
        return view;
    }
    $eve_testing_props_suite($eve_switch_labelled, {
        samples: {
            'checked': true,
            'disabled': true,
            'colors': 'low',
            'variant': 'ghost',
            'size': 's',
        },
    });
    $eve_testing_toggle({
        make: labelled_make,
        disable: (view, on) => { view.disabled(on); },
        toggle: (view, event) => { view.Switch().event_click(event); },
        check: view => view.checked(),
        aria: view => view.Switch().aria_checked(),
    });
    $mol_test({
        'switch labelled: behaves as the labelled logical switch it extends'($) {
            const view = labelled_make($);
            $mol_assert_equal(String(view.dom_name()), 'label');
            view.checked(true);
            $mol_assert_equal(view.Switch().checked(), true);
            $mol_assert_equal(view.Switch().aria_checked(), 'true');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_segmented_option, {
        samples: {
            'label': 'Option',
            'selected': true,
        },
    });
    $mol_test({
        'segmented_option: selected mirrors into radio semantics'($) {
            const view = $eve_testing_make($eve_segmented_option, $, {
                label: () => 'Option',
                selected: () => true,
            });
            const node = $eve_testing_dom(view);
            $mol_assert_equal(node.getAttribute('aria-checked'), 'true');
            $mol_assert_equal(node.getAttribute('eve_selected'), 'true');
            $mol_assert_equal(node.getAttribute('role'), 'radio');
            // role=radio не несёт aria-selected (строгий a11y-линт)
            $mol_assert_equal(node.getAttribute('aria-selected'), null);
        },
        'segmented_option: unchecked option stays in the group'($) {
            const view = $eve_testing_make($eve_segmented_option, $, {
                label: () => 'Option',
                selected: () => false,
            });
            const node = $eve_testing_dom(view);
            $mol_assert_equal(node.getAttribute('aria-checked'), 'false');
            $mol_assert_equal(node.getAttribute('eve_selected'), null);
            $mol_assert_equal(node.getAttribute('role'), 'radio');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    // Ключевые слоты реестра `option_*( id )` без ключа не читаются
    // ($mol_mem_key требует id) — гоняются как диспетчеры пункта с probe-ключом.
    $eve_testing_props_suite($eve_segmented, {
        handlers: [
            'char_of',
            'focus_option',
            'nearest_id',
            'typeahead_push',
            'option_activatable',
            'option_aria_disabled',
            'option_click',
            'option_disabled',
            'option_dom_id',
            'option_index',
            'option_key',
            'option_label',
            'option_navigable',
            'option_row',
            'option_select',
            'option_selected',
            'option_tab_index',
            'option_typeahead',
            'option_value',
        ],
        samples: {
            'char_of': 'a',
            'focus_option': 'probe',
            'nearest_id': [],
            'typeahead_push': 'a',
            'option_activatable': 'probe',
            'option_aria_disabled': 'probe',
            'option_click': 'probe',
            'option_disabled': 'probe',
            'option_dom_id': 'probe',
            'option_index': 'probe',
            'option_key': 'probe',
            'option_label': 'probe',
            'option_navigable': 'probe',
            'option_row': 'probe',
            'option_select': 'probe',
            'option_selected': 'probe',
            'option_tab_index': 'probe',
            'option_typeahead': 'probe',
            'option_value': 'probe',
            'value': 'home',
            'options': { home: 'Home', profile: 'Profile' },
            'plate_border_radius': '8px',
        },
    });
    $mol_test({
        'segmented: option click selects the segment'($) {
            const view = $eve_testing_make($eve_segmented, $, {
                options: () => ({ home: 'Home', profile: 'Profile' }),
            });
            view.option_click('profile', $eve_testing_click_event());
            $mol_assert_equal(view.value(), 'profile');
            $mol_assert_equal(view.option_selected('profile'), true);
        },
        'segmented: radiogroup with roving tab stop'($) {
            const view = $eve_testing_make($eve_segmented, $, {
                options: () => ({ home: 'Home', profile: 'Profile' }),
            });
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'role'), 'radiogroup');
            $mol_assert_equal(view.option_tab_index('home'), 0);
            $mol_assert_equal(view.option_tab_index('profile'), -1);
        },
        'segmented: arrows move and select the segment (radio group semantics)'($) {
            const view = $eve_testing_make($eve_segmented, $, {
                options: () => ({ home: 'Home', profile: 'Profile', settings: 'Settings' }),
            });
            view.event_key($eve_testing_key_event($mol_keyboard_code.right));
            $mol_assert_equal(view.active_id(), 'profile');
            $mol_assert_equal(view.value(), 'profile');
            view.event_key($eve_testing_key_event($mol_keyboard_code.left));
            $mol_assert_equal(view.value(), 'home');
            view.event_key($eve_testing_key_event($mol_keyboard_code.end));
            $mol_assert_equal(view.value(), 'settings');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    function textarea_make($) {
        const view = new $eve_input_textarea();
        view.$ = $;
        return view;
    }
    function textarea_node(view) {
        return view.control().dom_node();
    }
    $eve_testing_props_suite($eve_input_textarea, {
        samples: {
            'value': 'line 1\nline 2',
            'length_max': 100,
            'clearable': true,
            'label': 'Message',
            'descr': 'Hint',
            'error': 'Boom',
            'error_visible': true,
            'required': true,
        },
    });
    $eve_testing_conformance($eve_input_textarea, {
        channels: {
            'value': 'Hello',
            'hint': 'Comment',
            'length_max': 100,
        },
    });
    $eve_testing_field({
        make: textarea_make,
        label: view => view.Label(),
        control: view => view.control(),
        descr: view => view.Descr(),
        error: view => view.Error(),
        set_descr: (view, text) => { view.descr(text); },
        set_error: (view, text, visible) => {
            view.error(text);
            view.error_visible(visible);
        },
        set_required: (view, on) => { view.required(on); },
    });
    $mol_test({
        'input: textarea is a multiline stock control'($) {
            const view = textarea_make($);
            $eve_testing_dom(view);
            $mol_assert_equal(textarea_node(view).tagName.toLowerCase(), 'textarea');
            $mol_assert_equal($eve_testing_attr(view.control(), 'type'), null);
        },
        'input: textarea value round trip'($) {
            const view = textarea_make($);
            view.value('line 1\nline 2');
            $eve_testing_dom(view);
            $mol_assert_equal(view.value(), 'line 1\nline 2');
            $mol_assert_equal(textarea_node(view).value, 'line 1\nline 2');
        },
        'input: textarea readonly and disabled forms'($) {
            const view = textarea_make($);
            $eve_testing_dom(view);
            view.readonly(true);
            view.dom_tree();
            $mol_assert_equal(textarea_node(view).readOnly, true);
            view.disabled(true);
            view.dom_tree();
            $mol_assert_equal(textarea_node(view).disabled, true);
            $mol_assert_equal($eve_testing_attr(view.control(), 'aria-disabled'), 'true');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_slider, {
        samples: {
            'label': 'Volume',
            'min': 10,
            'max': 50,
            'step': 5,
            'value': 25,
            'direction': 'column',
            'gap': '0.5rem',
        },
    });
    $mol_test({
        'slider: value clamps between min and max'($) {
            const view = $eve_testing_make($eve_slider, $, { min: () => 10, max: () => 50, step: () => 5 });
            $eve_testing_channel(view, 'value')(25);
            $mol_assert_equal($eve_testing_channel(view, 'value')(), 25);
            $eve_testing_channel(view, 'value')(500);
            $mol_assert_equal($eve_testing_channel(view, 'value')(), 50);
            $eve_testing_channel(view, 'value')(-1);
            $mol_assert_equal($eve_testing_channel(view, 'value')(), 10);
        },
        'slider: range input reflects value bounds'($) {
            const view = $eve_testing_make($eve_slider, $, { min: () => 10, max: () => 50, step: () => 5 });
            $eve_testing_channel(view, 'value')(25);
            const node = $eve_testing_dom(view);
            const input = node.querySelector('input');
            $mol_assert_equal(input?.getAttribute('min'), '10');
            $mol_assert_equal(input?.getAttribute('max'), '50');
            $mol_assert_equal(input?.getAttribute('step'), '5');
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_card, {
        samples: {
            'content': ['Card body text'],
            'direction': 'column',
            'colors': 'low',
        },
    });
    $mol_test({
        'card: title and content render together'($) {
            const view = $eve_testing_make($eve_card, $, {
                title: () => 'Card title',
                content: () => ['Card body text'],
            });
            const node = $eve_testing_dom(view);
            const text = node.textContent ?? '';
            $mol_assert_equal(text.includes('Card title'), true);
            $mol_assert_equal(text.includes('Card body text'), true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_avatar, {
        samples: {
            'name': 'Ann Lee',
            'uri': 'https://www.w3.org/assets/logos/w3c/w3c-no-bars.svg',
            'colors': 'medium',
            'variant': 'solid',
            'initials': 'AL',
            'size': 'm',
        },
    });
    $eve_testing_conformance($eve_avatar, {
        attr: {
            'role': 'img',
        },
    });
    $mol_test({
        'avatar: initials are built from name words'($) {
            const view = $eve_testing_make($eve_avatar, $, { name: () => 'Ann Lee' });
            $mol_assert_equal($eve_testing_channel(view, 'initials')(), 'AL');
            $mol_assert_equal($eve_testing_dom(view).textContent, 'AL');
        },
        'avatar: empty name falls back to question mark'($) {
            const view = $eve_testing_make($eve_avatar, $);
            $mol_assert_equal($eve_testing_channel(view, 'initials')(), '?');
        },
        'avatar: label role only without image'($) {
            const plain = $eve_testing_make($eve_avatar, $, { name: () => 'Ann Lee' });
            $eve_testing_dom(plain);
            $mol_assert_equal($eve_testing_attr(plain, 'role'), 'img');
            $mol_assert_equal($eve_testing_attr(plain, 'aria-label'), 'Ann Lee');
            const photo = $eve_testing_make($eve_avatar, $, {
                name: () => 'Ann Lee',
                uri: () => 'https://www.w3.org/assets/logos/w3c/w3c-no-bars.svg',
            });
            const node = $eve_testing_dom(photo);
            $mol_assert_equal(node.getAttribute('role'), null);
            $mol_assert_equal(node.querySelector('img') !== null, true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    // Ключевые слоты `avatar_*( id )` без ключа не читаются ($mol_mem_key
    // требует id) — гоняются как диспетчеры пункта с probe-ключом.
    $eve_testing_props_suite($eve_avatar_group, {
        handlers: [
            'avatar_name',
            'avatar_uri',
        ],
        samples: {
            'avatar_name': 'probe',
            'avatar_uri': 'probe',
            'avatars': { a: 'Alice Smith', b: 'Bob Jones' },
            'group_aria_label': 'Team',
            'gap': '0.25rem',
        },
    });
    $mol_test({
        'avatar_group: stacked avatars come from the avatars dict'($) {
            const view = $eve_testing_make($eve_avatar_group, $, {
                avatars: () => ({ a: 'Alice Smith', b: 'Bob Jones' }),
            });
            $mol_assert_equal(view.avatar_ids(), ['a', 'b']);
            $mol_assert_equal(view.Avatars().length, 2);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_chip, {
        samples: {
            'label': 'Tag',
            'remove_hint': 'Remove tag',
            'colors': 'low',
            'variant': 'soft',
            'size': 's',
        },
    });
    $mol_test({
        'chip: label renders inside the group'($) {
            const view = $eve_testing_make($eve_chip, $, { label: () => 'Tag' });
            const node = $eve_testing_dom(view);
            $mol_assert_equal(view.label(), 'Tag');
            $mol_assert_equal(node.textContent?.includes('Tag'), true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_empty, {
        samples: {
            'description': 'No items yet',
            'action': ['Retry'],
            'direction': 'column',
            'align_items': 'center',
            'justify_content': 'center',
            'gap': '1rem',
            'colors': 'low',
            'variant': 'ghost',
        },
    });
    $eve_testing_conformance($eve_empty, {
        role: 'region',
        attr: {
            'role': 'region',
        },
    });
    $mol_test({
        'empty: region is labelled by its title'($) {
            const view = $eve_testing_make($eve_empty, $, { title: () => 'Saved drafts' });
            $eve_testing_dom(view);
            $mol_assert_equal($eve_testing_attr(view, 'aria-label'), 'Saved drafts');
        },
        'empty: description and actions render below the title'($) {
            const view = $eve_testing_make($eve_empty, $, {
                title: () => 'Nothing here',
                description: () => 'Try another filter',
                action: () => ['Reset'],
            });
            const node = $eve_testing_dom(view);
            const text = node.textContent ?? '';
            $mol_assert_equal(text.includes('Nothing here'), true);
            $mol_assert_equal(text.includes('Try another filter'), true);
            $mol_assert_equal(text.includes('Reset'), true);
            $mol_assert_equal(node.querySelector('[mol_view_error]'), null);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_pagination, {
        samples: {
            'pagination_label': 'Pages',
            'page': 1,
            'page_count': 3,
            'page_click': '2',
            'prev_label': 'Previous',
            'next_label': 'Next',
        },
    });
    $mol_test({
        'pagination: page stays within bounds'($) {
            const view = $eve_testing_make($eve_pagination, $, { page_count: () => 3 });
            const channel = (next) => view.page(next);
            channel(2);
            $mol_assert_equal(channel(), 2);
            channel(99);
            $mol_assert_equal(channel(), 3);
            channel(-5);
            $mol_assert_equal(channel(), 1);
        },
        'pagination: prev and next walk the pages'($) {
            const view = $eve_testing_make($eve_pagination, $, { page_count: () => 3 });
            view.page(2);
            view.prev_click($eve_testing_click_event());
            $mol_assert_equal(view.page(), 1);
            $mol_assert_equal(view.prev_disabled(), true);
            view.prev_click($eve_testing_click_event());
            $mol_assert_equal(view.page(), 1);
            view.next_click($eve_testing_click_event());
            $mol_assert_equal(view.page(), 2);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    $eve_testing_props_suite($eve_alert, {
        samples: {
            'message': ['Saved!'],
            'description': ['Your changes are live.'],
            'colors': 'warning',
            'variant': 'soft',
            'enabled': false,
            'direction': 'row',
            'align_items': 'center',
            'justify_content': 'flex-start',
            'gap': '0.5rem',
        },
    });
    $eve_testing_conformance($eve_alert, {
        role: 'alert',
        attr: {
            'role': 'alert',
            'eve_alert_with_description': null,
        },
    });
    $mol_test({
        'alert: close dismisses the alert'($) {
            const view = $eve_testing_make($eve_alert, $);
            $mol_assert_equal(view.enabled(), true);
            view.close($eve_testing_click_event());
            $mol_assert_equal(view.enabled(), false);
        },
        'alert: description flag only appears with a description'($) {
            const brief = $eve_testing_make($eve_alert, $, { message: () => ['Hi'] });
            $eve_testing_dom(brief);
            $mol_assert_equal($eve_testing_attr(brief, 'eve_alert_with_description'), null);
            const verbose = $eve_testing_make($eve_alert, $, {
                message: () => ['Hi'],
                description: () => ['More'],
            });
            $eve_testing_dom(verbose);
            $mol_assert_equal($eve_testing_attr(verbose, 'eve_alert_with_description'), 'true');
        },
        'alert: icon follows alert color'($) {
            const success = $eve_testing_make($eve_alert, $, { colors: () => 'success' });
            $mol_assert_equal(success.Icon() instanceof $mol_icon_check_circle, true);
            const danger = $eve_testing_make($eve_alert, $, { colors: () => 'danger' });
            $mol_assert_equal(danger.Icon() instanceof $mol_icon_close_circle, true);
            const info = $eve_testing_make($eve_alert, $, { colors: () => 'info' });
            $mol_assert_equal(info.Icon() instanceof $mol_icon_information, true);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    /** All nested views of a view tree, parents before children, each visited once. */
    function $eve_demo_views(root, seen = new Set()) {
        if (seen.has(root))
            return [];
        seen.add(root);
        const out = [root];
        for (const item of root.sub()) {
            if (item instanceof $mol_view)
                out.push(...$eve_demo_views(item, seen));
        }
        return out;
    }
    function $eve_demo_page_make(klass, $) {
        const page = klass.make({ $ });
        return page;
    }
    /**
     * Demo contract: every showcase page and every catalog spread must render
     * without `mol_view_error`. Covers what a visitor would meet opening
     * `test.html#!component=…` pages, but runs in node on every build.
     * Heavy geometry checks stay in the browser (see AGENTS/testing.md).
     */
    $mol_test({
        'demo: every showcase page and spread renders without errors'($) {
            const errors = [];
            const pages = [];
            // State arg links resolve against browser URL: default the mock up front
            $eve_testing_state_arg_safe($);
            for (const name in $) {
                if (!name.startsWith('$eve_app_page_components_'))
                    continue;
                if (name.endsWith('_demo'))
                    continue;
                const klass = $[name];
                if (typeof klass !== 'function')
                    continue;
                pages.push(name);
                let views = [];
                try {
                    const page = $eve_demo_page_make(klass, $);
                    views = $eve_demo_views(page);
                    // Pages without catalogs carry their showcases right in the body
                    const node = page.dom_tree();
                    const bad = node.querySelector('[mol_view_error]');
                    if (bad)
                        errors.push(`${name}: page render (${bad.getAttribute('mol_view_error')})`);
                }
                catch (error) {
                    errors.push(`${name}: ${error?.message ?? error}`);
                    continue;
                }
                for (const view of views) {
                    if (!(view instanceof $mol_book2_catalog))
                        continue;
                    for (const id of view.spread_ids()) {
                        const param = view.param();
                        try {
                            $eve_testing_state_arg_safe($, param ? param + '=' + id : '');
                            const spread = view.Spread(id);
                            const node = spread.dom_tree();
                            const bad = node.querySelector('[mol_view_error]');
                            if (bad)
                                errors.push(`${name}: ${param}=${id} (${bad.getAttribute('mol_view_error')})`);
                        }
                        catch (error) {
                            errors.push(`${name}: ${param}=${id}: ${error?.message ?? error}`);
                        }
                    }
                }
            }
            // A silent miss of the sweep itself is a fail: the corpus must be big
            $mol_assert_equal(pages.length > 5, true);
            $mol_assert_equal(errors, []);
        },
        'demo: button catalog page renders'($) {
            $eve_testing_state_arg_safe($, 'button=overview');
            const page = $eve_demo_page_make($eve_app_page_components_button, $);
            const node = page.dom_tree();
            $mol_assert_equal(node.querySelector('[role=button]') !== null, true);
            $mol_assert_equal(node.querySelector('[mol_view_error]') === null, true);
        },
        'demo: checkbox catalog page renders'($) {
            $eve_testing_state_arg_safe($, 'checkbox=bare');
            const page = $eve_demo_page_make($eve_app_page_components_checkbox, $);
            const node = page.dom_tree();
            $mol_assert_equal(node.querySelector('[role=checkbox]') !== null, true);
            $mol_assert_equal(node.querySelector('[mol_view_error]') === null, true);
        },
        'demo: text samples page renders'($) {
            $eve_testing_state_arg_safe($, 'text=samples');
            const page = $eve_demo_page_make($eve_app_page_components_text, $);
            page.dom_tree();
            const catalog = page.Text_catalog();
            $mol_assert_equal(catalog.spread_current() instanceof $mol_view, true);
            $mol_assert_equal(catalog.spread_current().dom_node().querySelector('[mol_view_error]'), null);
        },
        'demo: link playgroud page renders'($) {
            $eve_testing_state_arg_safe($, 'component=link');
            const page = $eve_demo_page_make($eve_app_page_components_link, $);
            const node = page.dom_tree();
            $mol_assert_equal(node.querySelector('[mol_view_error]'), null);
        },
    });
})($ || ($ = {}));

;
"use strict";
var $;
(function ($_1) {
    /**
     * Negative control: silent test detachment must fail loudly.
     * Guards that eve suite is actually wired into the runner bundle.
     *
     * Referencing core classes here is load-bearing: test bundler pulls
     * `*.test.ts` only of modules in the dependency graph, so these
     * references keep the cores and their suites in the run.
     */
    $mol_test({
        'eve: test suite is wired'($) {
            const cores = [
                $eve_openable,
                $eve_presence,
                $eve_dismissable,
                $eve_focusable,
                $eve_popper,
            ];
            for (const core of cores) {
                $mol_assert_equal(typeof core, 'function');
            }
            const names = $.$mol_test_all.map(test => test.name);
            const groups = [
                'conformance:',
                'action:',
                'toggle:',
                'button:',
                'checkbox:',
                'presence:',
                'openable:',
                'dismissable:',
                'focusable:',
                'popper:',
                'overlay:',
                'collection:',
                'composite:',
                'field:',
                'input:',
                'props:',
            ];
            for (const group of groups) {
                $mol_assert_equal(names.some(name => name.startsWith(group)), true);
            }
        },
        /**
         * 100% property coverage: every shipped widget class must run
         * `$eve_testing_props_suite` — a base test per each of its properties.
         */
        'eve: every widget has property coverage'($) {
            const uncovered = [];
            for (const name in $) {
                if (!name.startsWith('$eve_'))
                    continue;
                if (name === '$eve_app')
                    continue;
                if (name.startsWith('$eve_app_'))
                    continue;
                if (name.startsWith('$eve_testing_'))
                    continue;
                if (/_(test|demo|make|safe|bad)/.test(name))
                    continue;
                const klass = $[name];
                if (typeof klass !== 'function')
                    continue;
                if (!(klass.prototype instanceof $mol_view))
                    continue;
                if (!$eve_testing_props_registry.has(klass.name)) {
                    uncovered.push(name);
                }
            }
            $mol_assert_equal(uncovered, []);
        },
    });
})($ || ($ = {}));


//# sourceMappingURL=web.test.js.map
