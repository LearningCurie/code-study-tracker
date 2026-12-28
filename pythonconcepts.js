// Concept lessons supplement the module overviews and keep existing tracker IDs.
window.PYTHON_CONCEPTS = {
  "c:built-in-types-mutability-and-truthiness": {
    paragraphs: [
      "Start with what you want to store. Use an `int` for a whole number like `3`, a `float` for a number like `0.75`, and a `str` for text. A `list` keeps items in order and lets you edit them; a `tuple` keeps a fixed group. A `dict` looks up values by key, such as a price by product name, and remembers insertion order. A `set` keeps distinct items.",
      "Mutable means you can change the object after creating it. In the example, `alias = values` gives one list two names; `alias.append(3)` changes what both names see. `append` returns `None`, not the updated list. Numbers and strings cannot be changed in place. A tuple cannot swap out its items, but a list inside it can still change.",
      "Truthiness is how Python answers a yes/no question like `if values:`. Zero, `None`, `False`, and empty built-in collections count as false; `[0]` counts as true because it has an item. Use `is None` to distinguish missing from zero. `and` and `or` can return an input itself, not just `True` or `False`. If you later use NumPy arrays, ask explicitly whether any or all items meet a condition."
    ],
    code: `values = [0, 0]
alias = values
alias.append(3)
print(values)                # [0, 0, 3]: same list
print(bool([0]), bool([]))   # True False

score = 0.0
if score is not None:        # zero is a valid score
    print(score)`
  },
  "c:sequence-operations-and-slicing": {
    paragraphs: [
      "An index picks one item by position. In `[10, 20, 30, 40, 50]`, index `0` is `10` and index `-1` is `50`. Asking for an index that does not exist raises `IndexError`. Lists, tuples, and strings all let you count positions this way.",
      "A slice picks a range: `values[1:4]` starts at index `1` and stops just before `4`, giving `[20, 30, 40]`. A third number is the step: `values[::2]` takes every second item, and `values[::-1]` walks backward. Missing bounds mean go to the relevant end. Unlike a single index, a slice can go beyond the end without an error.",
      "`len(values)` counts items and `20 in values` checks membership. For lists, `+` joins lists and `*` repeats their entries. A list slice makes a new outer list, but the inner lists in the example are still shared. Similarly, `[[0, 0]] * 3` repeats one row, not three independent rows. Use `[[0, 0] for _ in range(3)]` for independent rows."
    ],
    code: `values = [10, 20, 30, 40, 50]
print(values[1:4])    # [20, 30, 40]
print(values[::2])    # [10, 30, 50]
print(values[::-1])    # reversed copy
rows = [[1], [2]]
copy = rows[:]
copy[0].append(9)
print(rows)           # [[1, 9], [2]]`
  },
  "c:list-dict-and-set-comprehensions": {
    paragraphs: [
      "A comprehension builds a collection by visiting items one at a time. Read `[x * x for x in values if x > 0]` from the `for`: for each `x` in `values`, keep it only if it is positive, then put its square in the new list. The part after `if` is optional.",
      "Change the brackets to choose the result. `{x * x for x in values}` makes a set, so repeated squares appear once. `{i: x for i, x in enumerate(values)}` makes a dictionary from position to value; `enumerate` supplies both. If a dictionary key is produced twice, the later value wins.",
      "Follow the example with `[1.0, None, 0.0, 3.0]`: `if x is not None` removes the missing value and keeps `0.0`; `if x` would remove both. Use an ordinary loop when you need several steps or clear error handling. A comprehension creates the whole collection first; a generator expression can supply items one at a time."
    ],
    code: `raw = [1.0, None, 0.0, 3.0]
valid = [x for x in raw if x is not None]
squares = [x * x for x in valid]
by_index = {i: x for i, x in enumerate(valid)}
unique = {x for x in valid}
print(valid, squares)  # [1.0, 0.0, 3.0] [1.0, 0.0, 9.0]`
  },
  "c:f-strings-and-the-format-mini-language": {
    paragraphs: [
      "An f-string is text with blanks Python fills in: if `name = 'Ada'`, then `f'Hello, {name}!'` produces `Hello, Ada!`. Put an expression inside braces and Python evaluates it when the string is built.",
      "A colon inside the braces starts formatting instructions. `.2f` shows two digits after the decimal point, `>8` right-aligns in a field at least eight characters wide, and `.2%` displays a fraction as a percentage with two decimal places. The example displays `0.87654` as `87.65%`; the stored number is unchanged.",
      "Use `!r` when you want a debugging view with quotes or visible escapes; `f'{label=!r}'` also shows the name `label`. Write `{{` and `}}` for literal braces. F-strings are great for messages, but do not use them to insert user values into SQL or shell commands."
    ],
    code: `score = 0.87654
label = " baseline "
print(f"validation accuracy: {score:.2%}")  # 87.65%
print(f"{score:>8.3f}")                     # '   0.877'
print(f"{label=!r}")                        # label=' baseline '
print(f"{{score}} = {score:.2f}")`
  },
  "c:unpacking-and-starred-assignment": {
    paragraphs: [
      "Unpacking gives separate names to the items in a group. For `point = (3, 5)`, `x, y = point` gives `x` the value `3` and `y` the value `5`. Without a star, Python requires exactly as many items as names, or it raises `ValueError`.",
      "A starred name collects leftover items into a list. In `name, *scores = record`, the first item goes to `name` and all remaining items go to `scores`. `first, *middle, last = scores` also saves the last item separately. Only one starred target is allowed at each level.",
      "At a call site, the star goes the other way: `print(*scores)` supplies each score as a separate argument, and `func(**options)` turns dictionary entries into named arguments. `a, b = b, a` swaps two values because Python reads the right side before assigning the left. Check the shape of rows from a file before depending on a fixed number of fields."
    ],
    code: `record = ("run-1", 0.7, 0.8, 0.9)
name, *scores = record
first, *middle, last = scores
print(name, middle)  # run-1 [0.8]
a, b = 1, 2
a, b = b, a
print(a, b)          # 2 1`
  },
  "c:function-arguments-defaults-args-kwargs": {
    paragraphs: [
      "A parameter is a name in a function definition; an argument is a value you supply when calling it. With `def greet(name, greeting='Hello'):`, `greet('Ada')` uses the default and `greet('Ada', greeting='Hi')` overrides it. Inside a function, changing a passed list changes the caller's list, but assigning the parameter a new list does not change the caller's name.",
      "Python prepares default values once when it defines the function. If you write `scores=[]` and append to it, a later call that omits `scores` sees the same list. In the example, `scores=None` lets the function create a new list per call. If `None` is itself a valid argument, a unique marker object can stand for omitted instead.",
      "`*args` collects extra values passed by position into a tuple. `**kwargs` collects extra named values into a dictionary. At a call site the stars unpack instead of collecting. In a definition, `/` makes names before it positional-only, and a bare `*` makes names after it keyword-only, such as `threshold=0.5`."
    ],
    code: `def add_score(score, scores=None, *, threshold=0.0):
    if scores is None:
        scores = []
    if score >= threshold:
        scores.append(score)
    return scores

print(add_score(1))  # [1]
print(add_score(2))  # [2], not [1, 2]`
  },
  "c:try-except-else-finally": {
    paragraphs: [
      "An exception is Python's way to report that an operation could not finish. `float('hello')` raises `ValueError` because the text is not a number. Put the conversion in `try`, and use `except ValueError` if you know how to report or recover from that specific problem. Other errors can still reach the caller.",
      "Read the blocks in order: `try` attempts the work; `except` handles a matching failure; `else` runs only when `try` finishes normally without leaving early; `finally` runs on the way out even after a return or an error. Put success-only work in `else` and cleanup in `finally`. A return in `finally` can hide an error or replace a result.",
      "The example keeps the conversion error and adds the invalid value as context using `raise ... from exc`. For a real data file, a file name or row number may be more useful than a fallback number. Use `with` to close open files automatically instead of writing cleanup by hand."
    ],
    code: `def parse_score(text):
    try:
        value = float(text)
    except ValueError as exc:
        raise ValueError(f"invalid score: {text!r}") from exc
    else:
        return value

print(parse_score("0.75"))`
  },
  "c:modules-and-the-main-guard": {
    paragraphs: [
      "A module is an importable unit of Python code, often a `.py` file. If `scores.py` defines `mean`, another file can use `from scores import mean`. The first import normally runs the module's top-level code to define its functions and values. Later imports in the same interpreter usually reuse the loaded module.",
      "When you run `python scores.py`, Python sets that file's `__name__` to `'__main__'`. When you import it as `scores`, its name is `scores` instead. The main guard checks which happened: the example prints a result when run directly, but an import only makes `mean` and `main` available.",
      "Keep work like parsing command-line options or starting a training run inside `main()`. The guard only protects the code under it, not other top-level statements. It is especially important on Windows when starting worker processes, because a new process can import your module to find its worker function."
    ],
    code: `def mean(values):
    return sum(values) / len(values)

def main():
    print(mean([1, 2, 3]))

if __name__ == "__main__":
    main()`
  },
  "c:structural-pattern-matching-match": {
    paragraphs: [
      "`match` in Python 3.10 or later is useful when input comes in several shapes. Python tests the `case` patterns from top to bottom and runs the first one that matches and passes its optional `if` check, called a guard. `case _` is a catch-all.",
      "In the example, the first case looks for a dictionary with `kind` equal to `'metric'` and a `value` key. The bare name `value` saves whatever is in that key; it does not compare with an existing variable. The guard checks the type afterward. Use a literal or a qualified name such as `Status.READY` if you want to compare with a fixed value.",
      "A dictionary pattern can match even if the input has extra keys. Treat a match as a way to choose what code to run, not as proof that outside data is fully valid. For one or two simple checks, ordinary `if` and `elif` may be easier to read."
    ],
    code: `def describe(event):
    match event:
        case {"kind": "metric", "value": value} if isinstance(value, (int, float)):
            return f"metric={value}"
        case {"kind": "error", "message": message}:
            return f"error: {message}"
        case _:
            return "unknown event"

print(describe({"kind": "metric", "value": 0.9}))`
  },
  "c:assignment-expressions-walrus": {
    paragraphs: [
      "Ordinary `=` saves a value in a separate statement. The walrus operator, `:=`, saves a value and lets you use it immediately inside an expression. In `if (text := row.strip()):`, Python trims the row once, saves the result as `text`, then checks whether it is empty. This syntax needs Python 3.8 or later.",
      "In the example, the first row becomes `'1.5'` and is converted to a number. The space-only row becomes `''` and is skipped. The last row becomes `'2.0'`. That is why the result contains two floats.",
      "This can avoid calculating the same thing twice, especially in a loop that reads until an empty result. If zero or an empty string is valid data, compare against the actual stop marker instead of relying on truthiness. Use an ordinary assignment followed by an `if` if that reads better."
    ],
    code: `rows = ["1.5", "  ", "2.0"]
clean = [float(text) for row in rows
         if (text := row.strip())]
print(clean)  # [1.5, 2.0]`
  }
};

Object.assign(window.PYTHON_CONCEPTS, {
  "c:names-are-references-aliasing": {
    paragraphs: [
      "Think of a variable name as a label on an object. `a = [1, 2]` creates a list; `b = a` puts a second label on that same list. Two names referring to one object are called aliases. No copying happens.",
      "`b.append(3)` changes the shared list, so `print(a)` shows `[1, 2, 3]`. Then `b = [0]` moves just the `b` label to a different list; it does not undo the append or move `a` with it.",
      "Sharing is useful when you mean to update the same object. If two tasks need separate settings, make an independent copy where needed and check for nested sharing. Libraries such as NumPy and pandas have their own rules about when a result shares data."
    ],
    code: `a = [1, 2]
b = a
b.append(3)
print(a)            # [1, 2, 3]
b = [0]
print(a, b)         # [1, 2, 3] [0]`
  },
  "c:hashable-versus-mutable": {
    paragraphs: [
      "A hash is a number Python can use to find a value quickly in a dictionary or set. A hashable object has a hash that stays steady for its lifetime and can be compared for equality. Equal objects must have equal hashes, but the same hash does not prove equality.",
      "Strings and integers work as dictionary keys. Lists and dictionaries do not: their contents are mutable, meaning you can edit them. A tuple can be a key if all its items are hashable. In the example `(1, 2)` works; `([1], 2)` does not because the tuple holds a list.",
      "Hashable does not mean every part of an object is frozen. Custom objects may be hashable by identity. If you define hashing using fields such as an ID, do not let those fields change in a way that would change the hash while the object is in a dictionary or set."
    ],
    code: `lookup = {(1, 2): "point"}
print(lookup[(1, 2)])  # point
# lookup[([1], 2)] = "invalid": the nested list is unhashable`
  },
  "c:identity-and-equality": {
    paragraphs: [
      "`==` asks whether two things compare equal in value. `is` asks whether they are literally the same object. Imagine two separate notebooks with identical pages: their contents are equal, but writing in one does not change the other. Two separate lists `[1, 2]` work the same way.",
      "The example prints `True False` because the lists match but are separate objects. If you change it to `b = a`, both tests return true. A type can define how values compare with `__eq__`; it cannot redefine `is`.",
      "Compare strings and numbers with `==`, not `is`, even if a small test appears to work. Use `is None` to check the one shared object that represents absence. NumPy array equality can return many item-by-item answers; use an array comparison appropriate for the single answer you need."
    ],
    code: `a = [1, 2]
b = [1, 2]
print(a == b, a is b)  # True False
result = None
print(result is None)  # True`
  },
  "c:shallow-and-deep-copies": {
    paragraphs: [
      "Copying a list of lists is like copying a folder that contains links. `original.copy()` makes a new folder, but the links still point to the same inner lists. Adding an outer item would change only the copy. Adding to an inner list through the copy changes what both outer lists show.",
      "`copy.deepcopy(original)` also copies supported inner objects. In the example, appending `9` through `shallow[0]` changes `original[0]`, but `deep[0]` remains `[1]`. Deep copy remembers objects it has already seen, so repeated references and cycles do not require endless copying.",
      "Use a shallow copy if only the outside needs to be independent. Use a deep copy when you need independent nested data and the types support it. For files, connections, or large arrays, use their documented behavior instead of assuming a deep copy is valid or cheap."
    ],
    code: `import copy
original = [[1], [2]]
shallow = original.copy()
deep = copy.deepcopy(original)
shallow[0].append(9)
print(original, deep)  # [[1, 9], [2]] [[1], [2]]`
  },
  "c:special-method-names": {
    paragraphs: [
      "Python calls certain specially named methods when you use ordinary syntax. For example, `len(batch)` asks the class for `__len__`, and a `for` loop usually gets an iterator using `__iter__`. The double underscores have led to the nickname dunder methods.",
      "In the example, `Batch` wraps a list of rows. Defining `__len__` makes `len(Batch([1, 2]))` return `2` without the caller needing to know where the rows are stored. Other examples include `__getitem__` for `obj[index]` and `__contains__` for `item in obj`.",
      "Call the normal operation, such as `len(obj)`, rather than the special method directly. Implement only operations that make sense for your class and keep their behavior familiar: a length should be a nonnegative integer, not a description or an expensive network request."
    ],
    code: `class Batch:
    def __init__(self, rows):
        self.rows = rows
    def __len__(self):
        return len(self.rows)

print(len(Batch([1, 2])))  # 2`
  },
  "c:repr-versus-str": {
    paragraphs: [
      "`str(obj)` aims to be easy for a person to read. `repr(obj)` aims to help a developer see exactly what a value is. For a string containing spaces, `repr` shows quotes, making leading or trailing spaces easier to notice.",
      "In the example, `str(run)` produces `baseline`, while `repr(run)` gives `Run('baseline')`. The first is a display label; the second tells you the class and shows the value with quotes. If your class provides no `__str__`, the default uses its representation.",
      "When practical, make `repr` look like a useful description or a way to recreate the value, but not all representations are valid code. Do not evaluate them to load data, and keep secrets out of both forms since they often appear in logs and error messages."
    ],
    code: `class Run:
    def __init__(self, name):
        self.name = name
    def __repr__(self):
        return f"Run({self.name!r})"
    def __str__(self):
        return self.name

run = Run("baseline")
print(repr(run), str(run))  # Run('baseline') baseline`
  },
  "c:truthiness-protocol": {
    paragraphs: [
      "When `if batch:` needs a yes/no answer, Python normally treats an object as true. A class can define `__bool__` to return `True` or `False`; if that method is missing, Python tries `__len__` and treats length zero as false. Any error raised by those methods is still an error.",
      "`Batch` in the example defines length by counting rows. With no rows it is false. A single row containing `0` makes it true: the check is about the number of rows, not their values.",
      "Make a class's truthiness match what a reader would guess. For a score, checking `score is not None` is clearer if zero is valid. For a NumPy array, say whether you want any element or every element to meet a condition rather than asking the whole array for a single vague answer."
    ],
    code: `class Batch:
    def __init__(self, rows):
        self.rows = rows
    def __len__(self):
        return len(self.rows)

print(bool(Batch([])), bool(Batch([0])))  # False True`
  },
  "c:operator-overloading-and-notimplemented": {
    paragraphs: [
      "A class can teach Python what an operator means for its objects. Defining `__add__` lets `Count(2) + Count(3)` return a new `Count` holding `5`. This is called operator overloading. Use it when the operation has a natural meaning for your objects.",
      "If `Count.__add__` receives a type it does not understand, it returns the special value `NotImplemented`. That tells Python it may try the other operand's reflected method, `__radd__`, when appropriate. If neither side can handle addition, Python raises `TypeError`.",
      "Return `NotImplemented`; do not raise it or confuse it with `NotImplementedError`. Also distinguish an unsupported type from bad values within a supported type. For example, a measurement class may support adding measurements but should reject incompatible units unless it knows how to convert them."
    ],
    code: `class Count:
    def __init__(self, value):
        self.value = value
    def __add__(self, other):
        if not isinstance(other, Count):
            return NotImplemented
        return Count(self.value + other.value)

print((Count(2) + Count(3)).value)  # 5`
  },
  "c:scope-legb-global-and-nonlocal": {
    paragraphs: [
      "Scope means where Python looks for a name. For an ordinary name in a function, remember LEGB: Local to this function, Enclosing function, Global to this module, then Built-in names such as `len`. The first matching place supplies the value.",
      "An assignment inside a function usually makes its name local throughout the function. Reading that name before the assignment can raise `UnboundLocalError` even if an outside name has the same spelling. `nonlocal` says to update an existing enclosing-function name; `global` says to update the name in the module.",
      "In the example, `next_value()` updates the `count` created by `counter()`, so two calls return `1` and `2`. Each call to `counter()` starts a separate count. Prefer passing input and returning output when you do not need a function to remember state."
    ],
    code: `def counter():
    count = 0
    def next_value():
        nonlocal count
        count += 1
        return count
    return next_value

next_value = counter()
print(next_value(), next_value())  # 1 2`
  },
  "c:first-class-and-higher-order-functions": {
    paragraphs: [
      "In Python a function is a value you can store or pass around. `operation = round` saves the function for later; `operation = round(2.7)` calls it now and saves the result. That difference matters when another function is supposed to decide when to call it.",
      "A higher-order function takes a function as input or returns one. In the example, `transform` walks through the numbers and calls the supplied `operation` on each. Switching from doubling to squaring changes the output without rewriting the loop.",
      "A `lambda` is a small function consisting of one expression; `lambda x: x * 2` doubles its input. Use a named `def` for longer or reused behavior. Either way, make clear what inputs the operation receives and what it must return."
    ],
    code: `def transform(values, operation):
    return [operation(value) for value in values]

print(transform([1, 2, 3], lambda x: x * 2))  # [2, 4, 6]`
  },
  "c:closures-and-late-binding": {
    paragraphs: [
      "A closure is a function that can still use a name from an enclosing function after that function has finished. It remembers the binding for the name, not a photograph of the value at creation time. This is why several functions made in one loop can all see the final loop value.",
      "Imagine making one check for `0.2` and another for `0.8`. With `lambda x: x > limit` inside the loop, both can end up using `0.8`. The example adds `limit=limit` to make the current value a default for each new function. At `0.5`, the checks then return `True` and `False`.",
      "A helper that takes `limit` and returns a check is another way to give each function a separate binding. Saving a mutable list this way does not copy it; if somebody edits the list, the function will see the edit."
    ],
    code: `checks = [lambda x, limit=limit: x > limit
          for limit in (0.2, 0.8)]
print([check(0.5) for check in checks])  # [True, False]`
  },
  "c:positional-only-and-keyword-only-parameters": {
    paragraphs: [
      "A positional argument is identified by its order, as in `scale(3)`. A keyword argument is identified by name, as in `scale(3, factor=2)`. Most parameters accept either style until the function definition adds a restriction.",
      "In `def scale(value, /, *, factor=1):`, the `/` makes `value` positional-only and the `*` makes `factor` keyword-only. `scale(3, factor=2)` returns `6`; `scale(value=3)` and `scale(3, 2)` raise `TypeError`. You can still leave out `factor` because it has a default.",
      "Named options help when several numbers or flags look alike at the call site. Positional-only inputs can be useful when the value is obvious and the function author does not want the internal parameter name to be part of the public interface."
    ],
    code: `def scale(value, /, *, factor=1):
    return value * factor

print(scale(3, factor=2))  # 6`
  },
  "c:functools-partial-and-reduce": {
    paragraphs: [
      "`partial` makes a new callable by filling in some arguments ahead of time. In the example, `round_two = partial(round, ndigits=2)` makes a function-like object that rounds to two places by default. `round_two(1.234)` returns `1.23`; a keyword supplied later can override the saved keyword.",
      "`reduce` combines items into one result. Starting with `0` and adding `[1, 2, 3]`, it computes `0 + 1`, then `1 + 2`, then `3 + 3`. The running result is called the accumulator. Giving a starting value also tells `reduce` what to return for empty input.",
      "Pick `partial` when you need to hand someone a preconfigured function. For a reduction, reach for `sum`, `min`, or a plain loop if that says what you mean more directly than a general `reduce` call."
    ],
    code: `from functools import partial, reduce
round_two = partial(round, ndigits=2)
print(round_two(1.234))              # 1.23
print(reduce(lambda a, b: a + b, [1, 2, 3], 0))  # 6`
  },
  "c:caching-with-cache-and-lru-cache": {
    paragraphs: [
      "A cache is a place to save work you may need again. `@cache` or `@lru_cache` remembers a function's return value for a set of arguments. In the example, the second `square(5)` reuses the result `25`. Real savings come when the repeated calculation is expensive enough to justify caching.",
      "The arguments must be hashable so Python can use them as lookup keys. `lru_cache(maxsize=128)` removes the least recently used entry when it needs room. `cache` has no size limit, so it can grow if new inputs keep arriving.",
      "Cache results when the same inputs are supposed to give the same answer. A function reading a file could return stale data after the file changes, even with the same path argument. Use `cache_info()` to see reuse and `cache_clear()` when old answers should be discarded."
    ],
    code: `from functools import lru_cache

@lru_cache(maxsize=128)
def square(n):
    return n * n

print(square(5), square(5))  # second call uses cache`
  },
  "c:caching-method-calls-safely": {
    paragraphs: [
      "An instance method receives the object as `self`. If you put `@lru_cache` on it, the cache key includes `self` as well as other inputs. The instance must be hashable, and the cache retains references to that instance and its result until eviction or clearing.",
      "Imagine `price_with_tax(100)` reading a tax rate stored on the object. Changing the tax rate does not automatically change the method's cache key. Calling it again might return the old price, even though the object's settings have changed.",
      "Cache a separate calculation with all relevant inputs, such as `price_with_tax(100, rate)`, or give each instance a cache you deliberately clear when its settings change. Avoid an unlimited method cache when objects are created frequently and should be freed."
    ]
  },
  "c:singledispatch-for-type-based-dispatch": {
    paragraphs: [
      "Dispatch means choosing which implementation to call. `@singledispatch` lets you call one function name while Python picks an implementation based on the runtime type of the first argument. The original function is the fallback.",
      "In the example, `describe('hello')` uses the registered string implementation and returns `text: hello`; `describe(42)` has no specific registered match and returns `other`. A subclass can use a suitable implementation registered for its parent type.",
      "This can keep genuinely different type-specific operations separate. It does not check every argument or validate the content of a string or number. If a short `if` statement tells the whole story more clearly, use that instead."
    ],
    code: `from functools import singledispatch

@singledispatch
def describe(value):
    return "other"

@describe.register
def _(value: str):
    return f"text: {value}"

print(describe("hello"))  # text: hello`
  },
  "c:callable-objects-call": {
    paragraphs: [
      "A callable is something you can use with parentheses, such as a function. If a class defines `__call__`, its instances can be used this way too. The object can keep settings alongside the action it performs.",
      "`Scale(0.5)` creates an object and saves `0.5` as its factor. The later expression `scale(8)` invokes that object's `__call__` with `8` and returns `4.0`. Another `Scale` object can keep a different factor without changing this one.",
      "Use a callable object when named settings or state make the behavior easier to manage. A plain function is usually simpler if there is nothing to store. If calls update state, make that clear so readers do not assume repeated calls are independent."
    ],
    code: `class Scale:
    def __init__(self, factor):
        self.factor = factor
    def __call__(self, value):
        return value * self.factor

scale = Scale(0.5)
print(scale(8))  # 4.0`
  }
});

Object.assign(window.PYTHON_CONCEPTS, {
  "c:sqlite3-and-parameterised-queries": { paragraphs: [
    "SQLite stores tables in a local file or, with `':memory:'`, just in memory for the life of the connection. Python ships with `sqlite3` on typical installations. The example creates a `scores` table with a text name and a numeric score, inserts one row, and then reads the score back.",
    "In `db.execute('INSERT INTO scores VALUES (?, ?)', ('baseline', 0.8))`, each `?` is a placeholder for one data value. Pass the values separately so the database does not mistake them for SQL instructions. Placeholders are for values, not table or column names; choose those names from fixed code or an approved list.",
    "A transaction groups writes so they can be saved together or undone. When a transaction is open, `with db:` commits on normal exit or rolls back on failure. It does not close the connection. The example calls `db.close()` in `finally` for that separate cleanup step."
  ], code: `import sqlite3
db = sqlite3.connect(":memory:")
try:
    with db:
        db.execute("CREATE TABLE scores (name TEXT, value REAL)")
        db.execute("INSERT INTO scores VALUES (?, ?)", ("baseline", 0.8))
    print(db.execute("SELECT value FROM scores").fetchone())
finally:
    db.close()` },
  "c:sqlalchemy-orm-and-core": { paragraphs: [
    "SQLAlchemy is an installed library for working with databases. Core lets you build a query in Python, such as selecting the name column from a scores table. The ORM, or object-relational mapper, lets Python objects stand for database records: a `Run` object can represent a row in a `runs` table.",
    "An ORM `Session` tracks objects and works with transactions. For example, adding a `Run` to a session is not the same as committing it: a commit makes the transaction's writes durable. Keep sessions short and make it clear who commits, rolls back, and closes them.",
    "Use either layer to pass parameters rather than stitching user values into SQL. Start with a query that fetches just what you need. Reading every run to show ten names wastes work, and reading a related field in a loop can send many separate queries."
  ] },
  "c:migrations-with-alembic": { paragraphs: [
    "A database schema is its blueprint: which tables and columns exist and what rules they follow. Editing a SQLAlchemy model does not change an existing database by itself. An Alembic migration is a versioned instruction such as add a `created_at` column to the runs table.",
    "An `upgrade` applies the change. A `downgrade`, when provided, describes how to go back. Alembic can propose changes by comparing model definitions to a database, but review its output. A rename can look like dropping one column and adding another, which would not preserve the old data.",
    "Test applying the migration on a representative database before production. Plan how old rows get any required new value, and have a recovery plan. A downgrade cannot recreate dropped data on its own."
  ] },
  "c:pydantic-models": { paragraphs: [
    "A Pydantic model is a class that describes the shape of incoming data. For a training form, a `RunRequest` model might have a `name` string and a `batch_size` integer greater than zero. Declaring this in one place is easier to follow than scattering checks through a program.",
    "In Pydantic v2, a model based on `BaseModel` can use `RunRequest.model_validate(data)` to parse a dictionary. Default rules may convert text like `'32'` to the integer `32`; strict settings can reject that conversion. If an input cannot be turned into a valid model, Pydantic raises `ValidationError`.",
    "The validated object meets the model's declared rules, not every real-world rule. A positive batch size could still be too large for your machine. A normal Python annotation alone does not do these checks; the call into Pydantic does."
  ] },
  "c:http-clients-with-timeouts": { paragraphs: [
    "An HTTP client is what your program uses to talk to another service. When you request a run summary, the server sends a status code and usually a body, such as JSON. Check the status first and then check that the body contains the fields and values you expected.",
    "Set timeouts so a stalled service does not keep a worker waiting indefinitely. A connect timeout limits time spent establishing a connection; a read timeout usually limits waiting for the next response data, not necessarily the entire operation. Check what your client promises before treating its timeout as a total deadline.",
    "A timeout on your side does not prove the server stopped. Retrying a read may make sense after a temporary failure, but retrying a job creation request could create a second job. Repeat a write only when the API lets you do so safely, for example with a documented idempotency key."
  ] },
  "c:building-apis-with-fastapi": { paragraphs: [
    "An HTTP API lets another program ask yours to do something. In FastAPI, a route such as `@app.get('/runs/{run_id}')` connects a request URL and method to a Python function. A type hint like `run_id: int` tells FastAPI to parse and check that input before calling the function.",
    "A request model describes what a caller can send, and a response model can describe what the API returns. A route can ask a separate function to find the run and report a `404` if it does not exist. Keeping database and model work out of the route makes that work easier to test.",
    "Validation only checks the rules you declare. A well-formed request might still be unauthorized or too expensive to run. Before exposing an endpoint, decide who may call it, set suitable limits, and monitor failures."
  ] },
  "c:resource-oriented-api-design": { paragraphs: [
    "A resource is a thing the API exposes, such as a training run. Use a stable URL for the thing and an HTTP method for the action: `GET /runs/42` reads run 42, while `POST /runs` can create a new run. This helps callers understand an endpoint without memorizing special verbs in each URL.",
    "Return results callers can act on. For instance, return `201 Created` for a new run, `404 Not Found` when a requested run is absent, and predictable error objects. If there can be thousands of runs, explain how callers request the next page instead of returning everything.",
    "Document who can call each operation and what happens when they retry. A GET should not intentionally change the resource. A repeated POST can create duplicates unless you explicitly design for safe retries."
  ] },
  "c:sql-injection": { paragraphs: [
    "SQL is the language a database uses to follow instructions. SQL injection is the risk of treating outside text as part of those instructions instead of as a value. Code that puts a name directly into a query string blurs that boundary.",
    "For SQLite, use `db.execute('SELECT value FROM scores WHERE name = ?', (name,))`. The query stays fixed and the driver passes the name as data. The comma in `(name,)` makes a one-item tuple. Other drivers may use a different placeholder syntax.",
    "A placeholder does not stand for a table, column, or keyword. Keep these fixed or map a supported user choice to an approved identifier, such as a predefined sort column. Give your application's database account only the permissions it actually needs."
  ] },
  "c:command-injection": { paragraphs: [
    "A shell is a program that interprets a command as instructions. Command injection is the risk of letting outside text be interpreted as part of those instructions. Most Python scripts can start the intended program directly instead of asking a shell to parse a string.",
    "Pass the executable and each argument separately to `subprocess.run`, keep the shell disabled for ordinary executables, and select the executable in your code. A file name with spaces is still one argument when it is passed as a single list entry. Be careful with Windows batch files, which can involve shell parsing even when you did not ask for it.",
    "An external program can still interpret an argument as an option or use it as a path. Validate values for the particular program, restrict where it can read or write, and give the process only the access it needs. Do not rely on quoting as your only protection."
  ] },
  "c:unsafe-deserialisation": { paragraphs: [
    "Serialization saves a value as text or bytes; deserialization reads it back. Some Python-specific formats, including pickle and some model files built on it, can run code as part of loading. A familiar name or file extension does not make an artifact trustworthy.",
    "Never unpickle a file from an untrusted or unverified source. When the input should just contain data such as a list of scores, choose a data-only format such as JSON and check which fields and value ranges you accept.",
    "A data-only format is not a free pass: a file can still be too large or contain the wrong information. Set reasonable input limits and report validation errors before passing the parsed result to the rest of your program."
  ] },
  "c:secrets-and-tokens": { paragraphs: [
    "A secret is a value that grants access, like an API key or a database password. Treat an access token like a temporary key: someone who gets a copy may be able to use the permissions it carries. Do not put one in source code, screenshots, or ordinary logs.",
    "Give the program its secret at runtime using protected configuration or a secrets manager. An environment variable separates a value from the code but can still leak through diagnostics or process inspection, so it is not automatically a secure store.",
    "Give each credential only the access it needs. If a key is exposed, revoke or rotate it and check what it could access. Merely deleting it from the latest version of a file does not make the old key unusable."
  ] },
  "c:password-storage": { paragraphs: [
    "A sign-in service needs to check a password, not retrieve its original text. Use a maintained authentication library that stores a password hash, a one-way result designed for this job, and verifies future attempts using the library's check function. Argon2id is one recommended password-hashing scheme.",
    "A salt is a unique random value stored with each password hash. It prevents identical passwords from producing identical stored results. Password-hashing settings deliberately use time and memory to make guesses costly. Let the library manage salts and tune settings for your service instead of inventing a format.",
    "Do not store readable passwords or use a fast general-purpose hash by itself. Use established password reset and login protections too. A strong stored hash is only one part of protecting an account."
  ] },
  "c:dependency-auditing-pip-audit": { paragraphs: [
    "Your project runs code from its dependencies as well as your own code. `pip-audit` compares installed or specified package versions with known vulnerability advisories. An audit can tell you that a particular version needs attention even when your tests pass.",
    "When it flags a dependency, find out where that version is installed, review the recommended update, and rerun the tests after changing it. Running the audit in CI can surface new advisories before a release. Track any temporary exception and the reason for it.",
    "No findings means no known match from the checked sources, not that the project is safe. Review where packages come from and keep your dependency list small and current."
  ] },
  "c:static-security-analysis-bandit": { paragraphs: [
    "Bandit is a linter that looks for security-related patterns in Python source without running your application. It can point to code worth reviewing, such as a place where the program reads a pickle file or starts an external command.",
    "Treat a report as a question to investigate. For a deserialization warning, find out where the file comes from and whether a data-only format would work. Fix the underlying issue rather than suppressing every warning from the rule.",
    "Bandit cannot see every runtime condition, so a finding is not proof of a vulnerability and a clean result is not a safety guarantee. Document narrowly scoped exceptions when you can explain why the flagged code is appropriate."
  ] },
  "c:bytecode-and-dis": { paragraphs: [
    "CPython is the most common implementation of Python. It translates source into instructions called bytecode before executing it. To see the instructions for a small function, pass the function object to `dis.dis`, as in `dis.dis(lambda x: x + 1)`.",
    "The output is for learning or debugging, not something most programs should depend on. You can see steps such as loading a value, adding, and returning, but instruction names or specialized variants can change between Python releases. Other implementations need not use the same instructions.",
    "Fewer displayed instructions do not always mean faster code: an instruction can call work written in another language or wait on a resource. Use `dis` to investigate a question, then time representative inputs if speed matters."
  ] },
  "c:how-dicts-and-sets-work": { paragraphs: [
    "A dictionary finds a value by its key, while a set checks whether an item is present. CPython uses a hash table for both. Think of the hash as a hint about where to look: it avoids scanning every entry in the usual case.",
    "Different keys can have the same hash. That is called a collision, and the table handles it by checking keys rather than treating identical hashes as identical values. Equal keys must have equal hashes, and a key's hash must stay stable.",
    "Lookups are usually approximately constant time on average, but memory use and unusual cases still matter. Python dictionaries remember insertion order. Sets do not promise a particular order, so sort their contents if you need ordered output."
  ] },
  "c:memory-management": { paragraphs: [
    "Your program creates objects, and Python decides when it can stop keeping them. In CPython, counting references helps reclaim many objects when nothing refers to them. A garbage collector also handles cycles, such as two abandoned objects that still refer to each other.",
    "If you store every processed row in a global list, the rows remain reachable even when the loop ends. A cache, closure, or container can keep data alive in the same way. Find out what still owns the data before assuming the memory manager is broken.",
    "Cleanup timing can differ between Python implementations. Use `with` or explicit cleanup for files and database connections. When diagnosing high memory use, remember that native extensions and GPU libraries can allocate memory outside Python's own tracking."
  ] },
  "c:the-import-system-internals": { paragraphs: [
    "When Python sees `import helpers`, it normally checks `sys.modules`, the cache of module objects in this interpreter. If the module is not already there, a finder looks for it and a loader creates or runs what is needed to load it. For a source module, this includes running its top-level code.",
    "A normal second import reuses the cached module, so it does not repeat the setup. If two modules import each other while they are still initializing, one may see the other before all its names exist. That is a circular import.",
    "Search locations depend on how you start Python and install the project. Naming your file `json.py` can accidentally hide the standard module. Prefer a clear package layout to modifying import machinery just to make an import work."
  ] },
  "c:specialising-adaptive-interpreter": { paragraphs: [
    "Some CPython releases learn from the operations a program keeps performing. If a section repeatedly adds integers, the interpreter can use a more specific path for that case. If the inputs change, it can fall back to more general behavior. The answer must stay the same.",
    "This is why the first run and a warmed-up run can time differently. `dis` can help show adaptive instructions on versions that support the relevant display options, but those details belong to CPython and can change between releases.",
    "You do not need to write your program around a particular instruction. Measure the workload you care about, including startup if it matters, and compare inputs that reflect how the application is actually used."
  ] }
});

Object.assign(window.PYTHON_CONCEPTS, {
  "c:cpu-bound-versus-i-o-bound": { paragraphs: [
    "Ask what your program is doing during the slow part. Reading files or waiting for web responses is usually input/output work, or I/O. Doing calculations for thousands of rows is CPU work if the processor is the part holding it up. One program can have both: download a file, then compute a summary.",
    "Threads or async can overlap waiting, such as fetching one response while another is pending. For heavy pure-Python calculations on a GIL-enabled CPython build, separate processes can use several cores, and some native libraries can compute in parallel.",
    "Measure first. Copying data to worker processes or scheduling thousands of tiny tasks can cost more than doing the job directly. Speed up the phase that actually consumes most of the time."
  ] },
  "c:the-gil": { paragraphs: [
    "The Global Interpreter Lock, or GIL, generally lets just one thread at a time execute Python bytecode in a conventional CPython interpreter. Two threads counting in pure Python may not benefit from two cores. Two threads waiting for separate network responses can still overlap waiting.",
    "Native extensions can release the GIL while doing their own work. And the GIL is not a replacement for your own synchronization: a sequence like read a shared balance, calculate the next value, and write it back can still overlap with other threads.",
    "Python 3.13 introduced builds that can run with the GIL disabled. Check which build and packages you actually use; an extension without free-threading support can cause a free-threaded build to enable the GIL again."
  ] },
  "c:threading-lock-event": { paragraphs: [
    "A thread lets another task make progress in the same process and share its memory. Use a `Lock` when updating shared state requires several steps that should act as one. For example, put both the read and the write of a shared count inside `with lock:`. Other code that modifies the count should use the same lock.",
    "An `Event` is a signal instead of a lock. One thread calls `set()`, and others waiting on `wait()` can continue. A worker can also check an event in its loop to decide whether it should stop. An event does not protect a shared value from simultaneous updates.",
    "Avoid holding a lock during slow network or disk calls unless you deliberately need to block everybody else. If you are mainly handing off individual jobs, a synchronized queue can be simpler than coordinating shared lists by hand."
  ] },
  "c:queue-queue-producer-consumer": { paragraphs: [
    "Think of `queue.Queue` as a tray between threads. A producer calls `put(job)` to add work; a consumer calls `get()` to take the next job. The queue coordinates those actions so you do not need your own lock just to pass jobs around.",
    "If the tray has a size limit, a producer can wait when it is full. This is backpressure: new work slows down when workers cannot keep up. When using `join()` to wait for processing, call `task_done()` once for every successful `get()`, normally in `finally`, even when processing fails. Handle the processing error separately.",
    "A worker waiting on an empty queue needs a way to stop. Choose a clear shutdown plan, such as a stop marker for each worker or the queue's shutdown API on supported Python versions."
  ] },
  "c:concurrent-futures-executors": { paragraphs: [
    "An executor gives jobs to a pool of workers. Call `executor.submit(work, item)` to receive a `Future`, a handle for the eventual answer. `future.result()` waits as needed and either returns the value or raises the worker's exception. Submitting alone does not show you that exception.",
    "A `ThreadPoolExecutor` lets jobs share memory and often suits waiting on I/O. A `ProcessPoolExecutor` can use separate cores for pure-Python computation, but functions and data must be serializable for transfer. Python 3.14 added `InterpreterPoolExecutor`, which uses isolated interpreters and has its own compatibility requirements.",
    "Use `with` to shut the pool down when you are done and collect the results so failures are visible. Compare the time with a simple loop; tiny jobs can be slower after adding worker overhead."
  ] },
  "c:multiprocessing-guidelines": { paragraphs: [
    "A process is a separate running program with its own memory. `multiprocessing` lets a Python program hand work to several such workers, for example splitting a long calculation into independent chunks. Several CPU cores can then work at once.",
    "Separate memory means workers do not automatically share your ordinary list or dictionary. Work and results often have to be converted for transfer, which takes time. Use an importable worker function and ask whether sending large inputs is worth the cost.",
    "Put process-starting code inside `if __name__ == '__main__':`. On Windows and with spawn-style startup, a child imports your module to find the worker. Without the guard, importing it can start more children by accident."
  ] },
  "c:free-threaded-cpython-pep-703": { paragraphs: [
    "Free-threaded CPython is a build that can run Python threads on different CPU cores at the same time with the GIL turned off. Support started in Python 3.13. A version number alone is not enough to tell whether your interpreter is built this way or is running without the GIL.",
    "In a supporting build, check `sys._is_gil_enabled()` to see the current process's setting. A native extension not marked as supporting free threading can turn the GIL back on. Check the documentation for your important dependencies before assuming they will benefit.",
    "Shared state still needs care. Protect a read-then-update sequence with a lock rather than relying on individual operations. Compare real speed and correctness with and without multiple workers; parallel execution is not always faster."
  ] },
  "c:event-loop-coroutines-awaitables": { paragraphs: [
    "An `async def` defines a coroutine function. Calling it gives you a coroutine object, a piece of work that has not run yet. In a normal script, `asyncio.run(main())` starts an event loop and runs the `main` coroutine.",
    "The loop decides which task can run next. If a task reaches `await` and its result is not ready, it can pause so other tasks can run. Something you can use with `await` is an awaitable. The example pauses with `asyncio.sleep` and then prints `done`.",
    "Calling two coroutines with `await` one after the other still waits for them in order; schedule tasks if you want their waits to overlap. A normal blocking call such as `time.sleep()` in the loop stops other tasks from progressing during that call."
  ], code: `import asyncio
async def main():
    await asyncio.sleep(0.01)
    print("done")
asyncio.run(main())` },
  "c:taskgroup-versus-gather": { paragraphs: [
    "`asyncio.TaskGroup`, available since Python 3.11, lets related tasks share a lifetime. Add tasks inside `async with`; leaving the block waits for them. If one ordinarily fails, the group cancels unfinished siblings, waits for cleanup, and reports failures, typically in an exception group.",
    "`asyncio.gather(a(), b())` is convenient when you want a list of results in input order, even if `b` finishes first. By default, if one raises, `gather` raises that exception without cancelling the other awaitables merely because of that failure.",
    "Use a task group when jobs belong together and unfinished siblings should stop on failure. Use `gather` when its result and failure rules match your needs. Neither can undo an external operation that already completed."
  ] },
  "c:timeouts-and-cancellation": { paragraphs: [
    "A timeout says how long you are willing to wait. With Python 3.11 or later, `async with asyncio.timeout(2):` can apply a deadline to an awaited block. If the deadline expires, the context requests cancellation and normally reports `TimeoutError` outside the block.",
    "Cancellation asks a task to stop; it does not instantly kill arbitrary code. A coroutine usually notices at an `await`. Use `finally` to release resources and normally let `CancelledError` continue after cleanup so the caller and task group know the work did not finish.",
    "If you stop waiting for a request to create a run, the server might still create it. Check what happened or use the server's safe retry mechanism before repeating the operation."
  ] },
  "c:semaphores-and-bounded-concurrency": { paragraphs: [
    "An `asyncio.Semaphore(3)` acts like three passes. With `async with semaphore:`, at most three tasks can work inside the protected block at once. A fourth waits until a pass is returned, including when a task leaves because of an error.",
    "This is useful when downloading many files without opening too many connections. It counts work in progress, not requests per second. If each download ends quickly, three passes can still allow many requests in a second. Respect any separate rate limit.",
    "The semaphore does not limit how many tasks you create up front. For a huge input, use a bounded queue and a fixed number of workers, or process in batches. Set deadlines and handle failures inside that design."
  ] },
  "c:asyncio-queues": { paragraphs: [
    "An `asyncio.Queue` is a handoff between tasks in one event loop. One task can read file names and `await queue.put(name)`; another can `await queue.get()` to take the next name. Waiting for an item does not block the whole loop.",
    "Set `maxsize` if you want a fast producer to wait rather than collect unlimited work in memory. If you use `join()`, call `task_done()` once for every item successfully retrieved when that work is finished, and handle failed jobs separately.",
    "Decide how workers are told there will be no more jobs, such as a designated stop marker. Use `queue.Queue` for communication between ordinary threads; `asyncio.Queue` is not thread-safe."
  ] },
  "c:running-blocking-code-with-to-thread": { paragraphs: [
    "A blocking function keeps its calling thread busy or waiting until it finishes. If you call it directly inside an async task, the event loop cannot run other tasks in the meantime. `await asyncio.to_thread(read_report, path)` lets a worker thread do the call while the event loop stays available.",
    "Pass the function and its arguments separately. Writing `to_thread(read_report(path))` calls the function before the handoff. This is useful for synchronous I/O libraries that have no async API.",
    "Cancelling the task that is waiting does not forcibly stop the thread once it is running. Give the underlying operation a timeout if possible. With the GIL enabled, ordinary CPU-heavy Python code usually does not speed up by moving it into a thread."
  ] },
  "c:async-http-with-httpx": { paragraphs: [
    "HTTPX provides an `AsyncClient` for sending web requests from async Python. Open it with `async with`, use `await client.get(url)`, and call `response.raise_for_status()` to reject unsuccessful responses. A successful status still does not prove the returned JSON has the fields you need.",
    "Reuse the same client across related requests so it can reuse connections. Set timeouts and limit how many requests you start at once; creating a new client for every row defeats connection reuse.",
    "Respect server limits and retry only suitable temporary failures when the request is safe to repeat. If the rest of your program is synchronous and makes one request at a time, a synchronous client is usually easier to use."
  ] },
  "c:timeit-for-micro-benchmarks": { paragraphs: [
    "A microbenchmark times one small operation many times. `timeit` is useful when one call is too quick to measure reliably. For example, compare membership checks in a list and a set that hold the same data. Set both up before the timed part if you only care about lookup time.",
    "Make the alternatives do equivalent work. If your real program builds a new set for every lookup, include that build time in a separate comparison. Repeat measurements and try sizes and inputs similar to the ones your program sees.",
    "A small speed win does not necessarily change the whole program. If loading the file takes nearly all the time, a faster membership check may not matter. Profile the full workflow before choosing where to optimize."
  ] },
  "c:cprofile-and-pstats": { paragraphs: [
    "A profiler shows where a running program spends time. Run a script with `python -m cProfile -s cumulative script.py` to see which Python functions were called and how often. `pstats` lets you sort and inspect saved results.",
    "Cumulative time includes functions a call invokes. Internal time is time in the function itself, excluding its subcalls. A `main` function can have high cumulative time even if it does little itself; look down the call chain for the actual slow work.",
    "Profiling adds overhead and may not explain what happens inside native code. Treat it as a way to locate the bottleneck, then independently measure runtime and check the results after making a change."
  ] },
  "c:sampling-profilers-py-spy": { paragraphs: [
    "A sampling profiler peeks at a running program at intervals. Each peek records the call stack, the chain of functions currently active. If a data parser appears in most samples, it is a good place to investigate. `py-spy` is one tool that can do this for Python.",
    "Sampling usually adds less overhead than recording every call, but the results are estimates. A brief operation may never appear in a sample, and the tool may need permissions to inspect a process.",
    "Profile a representative workload and repeat if the picture is unclear. Handle profiles like diagnostic data: names, paths, or other process information may not be appropriate to share."
  ] },
  "c:cost-of-built-in-operations": { paragraphs: [
    "An operation's cost is how its work grows as the collection grows. Looking up `items[0]` in a list typically takes about the same work regardless of size. Inserting at the front must shift the existing items; doing that repeatedly can get expensive. Most appends are cheap, with occasional resizing spread across many appends.",
    "A dictionary or set usually checks a key in about the same amount of work on average, but that is not an unconditional promise. A `deque` is a better starting point than `list.pop(0)` if your job keeps taking the oldest item from the front.",
    "Let your access pattern pick the collection: positions suggest a list, keys suggest a dictionary, membership suggests a set, and fast operations at both ends suggest a deque. Measure for realistic sizes before making a complicated change."
  ] },
  "c:memory-tracing-with-tracemalloc": { paragraphs: [
    "`tracemalloc` tracks Python memory allocations and can point to the lines that allocated them. Start tracing, take one snapshot, run the operation, and take another. Comparing the two shows where traced memory grew, for example after a function filled a cache.",
    "Start before the work you want to inspect: a snapshot cannot show allocations made before tracing began. A growing line is a lead, not proof of a leak. It might be a cache that is deliberately kept or data the program still needs.",
    "Memory from native extensions or a GPU may not all be visible to `tracemalloc`. If overall memory and traced memory disagree, use a process or device measurement as well."
  ] },
  "c:reference-counting-and-the-cycle-collector": { paragraphs: [
    "A reference is a way to reach an object, whether from a name or from another object. CPython uses reference counts to reclaim many objects when nothing refers to them. `del name` removes that one reference, not necessarily the object: a list might still hold it.",
    "Imagine two abandoned objects that refer to each other. Their reference counts alone do not reach zero, but the cyclic garbage collector can find the unreachable pair. A pair still reachable through a global or a cache is not garbage.",
    "This is about memory, not a dependable cleanup schedule for external resources. Use `with` to close a file at the right time, and do not assume every Python implementation or build frees objects at the same moment."
  ] },
  "c:vectorising-with-numpy": { paragraphs: [
    "NumPy stores many values in an array with a shape and a data type, called its dtype. In the example, `x` has two rows and two columns. Vectorizing means asking NumPy to operate on the whole array, so the numerical loop can often run in compiled code rather than item by item in Python.",
    "`x.mean(axis=0)` combines rows and gives one mean per column: `[2., 3.]`. On `x - means`, NumPy applies those two numbers to each row, giving `[-1., -1.]` and `[1., 1.]`. That shape-matching behavior is called broadcasting. Compare dimensions from the right; each pair must match or one must be `1`.",
    "Check the shape and dtype before trusting the result. Basic slicing of an array can share the original data, so editing a slice can edit the source. Large intermediate arrays can also use a lot of memory; test representative sizes and consider batches."
  ], code: `import numpy as np
x = np.array([[1., 2.], [3., 4.]])
means = x.mean(axis=0)
print(x - means)  # centered by column` },
  "c:loggers-handlers-formatters": { paragraphs: [
    "A log is a record of what a running program did. A logger makes the record, a handler chooses where it goes, and a formatter decides how it looks. For example, one handler can show a warning in the terminal while another writes a timestamped line to a file.",
    "In library code, `logging.getLogger(__name__)` gives records the module's name. Let the application decide which messages to display and where. Use levels such as `INFO` for useful progress and `ERROR` for an operation that failed.",
    "Include enough detail to locate a problem, such as a run ID, but not secrets or private records. Logging an error is not the same as telling the caller the operation failed; raise or return an explicit failure when the caller needs to react."
  ] },
  "c:configuring-logging-with-dictconfig": { paragraphs: [
    "`logging.config.dictConfig` sets up Python logging from a dictionary. Instead of configuring every logger by hand, one startup file can say what fields a message shows, where it goes, and which levels are visible. A small config can use `version: 1`, a console handler, and a root logger at `INFO`.",
    "Messages can pass from a named logger to its parents. That is called propagation. If both the child and parent have a console handler, one message may print twice. Configure logging once at startup and test where a sample error actually appears.",
    "Treat logging configuration as trusted application code, not arbitrary input. It can reference Python objects to create handlers or formatters. Keep changes focused and verify that the new setup neither hides errors nor exposes secrets."
  ] },
  "c:structured-logging-structlog": { paragraphs: [
    "An ordinary log might say `Run 42 took 0.8 seconds`. A structured log stores separate fields such as `event='run_finished'`, `run_id=42`, and `duration_seconds=0.8`. A tool can then filter by event or graph durations without parsing sentences.",
    "`structlog` helps build and process these records, including emitting JSON. Standard logging can also carry fields with suitable formatting. Pick stable names and units so records from separate parts of the program can be compared.",
    "Include only details you need to diagnose a problem. A run ID may help; a full dataset or token does not belong in a log. Avoid indexing fields with a huge number of different values unless you need those lookups."
  ] },
  "c:settings-from-the-environment": { paragraphs: [
    "Environment variables are named values given to a running process from outside the code. `os.environ['BATCH_SIZE']` might return `'32'` as text. Convert it to an integer and check that it is positive before passing it to the part of the program that starts training.",
    "Read and check settings once at startup. A clear error such as `BATCH_SIZE must be a positive integer` is more useful than a crash halfway through a job. If a setting is optional, make the default explicit. Do not assume the text `'false'` behaves like Python's `False`.",
    "Pass the validated settings to the code that needs them. Tests can supply their own values without changing the process environment, and you can keep secret values out of error messages and logs."
  ] },
  "c:clis-with-typer-or-click": { paragraphs: [
    "A command-line interface, or CLI, lets someone run a program by typing a command. A tool might accept `report scores.csv --limit 10`: the file is an argument, and `--limit` is a named option. Click and Typer help parse those values and produce `--help` text.",
    "Typer can discover argument types from annotations; Click commonly declares arguments and options with decorators. Python's built-in `argparse` is an alternative if you do not want to add a dependency. Use the style that the project already follows.",
    "Keep the command function small: parse input, call normal Python functions, and report the result or a failure. That lets you test calculations without launching a command, while a separate CLI test checks the help text and exit status."
  ] },
  "c:exit-codes-and-stderr": { paragraphs: [
    "When a command stops, it gives the caller a number called an exit status. Zero means success by convention. A nonzero number lets scripts and CI recognize a failure even if no person reads the terminal. `raise SystemExit(1)` exits a Python process with status `1` if nothing catches it.",
    "A command has separate output streams: stdout for normal results and stderr for diagnostics. If stdout contains JSON that another program reads, send a warning with `print(message, file=sys.stderr)` so it does not break that JSON.",
    "Return a failure status when the work did not complete. Explain what went wrong without printing secrets, and avoid printing a success message or partial results that look complete."
  ] }
});

Object.assign(window.PYTHON_CONCEPTS, {
  "c:pep-8-and-when-consistency-beats-it": { paragraphs: [
    "PEP 8 is Python's style guide: conventions such as four spaces for indentation and names like `load_scores` for functions. A familiar style makes it easier to read code written by somebody else. A formatter can handle many layout decisions automatically.",
    "The guide also values consistency within a project. If the surrounding code uses a reasonable convention, a tiny unrelated formatting change can make your actual fix harder to review. Follow the team's formatter or style configuration unless you are deliberately changing that convention.",
    "Use the guide to improve clarity, not as a reason to edit working code everywhere. Keep a broad reformat separate from a behavior change so readers can tell which lines matter."
  ] },
  "c:docstrings-pep-257-google-style": { paragraphs: [
    "A docstring is a string placed first in a module, class, or function to describe it. Tools such as `help()` can show that text. PEP 257 describes conventions like starting with a short summary. Google style adds labeled sections such as `Args:`, `Returns:`, and `Raises:` where they help.",
    "For `average_speed(distance, duration)`, a useful docstring says which units it expects and what happens if the duration is zero. Saying only 'calculate average speed' repeats the name without answering what a caller needs to know.",
    "Follow the style the project uses, and update the docstring if the function's promises change. Do not add boilerplate sections when the signature and a short explanation already tell the reader enough."
  ] },
  "c:ruff-lint-and-format": { paragraphs: [
    "A linter spots suspicious code, such as an unused import; a formatter adjusts the layout, such as line breaks and spacing. Ruff can do both. `ruff check` reports lint issues and `ruff format` writes consistent formatting. Use `ruff format --check` to report formatting differences without editing files.",
    "Put shared rules in the project's configuration so contributors and CI agree about what passes. Review changes made by automatic fixes rather than assuming every suggested edit matches what you meant.",
    "A clean check means the code meets the selected rules, not that it produces correct results. Keep tests for behavior: cleanly formatted code can still calculate the wrong average."
  ] },
  "c:type-checking-in-ci-mypy-or-pyright": { paragraphs: [
    "A static type checker reads code without running it. It can catch a call like `total('five')` if `total` expects an integer. Mypy and Pyright use annotations and control flow to find inconsistencies. CI, short for continuous integration, can run the same checker on every change.",
    "Use a shared configuration and select the Python version your project supports. Otherwise a contributor's computer and CI may disagree about valid syntax or library types. Start with clear public functions and add checks elsewhere as you go.",
    "Type checking is not a guard against malformed incoming JSON or rows in a file. Parse and validate those values while the program is running too."
  ] },
  "c:pre-commit-hooks": { paragraphs: [
    "A Git hook runs at a particular point in your workflow. A pre-commit hook can run before Git records a commit, catching a basic mistake while the change is fresh. The `pre-commit` tool lets a project declare shared hooks and manage their environments.",
    "Use quick checks such as formatting and linting on changed files. If a formatter changes a file, review the change, stage it, and try the commit again. Very slow hooks make every small edit harder to save.",
    "Local hooks may not be installed and can be skipped. Keep important checks in CI too rather than assuming all commits went through the same local checks."
  ] },
  "c:ci-for-python-projects": { paragraphs: [
    "Continuous integration runs project checks automatically when someone proposes or pushes a change. A clean runner installs dependencies and runs tests, linting, or type checking using commands the project documents. It can reveal things your computer accidentally supplied, such as an undeclared package.",
    "Test the versions and platforms you actually promise to support. If your project supports two Python versions, a matrix can run the same test job on each one and show which fails. Make sure failures are visible before a change merges.",
    "Use small, safe sample data for tests, particularly for data projects. A test for parsing a dataset should not need private production data or print credentials to run."
  ] },
  "c:reviewing-code": { paragraphs: [
    "Code review asks whether a change solves the right problem and whether someone can maintain it later. Start with an example of expected behavior. Then check the normal case, what happens at the edges, and whether failures are visible. A passing test is useful only if it checks something relevant.",
    "For a model change, ask whether training accidentally used information from the evaluation set, whether the units and array dimensions match, and whether the metric measures the intended result. A model can look better simply because the split was wrong.",
    "Give specific feedback with a reason or failing example. Prioritize a wrong answer or missing test over a personal preference about formatting."
  ] },
  "c:intention-revealing-names": { paragraphs: [
    "A useful name tells the reader why the value exists. In `distance / elapsed_seconds`, you can see what the divisor means and which unit it uses. A name like `x` forces you to hunt for the definition unless its meaning is obvious from a tiny local calculation.",
    "Distinguish values that have the same type but different roles: `training_accuracy` and `validation_accuracy` may both be floats, but comparing the wrong one changes the conclusion. For functions, a verb such as `load_scores` tells callers what happens.",
    "Use words the project already uses and add detail when it prevents a mistake. The goal is a clear clue, not the longest possible name."
  ] },
  "c:small-functions-one-level-of-abstraction": { paragraphs: [
    "A function is easier to read when you can describe its main job in one sentence. A `build_report` function might load scores, summarize them, and save the report. Those steps are at one level: each name describes a step in the workflow.",
    "If that same function also loops over individual bytes just to decode one file, the reader jumps from the whole workflow to a tiny implementation detail. Move decoding to a focused helper when it makes the main steps easier to see or test.",
    "Do not extract every line. A small calculation can be clearer where it is used than behind several names. Extract when the new function expresses a meaningful piece of work."
  ] },
  "c:recognising-code-smells": { paragraphs: [
    "A code smell is a clue that a design might cause problems. Seeing the same discount rule in three functions is a smell because fixing it in only one place could give inconsistent prices. A long function or a lot of global state is a clue too, not proof that the code is broken.",
    "Ask what makes the current code risky. If one change really must always update all three copies, one shared rule and a test can help. If the copies represent different rules that happen to look alike, joining them could create a new problem.",
    "Improve code in steps you can verify. A small fix with tests generally gives more confidence than a large rewrite that also changes behavior."
  ] },
  "c:safe-refactoring-steps": { paragraphs: [
    "Refactoring changes how code is arranged, not what callers observe. Extracting a helper for a repeated calculation is a refactor if it returns the same answers and fails in the same situations. Adding a new rule is a behavior change, even if the code also becomes cleaner.",
    "Run relevant tests to establish a baseline, make one small structural change, then run them again. For a report generator, compare what it writes and what errors it reports, not just whether the function returns.",
    "If you discover a bug, add a test that shows the problem and fix it separately where practical. Keeping the two changes distinct makes it easier to tell why an output changed."
  ] },
  "c:simple-versus-easy": { paragraphs: [
    "Easy means quick or familiar to do right now. Simple means a reader does not have to untangle many things to understand it. Adding a global flag may be easy today, but it can make several unrelated functions behave differently in hard-to-predict ways.",
    "Passing an explicit option to the one function that needs it might take an extra edit now. In return, a reader can see when behavior changes and tests can try both settings independently.",
    "Simplicity does not mean adding a framework or layers for future possibilities. Pick the most straightforward design that meets today's needs, makes failures clear, and costs little to understand later."
  ] },
  "c:yagni-kiss-and-dry-trade-offs": { paragraphs: [
    "YAGNI means 'You Aren't Gonna Need It': don't build for an imagined requirement. KISS favors a solution people can understand. DRY means 'Don't Repeat Yourself': keep one authoritative version of knowledge that must stay in sync.",
    "Imagine two nearly identical calculations for shipping and refunds. If they follow separate rules that happen to match today, one shared function could wrongly tie the rules together. But repeating the one tax rule in every checkout path means a tax change can easily miss a path.",
    "Ask whether the copies must always change together. Keep genuinely shared rules in one place, but do not add knobs and layers merely to remove a few repeated lines."
  ] },
  "c:comments-explain-why": { paragraphs: [
    "Use code to show what happens and comments to explain why a surprising choice is necessary. `age_days >= 7` already shows the boundary. A comment can explain why the seventh day matters, such as a source system only finishing reconciliation once per week.",
    "In data work, a good comment might explain why a time-based split prevents training on future information or why a missing reading cannot be treated as zero. Include the unit or assumption where a reader might otherwise guess wrong.",
    "If a clearer name can replace the comment, improve the name. Update or remove comments when the reason changes; an old explanation can be more misleading than silence."
  ] },
  "c:solid-the-python-way": { paragraphs: [
    "SOLID is a set of five design guidelines. Single responsibility keeps a component focused. Open/closed favors adding an option without rewriting stable code. Liskov substitution means a replacement honors the same promises. Interface segregation means callers depend only on what they use. Dependency inversion means important logic depends on a contract, not one particular tool.",
    "Think of evaluating a model. The evaluator can ask for a `predict` operation without knowing how the model was stored. A replacement predictor should accept the agreed inputs and return the same kind of result. A function or small protocol can express this without a hierarchy of classes.",
    "Use the principles to make changes and tests easier. If a direct function communicates the job and there is nothing useful to swap, extra interfaces can make the program harder to read."
  ] },
  "c:dependency-injection-without-a-framework": { paragraphs: [
    "A dependency is something your code needs to do its job, like a clock, predictor, or file reader. Dependency injection means receiving that thing as an argument instead of creating it inside. For example, `is_expired(deadline, now)` can compare a deadline against a supplied time.",
    "The real program supplies the current time. A test supplies a fixed time to check the exact deadline without waiting. The input is visible at the call site rather than hidden in a global value that tests have to replace.",
    "You do not need a framework. Construct real dependencies near the program's entry point and pass them to the code that needs them. Start with dependencies that are slow, hard to control, or genuinely interchangeable."
  ] },
  "c:functional-core-imperative-shell": { paragraphs: [
    "Put calculations in a core and keep real-world actions in a shell. A report's core could accept a list of scores and return the average. Its shell opens a file, parses the scores, calls the core, and writes the output. The core does not need to know those paths.",
    "A pure core returns the same answer for the same inputs and does not change outside state. You can test it by passing three numbers, without creating any files. Pass the time or a random seed explicitly when it affects the result.",
    "The shell still needs tests and good error handling. A pure average cannot tell you whether your file is missing; the shell should report that problem instead of supplying a made-up list."
  ] },
  "c:hoisting-i-o": { paragraphs: [
    "I/O is work that reads or writes outside your code, such as opening a file, calling a server, or saving a row to a database. Hoisting I/O means moving that work to a clear boundary instead of hiding it inside a calculation. For example, pass scores into `average(scores)` instead of opening a file inside it.",
    "The caller can then see where the program might wait or fail. A test can use `[1, 2, 3]` without creating a file, and the file-reading code can report which path could not be opened.",
    "Moving I/O does not mean reading everything at once. If a file is huge, open it at the boundary and pass an iterator or batches to the calculation, being clear about when the file closes."
  ] },
  "c:parse-don-t-validate": { paragraphs: [
    "Imagine reading `batch_size = '32'` from a settings file. You could check that the text looks like a positive integer and then keep handing the text to other functions. Parsing instead turns it into a usable setting that already holds the integer `32`.",
    "The idea is to check the rules during conversion and keep the result in a form that represents those rules. A function receiving validated settings can use `batch_size` without repeatedly wondering whether it was missing or negative. Reject invalid input near the point where it arrived.",
    "This does not mean skip validation. It means store the validated result and make it harder to pass unchecked values by accident. Report which field failed and what was expected."
  ] },
  "c:deep-modules-and-information-hiding": { paragraphs: [
    "A deep module does useful work behind a small interface. For example, `load_scores(path)` might handle encoding, column names, and missing values. Callers learn one operation instead of repeating all the file-format decisions themselves.",
    "Information hiding means keeping choices that callers do not need out of the public interface. You can change the internal parser later if the promised result stays the same. Do not hide important facts such as whether the function loads the whole file or can report invalid rows.",
    "A helper that only forwards arguments to another function may add a name without simplifying anything. Build an interface when it removes real details that callers should not have to manage."
  ] },
  "c:designing-small-hard-to-misuse-apis": { paragraphs: [
    "An API is the part of your code other code can call. It should make the correct call easy to recognize. `schedule(delay_seconds=30)` tells the reader more than `schedule(30)`, and checking that the delay is nonnegative prevents a confusing failure later.",
    "Design inputs and outputs around the smallest set of operations callers need. Say who owns a file or connection and what happens on failure. A clear `ValueError` for a negative duration is more helpful than a number that looks like a valid result.",
    "Try the API from a caller's point of view. Write a realistic example and test the most likely mistake, such as empty input or mixing seconds and minutes."
  ] },
  "c:strategy-with-first-class-functions": { paragraphs: [
    "A strategy is one way to perform a job. Your evaluation loop might accept a scoring function, so the same loop can use accuracy in one run and a different metric in another. Python lets you pass functions as values, so this often needs no special classes.",
    "For example, `evaluate(labels, predictions, score=accuracy)` passes the function itself. Inside, `score(labels, predictions)` runs whichever strategy was supplied. Both strategies should accept the inputs and return the kind of result the evaluator expects.",
    "Document what strategies are allowed to do and what they return. Use a class or protocol when they genuinely need state or several related operations, not simply to use the pattern."
  ] },
  "c:factory-and-registry": { paragraphs: [
    "A factory creates an object for you. A registry is a map of names to supported creators or implementations. For example, a registry might map `'csv'` to a CSV reader and `'json'` to a JSON reader; a factory looks up the chosen name and builds the reader.",
    "Pass the configuration to the factory and have it report an unknown name with the supported choices. Keeping allowed names explicit is safer and easier to understand than turning arbitrary text into import paths or executable code.",
    "Use the pattern when you already have alternatives that need a shared creation point. For just one reader, calling its constructor directly may be enough."
  ] },
  "c:adapter-and-facade": { paragraphs: [
    "An adapter changes the shape of an interface to match what your program expects. If a library returns probabilities in an array but your app expects `{label: probability}`, an adapter can turn one into the other. The rest of the app can then keep using its familiar format.",
    "A facade simplifies access to several pieces. A `generate_report()` facade might load data, compute a summary, and export it through one entry point. An adapter answers 'how do I make these interfaces fit?'; a facade answers 'can I offer a simpler way to use this?'.",
    "A wrapper should still communicate important costs and failures. Do not turn a failed prediction into a number that looks valid or hide that an innocent-looking call performs a slow network request."
  ] },
  "c:observer-and-pub-sub": { paragraphs: [
    "Both patterns let interested code react to something that happened. With an observer, an object might keep a list of listeners and call them when a run finishes. With publish/subscribe, the producer can publish `run_finished` to a topic and a separate system forwards it to subscribers.",
    "The benefit is that the run code does not need to know each recipient. One listener can record a metric and another can send a notification. Decide whether the run waits for listeners, whether delivery is ordered, and what happens if a listener fails or receives the same event twice.",
    "For a single action that must succeed before returning, a direct call often tells the story better. Add subscriptions when independent reactions justify the extra coordination."
  ] },
  "c:command-and-undo": { paragraphs: [
    "A command packages an action together with the information it needs. A command representing 'rename this note' can hold the note ID and the new name. Another part of the code can run the command later, queue it, or record it in a history.",
    "To undo the rename, the command needs the old name or another reliable way to restore it. Some real actions are not reversible: a sent email cannot be unsent just by removing a command from history. A follow-up action may compensate, but it is not the same as undo.",
    "Decide what happens if a command is run twice or fails after doing part of its work. Add this structure when history, queueing, or undo is a real requirement."
  ] },
  "c:module-globals-instead-of-singletons": { paragraphs: [
    "A singleton pattern tries to make just one instance of a class available. Python often does not need a special class for that: normal imports reuse a module within an interpreter, so a module-level constant such as `DEFAULT_BATCH_SIZE` is already shared there.",
    "A module can also hold a shared object if you deliberately want one, but changing that object can affect unrelated callers and tests. It is not automatically shared between separate worker processes.",
    "Constants are a simple use of module globals. For mutable clients or settings that differ by run, pass them as inputs so the code and tests can control which one they use."
  ] },
  "c:plugin-systems": { paragraphs: [
    "A plugin is an optional piece of code that adds behavior the main program did not hard-code. A report tool could support external formatters through a contract like `render(report) -> str`. The main program needs to know that contract, not each plugin's internals.",
    "Start with a named registry for plugins you control. For installed packages, entry points can advertise implementations that your program discovers by group and name. Define how you handle duplicate names, unsupported versions, and loading errors.",
    "Loading a plugin runs code. Only load plugins from sources you trust, and explain what they are allowed to do. A plugin system is useful when others actually need to extend the program independently."
  ] },
  "c:ports-and-adapters-hexagonal": { paragraphs: [
    "In this design, a port describes what the main logic needs, and an adapter makes a real tool fit that description. For example, the core needs `save_run(run)`, not a specific SQL library. A database adapter implements `save_run`; a test can use a dictionary-backed adapter.",
    "The core can make the same decisions when storage changes. Infrastructure such as a CLI or web route can also be an adapter that calls the core, giving it data in a form it expects. The hexagon name describes the diagram, not a required number of interfaces.",
    "Use this where separating a meaningful boundary simplifies tests or change. A small script with one database call may not need the extra layers."
  ] },
  "c:domain-modelling": { paragraphs: [
    "The domain is the part of the world your software is about. For an experiment tracker, useful concepts might be a run, a dataset version, and the state of a run. Modeling means giving these ideas names and representing the rules that keep them sensible.",
    "For instance, a run might move from `PENDING` to `RUNNING` to `DONE`. Decide whether a done run can restart and what fields must exist when it finishes. A rule you want to hold for every valid run is called an invariant.",
    "Model the distinctions that prevent mistakes, such as seconds versus minutes or training data versus test data. Test both valid actions and invalid ones. Do not model incidental details that the program never uses."
  ] },
  "c:repository-pattern": { paragraphs: [
    "A repository is an interface for storing and finding objects in your application. Code can call `get_run(run_id)` rather than write SQL at every call site. A database-backed repository handles queries; a simpler test version can use a dictionary.",
    "Decide what `get_run` does when there is no match and whether `save_run` commits or just stages a change. These details are part of the promise callers rely on, even though they do not need to know the SQL.",
    "Use the pattern when it makes a real boundary easier to understand. Do not hide expensive queries or transaction boundaries, and prefer one direct query in a tiny script if an extra layer would not help."
  ] },
  "c:service-layer": { paragraphs: [
    "A service-layer function coordinates one thing a user wants to do. `start_training(request)` might validate the request, create a run, save it, and ask a job runner to start. A web route and a command-line tool can both call that same workflow.",
    "Keep individual rules where they make sense: a run can enforce valid state changes, and a calculation can live in its own function. The service combines those pieces and decides what happens when one step fails.",
    "Consider partial success. If the run was saved but the job could not be scheduled, report that state clearly and decide whether to mark it failed or retry. Do not imply the whole operation worked."
  ] },
  "c:unit-of-work": { paragraphs: [
    "A unit of work gathers changes that should succeed or fail together. If saving a run also writes its initial status, the two database writes can share one transaction. Commit both when everything succeeds; roll both back if one step fails.",
    "The unit of work can let several repositories share the same session and make the commit decision in one place. Keep it short so the database does not have to hold locks or other resources while your program waits.",
    "A database rollback cannot take back a request already sent to an external service. Plan separately for that case, and avoid treating independent systems as if they were covered by one database transaction."
  ] },
  "c:events-and-a-message-bus": { paragraphs: [
    "An event is a fact that already happened, such as `RunFinished(run_id=42)`. A message bus delivers it to handlers. One handler can update a dashboard and another can prepare a notification without the training code calling each one directly.",
    "Delivery can happen immediately in the same process or later through a queue. With a queue, plan for retries, duplicates, or messages arriving in a different order. For example, a handler setting a run to `DONE` can be written so a duplicate event leaves the run in the same state.",
    "Choose events when independent reactions benefit from being separated. If the caller must know that one action happened before returning, an explicit function call may be easier to reason about and debug."
  ] },
  "c:configuration-from-the-environment": { paragraphs: [
    "The same program can run on a laptop, in testing, and in production without editing source code. Give each deployment its own values, such as `LOG_LEVEL` or an API base URL, through environment variables or another documented configuration source.",
    "Read them once at startup and build a settings object with proper types. If the base URL is required and missing, stop with a clear error naming the setting. Pass the resulting settings into components so they do not each invent a different default.",
    "Treat credentials separately from ordinary options. Use deployment-appropriate secret storage, avoid exposing values in logs, and test the startup behavior for missing and invalid settings."
  ] }
});

Object.assign(window.PYTHON_CONCEPTS, {
  "c:collections-deque-counter-defaultdict-chainmap-n": { paragraphs: [
    "The `collections` module supplies containers for jobs that come up often. `Counter` counts occurrences, so the example finds two cats and one dog. A `defaultdict(list)` starts a new list when you first look up a missing key, useful for grouping scores by label.",
    "A `deque` is a double-ended queue: add at one end and remove at the other without shifting a whole list. A `namedtuple` is a tuple whose items have names, so `point.x` can be clearer than `point[0]`. Its field assignments are fixed like an ordinary tuple.",
    "A `ChainMap` looks through dictionaries in order without combining them. Put overrides before defaults to find the override first; writes go to the first dictionary. Use the specialized container that fits your job, or stick with plain lists and dictionaries when they suffice."
  ], code: `from collections import Counter
labels = ["cat", "dog", "cat"]
print(Counter(labels))  # Counter({'cat': 2, 'dog': 1})` },
  "c:heapq-and-bisect": { paragraphs: [
    "`heapq` helps when you repeatedly need the smallest item, such as the next job with the lowest priority number. Turn a list into a heap with `heapify`, then use `heappush` and `heappop`. The first item is the smallest, but the rest of the list is not necessarily sorted.",
    "`bisect` answers a different question: where does a new item belong in a list that is already sorted? `bisect_left([10, 20, 30], 25)` gives `2`, the position just before `30`. You can insert there to maintain order.",
    "Finding the position does not require scanning the whole list, but inserting can still shift many items. Choose a heap for repeated next-item selection and bisection for locating positions in sorted data."
  ] },
  "c:pathlib": { paragraphs: [
    "`Path` represents a file or directory location. `Path('data') / 'scores.txt'` joins two pieces using the rules of your operating system. The resulting object can open the file, list a directory, or create one with `mkdir`. It does not create or open anything just by being constructed.",
    "In the example, `path.open(encoding='utf-8')` opens the file as text and `readline()` reads its first line. The `with` block closes the file afterward. To try it, create a `data` folder with `scores.txt` under the directory you run the script from.",
    "A file can disappear after an `exists()` check, or you may lack permission to read it. Handle failures from the actual operation. If outside input chooses a path, restrict access to files your application is supposed to read or write."
  ], code: `from pathlib import Path
path = Path("data") / "scores.txt"
with path.open(encoding="utf-8") as file:
    first = file.readline()` },
  "c:datetime-and-zoneinfo": { paragraphs: [
    "A `datetime` holds a date and a clock time. Without time-zone information it is naive: `09:00` in London need not be the same instant as `09:00` in New York. An aware datetime has the zone information needed to interpret it.",
    "`zoneinfo.ZoneInfo('America/New_York')` supplies local rules, including daylight-saving changes. On a clock-change day, a local time may occur twice or not at all, so attaching a zone is not proof that outside input was unambiguous. Windows may require the `tzdata` package to provide these zone rules.",
    "Store or exchange an unambiguous time, commonly in UTC, and convert it for display. Use a named zone when the answer depends on a place's local clock rules rather than a fixed offset."
  ] },
  "c:json-csv-and-the-pickle-warning": { paragraphs: [
    "JSON is text for nested data, such as `{\"name\": \"baseline\", \"scores\": [1, 2]}`. Use `json.load` to read it from a file. JSON object keys are strings and use double quotes. CSV represents rows and columns; use `csv.reader` so a comma inside a quoted field does not split the field.",
    "Open CSV text files with `newline=''` and an explicit encoding such as UTF-8. The reader normally gives you strings, so convert a score to a number and check for missing fields before calculating with it.",
    "Pickle saves Python objects in a Python-specific format and can execute code while loading. Never load an untrusted pickle or model artifact. For outside data, prefer a data-only format, enforce size limits, and check its contents."
  ] },
  "c:regular-expressions": { paragraphs: [
    "A regular expression is a pattern for finding or checking text. In Python's `re` module, `r'\\d+'` means one or more digits. The `r` makes it a raw string so Python leaves the backslash for the pattern engine.",
    "`re.search` looks anywhere; `re.match` starts at the first character; `re.fullmatch` requires the whole string to fit. With the digit pattern, `'Order 42'` works for `search`, and `'42x'` works for `match` but not for `fullmatch`.",
    "Use ordinary string methods when they are enough, such as `startswith` for a fixed prefix. Test invalid and long inputs. Complicated patterns with nested repetition can take a long time, and regex is not a substitute for a real JSON or CSV parser."
  ] },
  "c:argparse": { paragraphs: [
    "`argparse` helps turn a terminal command into Python values. A program could accept `python report.py scores.csv --limit 5`. You declare `scores.csv`'s position as a required argument and `--limit` as an option with `type=int`, then call `parse_args()` to get the values.",
    "Python can then reject `--limit five` and show usage automatically. Give arguments helpful names and descriptions so `--help` explains the command. Check rules involving more than one option after parsing, such as requiring an output path when exporting.",
    "Put parsing in `main()` and pass plain values to the rest of your program. You can then test the report logic without a terminal and test the command separately for useful failure messages and exit codes."
  ] },
  "c:subprocess-safely": { paragraphs: [
    "`subprocess.run` lets Python start another program and wait for it. Pass a list beginning with the executable followed by its arguments: each argument is a separate item, even if it contains spaces. Choose the executable in your code instead of composing a command string from outside text.",
    "Use `check=True` when a nonzero exit means failure, and set a sensible `timeout`. Capture output only if you need it; storing huge output in memory can be costly. Report the failed program and operation rather than continuing as though it worked.",
    "Keep shell parsing off for normal executables and validate arguments for the program you are calling. Windows batch files need special care because the operating system can use a shell for them. If an external tool is not needed, a Python library may be simpler."
  ] },
  "c:unicode-bytes-and-encodings": { paragraphs: [
    "A `str` holds text, while `bytes` holds the numbers used to store or transmit it. An encoding is the rule book for going between them. In UTF-8, the accented letter in `café` takes two bytes even though it is one Unicode code point in the string shown below.",
    "`text.encode('utf-8')` turns text into bytes; `data.decode('utf-8')` turns those bytes back into text. They agree in the example because both sides use the same encoding. A file reader can do this decoding for you when you give it `encoding='utf-8'`.",
    "Guessing the wrong encoding can raise an error or turn readable text into strange characters. Find out what encoding the source uses. Only replace invalid characters deliberately; if exact contents matter, report the problem instead."
  ], code: `text = "café"
data = text.encode("utf-8")
print(data.decode("utf-8") == text)  # True` },
  "c:how-import-works": { paragraphs: [
    "An import makes code from another module available. With `import math`, you get a name for the module; `math.sqrt(9)` uses one of its functions. With `from math import sqrt`, the name `sqrt` is available directly.",
    "On the first normal import, Python finds and loads the module, then stores it in `sys.modules`. A module's top-level instructions run during loading. Reusing an imported function does not run all that code again, so do not put an expensive experiment at the top level.",
    "A local `math.py` can hide the standard `math` module depending on the search path. Two modules importing each other can also see names before they exist. Rename a conflicting file or move truly shared code to a module both can import."
  ] },
  "c:absolute-versus-relative-imports": { paragraphs: [
    "An absolute import names the package from the top: `from myproject.data import load`. A relative import uses leading dots to refer to the current package: `from .data import load` starts in this package and `from ..utils import clean` starts one package level up.",
    "Relative imports depend on a package context. Running an individual file directly may not give it one. From an environment that can see the package, use `python -m myproject.report` to run its report module with that context.",
    "Follow the project's convention. If an import succeeds only from one accidental location, check how the package is installed or how the program starts before editing Python's search path."
  ] },
  "c:src-layout-versus-flat-layout": { paragraphs: [
    "Python projects can place their importable package at the root, like `myproject/__init__.py`, or inside a source directory, like `src/myproject/__init__.py`. The first is a flat layout. The second keeps the package apart from tests, project files, and documentation.",
    "With a flat layout, tests started at the project root may import straight from the checkout even when the built package is missing a file. A `src` layout makes that accidental import less likely and encourages installing the package in the environment.",
    "Either layout can work with a suitable build configuration. Test the installed distribution for releases so you check what users will actually receive, not just what happens to be on your machine."
  ] },
  "c:pyproject-toml": { paragraphs: [
    "`pyproject.toml` is a standard project configuration file. Its `[project]` section can describe the project name, supported Python versions, and dependencies. `[build-system]` identifies the tool and requirements used to build a distribution. Tools can also put their own settings under `[tool]`.",
    "Think of dependency entries as rules, such as 'use versions from this supported range.' A lockfile records the particular packages and versions a dependency tool chose within the rules. Editing project metadata and updating a lockfile are related but different steps.",
    "List what the project actually needs and separate optional or development groups where appropriate. Use the project's documented tool to apply changes instead of assuming one example fits every build system."
  ] },
  "c:virtual-environments": { paragraphs: [
    "A virtual environment gives a project its own installed packages. One project can use a newer library while another uses an older one, without either installation replacing the other. It does not stop code from accessing the rest of your computer and is not a security sandbox.",
    "In an uv-managed project, `uv sync` prepares the environment from the project configuration and lockfile. `uv run pytest` runs pytest inside that project environment, assuming the project declares it as a test dependency. You do not have to activate the environment manually to use `uv run`.",
    "Share the dependency declarations and the lockfile when the project uses one, rather than committing the environment directory. Someone else can then recreate the environment for their machine."
  ] },
  "c:locking-dependencies-with-uv": { paragraphs: [
    "Suppose your project allows several releases of a library. A dependency resolver chooses versions of that library and the packages it needs. In an uv project, `uv lock` records that resolution in `uv.lock`. `uv sync` installs what the current project environment needs from the lock.",
    "A new package release does not automatically replace a valid locked version. Review intentional updates, and use `uv lock --check` to verify that the lock matches project metadata without changing it. Commit the lock for applications that should use the same resolved setup.",
    "Package versions are only part of reproducibility. To recreate a training result, also record the dataset version, preprocessing, random seeds, and any hardware or runtime details that affect output."
  ] },
  "c:entry-points-and-console-scripts": { paragraphs: [
    "A console script is a friendly command for an installed package. In `pyproject.toml`, a `[project.scripts]` entry like `report = 'myproject.cli:main'` tells the installer to make a `report` launcher that calls the `main` function in `myproject.cli`.",
    "After installation, users type `report` instead of remembering the module path. The entry-point function should parse options, call the actual report logic, and report a meaningful exit status. It usually takes no function arguments; command arguments come from the process.",
    "Test the installed command too. An import test can pass even if the script is not declared correctly or the package is missing something the launcher needs."
  ] },
  "c:publishing-to-pypi": { paragraphs: [
    "PyPI is a public index where people can find and install Python distributions. Publishing means building a package artifact, checking it, and uploading it to an index. A wheel is a distribution ready to install; a source distribution contains source for building the project.",
    "Test the built package in a clean environment and inspect which files are included. Make sure the name, license, version, and dependencies are correct, and that no secrets, private data, or large unintended files are included. TestPyPI can be used for a rehearsal.",
    "Prefer Trusted Publishing when the project and build system support it, or use appropriately protected credentials. If only your team needs the package, a public upload is not required."
  ] },
  "c:semantic-versioning": { paragraphs: [
    "Semantic Versioning gives the three numbers in `2.4.1` a meaning: major, minor, and patch. Once the public API is stable, a patch such as `2.4.2` normally fixes compatible behavior; a minor such as `2.5.0` adds compatible functionality; a major such as `3.0.0` can break existing callers.",
    "Not every Python project promises SemVer, and versions starting with `0` are allowed to change more freely under that convention. Read the specific package's release notes and compatibility policy before upgrading.",
    "A version number tells you what the publisher intends, not whether your program still works. Run relevant tests after dependency updates and review changes that affect your use."
  ] },
  "c:pytest-basics": { paragraphs: [
    "A test is code that checks a small promise. Pytest discovers conventionally named test files and functions such as `test_mean`. Use `assert` to show the expected result. The example uses `pytest.approx` for numeric comparison so small floating-point rounding differences do not make an otherwise correct result fail.",
    "Sometimes success means rejecting invalid input. `with pytest.raises(ValueError):` tells pytest the code inside must raise that specific error. In the example, `float('invalid')` is supposed to fail, so raising `ValueError` makes the test pass.",
    "Put the example in `test_scores.py` and run it with `uv run pytest test_scores.py` in a project with pytest installed. Test one clear expectation at a time and include important boundaries, not only inputs you already know will succeed."
  ], code: `import pytest
def test_mean():
    assert (1.0 + 2.0) / 2 == pytest.approx(1.5)
def test_invalid_number():
    with pytest.raises(ValueError):
        float("invalid")` },
  "c:fixtures-and-scopes": { paragraphs: [
    "A fixture is reusable test setup. Define one with `@pytest.fixture`, then give the test an argument with the same name. A fixture called `scores` can return a small list, and pytest supplies that list to `test_mean(scores)` without the test calling the fixture directly.",
    "A fixture can use `yield` to hand a resource to the test and put cleanup afterward. Scope controls how often the fixture is created. The default function scope gives each test fresh setup; module or session scope can share a costly resource.",
    "Share only things that are safe to share. If one test clears a list and the next expects it full, the tests should get separate lists or explicitly reset state."
  ] },
  "c:parametrize": { paragraphs: [
    "Parametrization runs one test with several inputs and expected outcomes. For example, use `@pytest.mark.parametrize('text, expected', [('1', 1), ('0', 0)])` above a test that checks integer parsing. Pytest reports the individual cases, so you can see exactly which one failed.",
    "Choose cases that teach you something different, such as zero, a negative number, and a value at a defined limit. Write expected outcomes from the rule you intend, not by calling the same code a second time.",
    "Pytest does not copy parameter values for you. If a test mutates a list shared across cases, a later case can see that change. Use fresh test data for cases that modify it."
  ] },
  "c:monkeypatch-and-tmp-path": { paragraphs: [
    "Pytest's `tmp_path` gives a test a temporary directory where it can safely make a file like `tmp_path / 'scores.csv'`. It lets you test file reading without changing a real data folder or relying on a particular computer.",
    "The `monkeypatch` fixture makes temporary changes and restores them after the test. For example, `monkeypatch.setenv('BATCH_SIZE', '8')` lets you exercise startup configuration without permanently changing the environment. It can also replace an attribute where your code looks it up.",
    "Patch the smallest thing you need to control. For a file reader, use a real test file if that is what exercises the behavior. Replacing the whole reader with a fake can leave the parsing bug untested."
  ] },
  "c:unittest-mock-where-to-patch-autospec": { paragraphs: [
    "A mock temporarily stands in for something your code calls. Patch the name used by the code under test. If `report.py` does `from client import fetch`, patch `report.fetch`: that is where the report finds the function even though its original definition lives in `client`.",
    "Pass `autospec=True` to make the substitute follow the real callable's signature, so tests can catch wrongly named or extra arguments. You can set a result or inspect a call without actually contacting a service.",
    "Mock an external boundary when the real operation is slow or hard to control. Test real integrations separately. Mocks of every internal helper tend to break during harmless refactoring and can miss a broken real connection."
  ] },
  "c:fakes-stubs-and-mocks": { paragraphs: [
    "A stub gives a fixed answer, like a predictor that always returns `'cat'`. A fake is a small working replacement, like a repository backed by a dictionary instead of SQL. A mock records interactions so you can check that a notification function was called with the right run ID.",
    "Choose based on what you need to prove. If the test only needs a known response, use a stub. If it needs to save and read values, a fake helps. If calling something exactly once is the requirement, an interaction check can make sense.",
    "A fake database may not enforce uniqueness or transactions like the real one. Keep integration tests for important rules that substitutes cannot reproduce."
  ] },
  "c:property-based-testing-with-hypothesis": { paragraphs: [
    "An example test checks one input. A property test checks a rule across many generated inputs. With Hypothesis, a strategy can generate lists of integers and a property can check that reversing any such list twice gives the original list.",
    "State which inputs are allowed and what should always be true. If a failing input is found, Hypothesis tries to shrink it to a simpler example, often making the edge case easier to understand. A small counterexample can expose a mistake you would not think to write by hand.",
    "Check real promises rather than copying the code under test. A test for converting scores to text and back should account for the precision the format actually guarantees. Keep a direct regression test when it helps explain a discovered issue."
  ] },
  "c:coverage-and-branch-coverage": { paragraphs: [
    "Coverage measures which parts of the program your tests executed. Line coverage may show a line with an `if` ran, while branch coverage asks whether tests took both paths. A test that uses a valid score does not show what happens when the score is missing.",
    "Use the report to find a gap, then write a test with a clear expected answer or error. For a file loader, exercising the missing-file path is useful only if the test checks that the failure is reported correctly.",
    "High coverage does not prove behavior is correct. Think of it as a map of unvisited code, not a score to maximize by executing lines without checking their results."
  ] },
  "c:test-driven-development": { paragraphs: [
    "Test-driven development is a short loop: write a test that fails, make it pass, then improve the code while it still passes. For example, start with a test saying `parse_score('0')` returns `0.0`, then add just enough behavior to satisfy the promise.",
    "Run the new test before implementing. Check that it fails because the behavior is missing, not because you imported the wrong module. After it passes, simplify the code and rerun the tests to make sure you kept the result.",
    "You can still explore an idea in a notebook or prototype. Once the behavior matters to other code, build a small check that will catch it if a future edit breaks it."
  ] }
});

Object.assign(window.PYTHON_CONCEPTS, {
  "c:attribute-lookup-order": { paragraphs: [
    "An attribute is a named value or behavior you access with a dot, as in `run.name`. For ordinary instance access, Python finds the first matching class entry along the method resolution order, the sequence in which it checks the class and its bases. Whether that entry is a descriptor affects what happens next.",
    "A descriptor is a class-level object that can control attribute access. A data descriptor such as a property gets first chance to supply the value. Otherwise Python tries the instance's own dictionary if it has one, then uses the class entry. A regular method is a non-data descriptor, so an instance value can hide it.",
    "If normal access raises `AttributeError`, Python can call `__getattr__` as a fallback. This is why `run.score` can compute a result rather than just read a stored field. Most classes should let the default rules do this work."
  ] },
  "c:writing-descriptors-with-set-name": { paragraphs: [
    "A descriptor is an object you put on a class to control how an attribute is read, set, or deleted. A reusable descriptor could enforce positive values on both `width` and `height`, rather than repeating one setter per field. It supplies methods such as `__get__` and `__set__`.",
    "During class creation, Python calls the descriptor's `__set_name__(owner, name)` if it provides that method. The descriptor can use `name` to choose where each instance will store its value. A descriptor with `__set__` or `__delete__` is a data descriptor and takes priority over an instance field of the same name.",
    "Store a rectangle's actual width on that rectangle, not as a single value on the descriptor shared by every rectangle. If you need special behavior for just one field, a property is usually easier to read."
  ] },
  "c:getattr-versus-getattribute": { paragraphs: [
    "Reading `obj.name` starts with `__getattribute__`. If the ordinary lookup fails with `AttributeError`, Python can call `__getattr__`. Use the latter when you only want to provide something the object does not already have, such as a legacy attribute name.",
    "If you override `__getattribute__`, a read such as `self.data` inside it calls the same override again. Unless you deliberately handle that recursion, it can run until Python raises an error. Delegate normal lookups with `object.__getattribute__(self, name)` or an appropriate superclass call.",
    "Raise `AttributeError` for a name you do not provide. Do not assume built-in syntax follows precisely the same path; `len(obj)` has special rules for finding `__len__`."
  ] },
  "c:init-subclass-registries": { paragraphs: [
    "When a new subclass is defined, Python can call the parent's `__init_subclass__` hook. This happens when the class is created, not each time you make an instance. A base reader class can, for example, register a new child class under the name `'csv'`.",
    "The hook can consume the registration keyword it understands and pass remaining keywords to `super().__init_subclass__(**kwargs)` so other bases can do their setup. Decide what happens if a second class claims the same name.",
    "A registry holds the classes themselves and registration runs only once their definitions are loaded. For a few known choices, an explicit dictionary may be easier than automatic registration; do not load untrusted code to populate it."
  ] },
  "c:metaclasses-and-when-not-to-use-them": { paragraphs: [
    "A class creates instances: `Report()` creates a report object. A metaclass is one level up: it helps create the class object `Report` itself. `type` is the default metaclass. A custom one can inspect or change the class's attributes during creation.",
    "This can be helpful when a framework needs to enforce a rule across many related classes. It can also make code surprising, and multiple inheritance can fail if base classes use incompatible metaclasses.",
    "Ask how much control you need. A class decorator can adjust one class after creation, and `__init_subclass__` can handle many rules for a family's new subclasses. Try those first if they explain the behavior more directly."
  ] },
  "c:dynamic-classes-with-type": { paragraphs: [
    "`type(obj)` tells you an object's type. The three-argument form does something different: `type('Report', (), {'format': 'text'})` creates a class named `Report` with a class attribute `format`. The empty tuple means no explicit base classes.",
    "Save the result as `Report`, and `Report()` creates an instance just as with an ordinary `class` statement. The dictionary supplies class attributes or methods, and the bases tuple can specify inheritance. A framework may use this when descriptions are available only while the program runs.",
    "Prefer an ordinary class when you already know its name and fields. It is easier to search, read, and type-check. Do not give untrusted input control over executable Python behavior."
  ] },
  "c:inspect-for-introspection": { paragraphs: [
    "Introspection means asking a running Python object about itself. `inspect.signature(func)` can tell you which arguments a function accepts and which have defaults. That is useful for tools that display help or adapt known plugins.",
    "For example, if `def score(values, *, rounded=False):` defines a function, its signature shows that `rounded` is a keyword-only option. Inspecting the function does not call it or tell you whether its calculations are correct.",
    "Not every object supplies a signature or retrievable source, particularly built-ins or generated objects. Handle that possibility when building tools and use documented interfaces when you simply need to call a function."
  ] },
  "c:annotations-unions-with-optional": { paragraphs: [
    "A type annotation tells a reader or checker what kind of value you expect. In `def label(value: float | None) -> str:`, the function accepts a number or `None` and is supposed to return text. The `|` spelling for a union is available in Python 3.10 and later.",
    "`Optional[float]` also means a float or `None`. It does not let you omit the argument: that requires a default such as `value: float | None = None`. The example checks for `None` before trying to format a number.",
    "Python does not normally enforce these hints when someone calls the function. Use a real check for data outside your program and use a type checker to catch inconsistent calls before running the code."
  ], code: `def label(value: float | None) -> str:
    if value is None:
        return "missing"
    return f"{value:.2f}"
print(label(0.5))` },
  "c:generics-and-pep-695-syntax": { paragraphs: [
    "A generic describes a relationship between types. Imagine `first` returning the first item in a list: on a list of strings it returns a string; on a list of integers it returns an integer. Calling every result `object` would lose that useful connection.",
    "Python 3.12 added syntax such as `def first[T](values: list[T]) -> T:`. Read `T` as 'the item type for this call.' Older versions can express the same relationship with `TypeVar`. The implementation can still be as simple as `return values[0]`.",
    "The type rule does not guarantee a list is nonempty or check its entries at runtime. Handle empty input according to the function's contract and validate data from outside the program."
  ] },
  "c:protocols": { paragraphs: [
    "A protocol tells a type checker what an object must be able to do. A `Predictor` protocol could describe a `predict` method with agreed inputs and outputs. A real model and a test model can both fit without inheriting from `Predictor`.",
    "This is called structural typing: matching the required shape is enough. Define only what the caller actually uses. An evaluator that only calls `predict` should not require every model to support loading and training as well.",
    "A type checker verifies compatible types, not whether predictions make sense. `@runtime_checkable` can support a limited check that members exist, but it does not verify complete signatures or behavior."
  ] },
  "c:typeddict-literal-final-newtype": { paragraphs: [
    "`TypedDict` tells a type checker what keys and value types a dictionary should have, for example a string `name` and an integer `count`. `Literal['train', 'test']` describes just those two string values, rather than any string. Both are useful when describing the shape of data.",
    "`Final` signals that a name like `MAX_RETRIES` should not be reassigned. `NewType` can distinguish `RunId` from `UserId` for a checker even when both are represented by integers at runtime. That can catch passing the wrong ID to a function.",
    "These annotations are not runtime validation. A `TypedDict` is still an ordinary dictionary. A key that may be absent and a key that must exist but may hold `None` are different promises; express them separately and check incoming JSON."
  ] },
  "c:callable-paramspec-and-overload": { paragraphs: [
    "`Callable[[int], str]` says you expect a function-like value that takes an integer and returns text. Use it when another function receives a callback. `ParamSpec` is useful when a decorator needs to preserve a whole parameter list, including named options, rather than listing each parameter again.",
    "`@overload` describes several ways to call the same function for a type checker. For example, an integer input may promise an integer result while a string input promises text. After the overload declarations, write one actual implementation that handles the cases.",
    "These annotations do not choose an implementation or check values when the code runs. Your code must still forward arguments correctly or choose the right behavior, for example with `isinstance` checks."
  ] },
  "c:type-narrowing": { paragraphs: [
    "A union says a value can have more than one type. If `name` can be a string or `None`, you cannot always call `name.upper()`. After `if name is not None:`, a checker knows that inside the true block it is a string. That smaller set of possibilities is called narrowing.",
    "`isinstance(value, str)` is another common check. It answers a real question at runtime and gives the type checker information about the branch. If the other possibilities are valid, decide what your code will do with them too.",
    "A cast tells the checker to trust your assertion but does not convert or test the value. At an input boundary, prefer a real check that can reject the wrong type rather than hiding a warning."
  ] },
  "c:adopting-types-in-existing-code": { paragraphs: [
    "You do not have to annotate an entire project at once. Start where several parts of the program meet: commonly used functions and the data they exchange. For example, `list[float]` tells readers more about scores than `list`, and `float | None` calls out a missing result.",
    "Run a checker and use its reports to find unclear assumptions. If callers sometimes receive `None`, handle that case instead of adding an annotation that claims it never happens. Expand gradually so changes are small enough to review.",
    "Keep checker settings in project configuration and run the same check in CI. If a third-party library forces an exception, keep the suppression narrow and explain why rather than turning checking off for a whole file."
  ] },
  "c:runtime-validation-with-pydantic": { paragraphs: [
    "A type checker can't know what a real user will send your program. Pydantic validates values while the program runs. A settings model can say that `port` is an integer in an allowed range, then parse a dictionary using `model_validate` in Pydantic v2.",
    "Choose whether to convert compatible values. Text `'8080'` may be fine for an environment setting; an API may require its input to be a number instead. Pydantic's strict mode can help reject conversions, and field constraints check rules beyond the basic type.",
    "Handle `ValidationError` at the boundary and present useful field-level feedback. Avoid logging raw input if it might contain secrets. A validated model makes later code simpler, but only for the rules you actually declared."
  ] },
  "c:exception-hierarchy-and-specific-catches": { paragraphs: [
    "Exceptions are grouped into families. `ValueError` is an `Exception`, and `Exception` is part of the broader `BaseException` family. Catching a parent also catches its children. For example, `except ValueError` handles an invalid text-to-number conversion and subclasses of that error.",
    "Put only the operation you expect to fail inside `try`. If conversion and saving are in the same block, you might mislabel a saving problem as malformed text. A bare `except` also catches interrupts and exit signals that are usually meant to stop the program.",
    "Catch a specific error when you can recover or add useful context. If the function cannot handle it, let it reach a caller that can. Returning `0` on a failure is misleading when zero is also a valid score."
  ] },
  "c:eafp-versus-lbyl": { paragraphs: [
    "LBYL means 'Look Before You Leap': check before trying. For a dictionary, you could write `if name in scores:` before reading `scores[name]`. EAFP means 'Easier to Ask Forgiveness than Permission': try reading and handle `KeyError` if the name is absent.",
    "Either approach can be clear. EAFP is useful when a check can become stale: a file can disappear after `exists()` says it is present. Opening the file and handling `FileNotFoundError` responds to what actually happened.",
    "Keep the attempted operation small and handle only the error you expect. Use a pre-check when it expresses a rule you need and makes the code clearer, not as a substitute for handling real I/O errors."
  ] },
  "c:custom-exception-hierarchies": { paragraphs: [
    "A custom exception gives a failure a name callers understand. A data tool might raise `DatasetConfigError` when a configuration cannot define a dataset. Subclass `Exception` so callers can catch this problem without catching unrelated failures.",
    "If different problems need different responses, put them under a shared base such as `DatasetError`. A caller can then handle a missing dataset differently from an invalid schema, or catch the base to show a general dataset error.",
    "Do not create a new class for every message if callers would handle them the same way. Explain the failure clearly, keep sensitive inputs out of the message, and preserve the original cause when wrapping an existing error."
  ] },
  "c:exception-chaining-raise-from": { paragraphs: [
    "Sometimes a low-level error needs a more useful explanation. If reading a configuration file raises `OSError`, you can catch it and write `raise ConfigError('Could not read training settings') from exc`. The new error says what the application was doing, and the original error explains why it stopped.",
    "The traceback displays the original exception as the direct cause of the new one. This helps users understand the task that failed and helps developers diagnose the underlying problem without guessing from a generic message.",
    "Add details such as a safe file name or row number when useful, but do not expose secrets. `from None` hides the preceding exception from the usual traceback display; use it only when that detail would genuinely get in the way."
  ] },
  "c:exceptiongroup-and-except": { paragraphs: [
    "Separate tasks can fail before a program has a chance to report either failure. An `ExceptionGroup` contains multiple exceptions so callers can see them together. Python 3.11 added this feature and `except*` to handle parts of a group by type.",
    "If a group contains a `ValueError` and an `OSError`, `except* ValueError` receives the matching part. The `OSError` still propagates unless some other handler handles it. Catching one category is not the same as fixing all the failures.",
    "You may see a group when using `asyncio.TaskGroup`. Report which work failed rather than pretending sibling tasks succeeded. For a regular function that has only one result or one failure, a normal `try` and `except` are enough."
  ] },
  "c:adding-notes-to-exceptions": { paragraphs: [
    "In Python 3.11 or later, `exc.add_note('While reading batch 7')` adds context to an existing exception. The note appears with the traceback without changing the exception's type or replacing the original error.",
    "This is helpful when a deeper function knows that a value is invalid but an outer loop knows where the value came from. Catch the expected exception, attach the batch or stage, then use bare `raise` to let the same failure continue.",
    "A note adds information; it does not recover the operation. Include details that help a reader act, and do not add raw records or credentials to a traceback."
  ] },
  "c:warnings-and-deprecations": { paragraphs: [
    "A warning tells someone about a condition that does not have to stop the program. A library can warn that an old function will be removed and point to its replacement. The `warnings` module decides whether to display, ignore, or turn such a message into an error.",
    "A `DeprecationWarning` is often hidden for imported libraries by default. During tests, enable those warnings or treat selected ones as errors so you notice outdated calls before the feature is removed. Explain the alternative when you emit a warning yourself.",
    "Use an exception, not just a warning, when an operation cannot produce a valid result. A warning says 'this continued, but you should know'; a failure should not look like success."
  ] }
});

Object.assign(window.PYTHON_CONCEPTS, {
  "c:is-sugar-for-f-deco-f": {
    paragraphs: [
      "A decorator changes what is stored under a function's name when Python defines it. `@announce` above `def double(...)` means define `double` and then use the result of `announce(double)` as the new `double`. The `@` notation saves you from writing that reassignment yourself.",
      "In the example, `announce` returns a wrapper function that prints `running` before calling the original. That is why calling `double(3)` first displays `running`, then the outer `print` displays `6`. The wrapper forwards the arguments and returns the original result.",
      "With stacked decorators, the one closest to `def` is applied first. Keep layers easy to follow, and let errors pass through unless handling them is part of the decorator's job."
    ],
    code: `def announce(fn):
    def wrapper(*args, **kwargs):
        print("running")
        return fn(*args, **kwargs)
    return wrapper

@announce
def double(x):
    return x * 2

print(double(3))`
  },
  "c:functools-wraps": {
    paragraphs: [
      "A decorator often replaces a function with a wrapper. Without extra care, help and debugging tools can see the wrapper's name and docstring rather than the original ones. `@wraps(fn)` tells Python to carry across useful details from the function being wrapped.",
      "In the example, the outer decorator creates a wrapper that logs the name and then calls `fn`. `wraps` also sets `__wrapped__` so inspection tools can find that original function. It does not make the wrapper call the original automatically.",
      "Keep `return fn(*args, **kwargs)` to pass positional and named arguments through and return the original result. Use type annotations separately when you want a type checker to see that the wrapper accepts the same calls."
    ],
    code: `from functools import wraps
def log_call(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        print(fn.__name__)
        return fn(*args, **kwargs)
    return wrapper`
  },
  "c:decorator-factories-arguments": {
    paragraphs: [
      "`@tagged('training')` calls `tagged` first to choose a setting. The result is the decorator that receives the function. When you later call the decorated function, its wrapper prints `training` and then forwards the call. A function returning a configured decorator is called a decorator factory.",
      "Read the example from the outside in: `tagged` receives the tag, `decorate` receives the original function, and `wrapper` receives the arguments from each call. For example, adding `@tagged('training')` above a function that returns `7` makes calling it print the tag and still return `7`.",
      "Check bad configuration when creating the decorator so it fails early. If a decorator retries work, set a limit and retry only specific temporary failures for operations that you know are safe to repeat."
    ],
    code: `from functools import wraps
def tagged(tag):
    def decorate(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            print(tag)
            return fn(*args, **kwargs)
        return wrapper
    return decorate`
  },
  "c:class-decorators": {
    paragraphs: [
      "A decorator can receive a class instead of a function. Python finishes making the class, passes it to the decorator, and binds the class name to whatever the decorator returns. It can adjust the class or replace it outright.",
      "`@dataclass` is a common example. Give a class a field `name: str`, and the decorator can add an initializer so you can call `Report('weekly')` rather than writing the initializer yourself. Readers should still be able to see which behavior was added.",
      "Use a class decorator for a change that applies explicitly to the decorated class. You do not need a metaclass if the change can be made after the class already exists."
    ]
  },
  "c:stateful-decorators": {
    paragraphs: [
      "A decorator can remember information between calls. For example, a wrapper could count how often its function is called by increasing a number held in its enclosing function. That remembered value is state. All calls through that wrapper can see the count.",
      "A callable class can keep the count as an explicit attribute and offer a way to reset it. That can be clearer if callers or tests need to inspect the count. State in a closure is less visible unless you expose it deliberately.",
      "Shared state needs protection if several threads update it. Keep tests independent, and do not retain large or private arguments just to count calls."
    ]
  },
  "c:typing-decorators-with-paramspec": {
    paragraphs: [
      "A wrapper may be written with `*args` and `**kwargs`, but callers should still know what the original function expects. `ParamSpec` represents its entire parameter list for a type checker, including named options. A separate return type variable represents the original result.",
      "A decorator that logs a call can describe taking `Callable[P, R]` and returning `Callable[P, R]`: give it a function with parameters `P` and result `R`, and the new callable keeps both. Then a checker can still reject a missing argument on the decorated function.",
      "Annotations do not enforce that forwarding at runtime. Write the forwarding code and use `functools.wraps` for metadata. Use `Concatenate` only when you need to describe adding or removing leading parameters."
    ]
  },
  "c:iteration-protocol": {
    paragraphs: [
      "An iterable is something you can loop over, such as a list. `iter([10, 20])` produces an iterator, a cursor that remembers where it is. Each `next(it)` asks for the next item. Once there are no more items, plain `next` raises `StopIteration`, which a `for` loop handles automatically.",
      "In the example, the first two requests return `10` and `20`. The third uses a default, so `next(it, 'done')` returns `'done'` instead of raising. Calling `iter` on an iterator returns that same iterator, not one reset to the beginning.",
      "If you use up an iterator with `sum` or a loop, a second pass usually sees nothing. A list can produce a fresh iterator each time. Only turn a large stream into a list if you really need all the items at once."
    ],
    code: `it = iter([10, 20])
print(next(it), next(it))  # 10 20
print(next(it, "done"))    # done`
  },
  "c:generator-functions-and-yield": {
    paragraphs: [
      "A function containing `yield` creates a generator when called. Unlike an ordinary return, `yield` hands one value to the caller and pauses the function. The next request resumes it where it paused, with its local variables still available.",
      "In `batches([1, 2, 3], 2)`, the first request yields `[1, 2]` and the second yields `[3]`. `list(...)` asks for all the batches. Since the body does not start until iteration, a bad batch size is reported on the first request, not when you create the generator.",
      "This is useful when the input is too big to build every result at once. A generator is a one-pass iterator. If it reads a file, make clear who owns the file and how it is closed if the caller stops early."
    ],
    code: `def batches(values, size):
    if size <= 0:
        raise ValueError("size must be positive")
    for start in range(0, len(values), size):
        yield values[start:start + size]

print(list(batches([1, 2, 3], 2)))  # [[1, 2], [3]]`
  },
  "c:generator-expressions": {
    paragraphs: [
      "A generator expression looks like a list comprehension with parentheses, for example `(x * x for x in values)`. It produces each square when a caller asks for it, rather than building a list of every square first. This is called lazy evaluation.",
      "In the example, `sum(squares)` asks for `1`, `4`, and `9` and returns `14`. It also uses up the iterator, so `list(squares)` afterward gives `[]`. Errors in calculating an item usually show up when that item is requested.",
      "Use a generator expression for one pass through the values. Use a list comprehension when you need to keep the values for indexing or a second pass and they fit comfortably in memory."
    ],
    code: `values = [1, 2, 3]
squares = (x * x for x in values)
print(sum(squares))  # 14
print(list(squares))  # []`
  },
  "c:yield-from-and-delegation": {
    paragraphs: [
      "`yield from` passes through values from another iterable. `yield from [1, 2]` does the same basic item-by-item job as `for value in [1, 2]: yield value`. The example follows it with another list, producing `1`, `2`, `3`, and `4` in order.",
      "When the other iterable is a generator, `yield from` can also pass through operations like `send` and capture that generator's final `return` value. This lets a large generator delegate part of its work without implementing those details itself.",
      "It works one level at a time. `yield from [[1], [2]]` yields the two inner lists, not the individual numbers. A plain loop is fine if it explains the transformation better."
    ],
    code: `def joined():
    yield from [1, 2]
    yield from [3, 4]

print(list(joined()))  # [1, 2, 3, 4]`
  },
  "c:itertools-building-blocks": {
    paragraphs: [
      "`itertools` includes small tools for working with iterators without collecting all their values. `chain` walks through one input, then the next. `islice` takes selected positions from an iterator. The example chains two lists and asks for the first three values.",
      "`combinations` gives selections such as pairs without building every pair first. `groupby` starts a new group when the key changes: `'a', 'b', 'a'` gives three groups, not two. To group all equal keys together with it, arrange for equal keys to be adjacent first.",
      "Some iterators do not end on their own. Taking a short slice is safe, but trying to put an infinite iterator into `list()` never finishes. Check what you are consuming and what needs to stay in memory."
    ],
    code: `from itertools import chain, islice
values = chain([1, 2], [3, 4])
print(list(islice(values, 3)))  # [1, 2, 3]`
  },
  "c:generator-pipelines-for-streaming-data": {
    paragraphs: [
      "A streaming pipeline passes one item at a time through several steps. A program can read one line, turn it into a number, and add it to a total without storing all the lines or numbers. Connect generators when each stage can do its job on the next item.",
      "In the example, the generator skips an empty line and gives `sum` the numbers `1.0` and `2.0` as they are needed. A nonempty invalid line still raises `ValueError`. Decide whether to stop or explicitly record rejected data rather than silently skipping errors.",
      "A step like `sorted()` needs the whole input and breaks the memory advantage. Keep the file open for the lifetime of the stream, close it when finished, and measure whether streaming helps your real workload."
    ],
    code: `def valid_numbers(lines):
    for line in lines:
        if line.strip():
            yield float(line)

values = valid_numbers(["1", "", "2"])
print(sum(values))  # 3.0`
  },
  "c:send-throw-and-close": {
    paragraphs: [
      "A paused generator can receive a value as well as yield one. If it is paused at `received = yield 'ready'`, `send(value)` gives `received` that value and continues running until the next yield or the end. Start a fresh generator with `next()` or `send(None)` before sending another value.",
      "`throw` raises an exception inside the generator at the pause point, where it can handle it or let it escape. `close` asks it to stop by raising `GeneratorExit` there. Cleanup for any resource it owns belongs in `finally`.",
      "Most readers of a file or batch stream only need a `for` loop, not these controls. Use them when you genuinely need two-way communication or explicit cleanup, and make it clear who closes a partly consumed generator."
    ]
  },
  "c:the-with-protocol-enter-exit": {
    paragraphs: [
      "`with` means 'set this up, let me use it, then clean it up.' A context manager's `__enter__` does setup and returns the value that goes after `as`. In the example that value is the open file, and `readline()` reads one line inside the block.",
      "After successful entry, Python calls `__exit__` when the block ends, even if reading raises an error. For a file, this closes it. To try the example, put a `data.txt` file in the directory you run the script from.",
      "If there was an error, `__exit__` gets details about it. A true return value suppresses it; a false value or `None` lets it continue. A cleanup-only manager should normally allow unexpected errors to reach the caller."
    ],
    code: `from pathlib import Path
with Path("data.txt").open(encoding="utf-8") as file:
    first_line = file.readline()
# The file is closed here, even if the block raises.`
  },
  "c:contextmanager": {
    paragraphs: [
      "`@contextmanager` lets you write a `with` helper as a generator instead of a class. The code before the single `yield` runs on entry. The yielded value goes after `as` if the caller uses it. When the block ends, Python resumes the generator to do cleanup.",
      "The example displays `start`, then the body displays `work`, then cleanup displays `finish`. Putting the last `print` in `finally` makes it run even if the body raises an exception at the pause point.",
      "A manager should yield exactly once. If you catch the body's error just to log it, use `raise` afterward so callers still see it. Suppression should be explicit and limited to errors you know how to handle."
    ],
    code: `from contextlib import contextmanager

@contextmanager
def report_scope():
    print("start")
    try:
        yield
    finally:
        print("finish")

with report_scope():
    print("work")`
  },
  "c:exitstack": {
    paragraphs: [
      "A regular `with` block is easy when you know which resources to open. `ExitStack` handles a number that only becomes known while running. Use `stack.enter_context(...)` for each resource, such as one file per item in a list of paths.",
      "The stack closes resources in reverse order. If opening the third file fails, the first two are still closed as the stack exits. It can also register cleanup functions for resources without a `with` interface.",
      "You do not have to hold every resource open at once. For hundreds of files, a loop that opens and closes one file at a time may be simpler and avoid running out of available file handles."
    ]
  },
  "c:suppress-closing-redirect-stdout-nullcontext": {
    paragraphs: [
      "`contextlib` has small helpers for specific jobs. `suppress(FileNotFoundError)` can ignore a missing file when that is an expected outcome. `closing(obj)` calls `obj.close()` when leaving the block if the object offers cleanup but does not support `with` itself.",
      "`nullcontext(obj)` passes a value through without managing it. It is useful when a caller gives you an already-open file they will close themselves. `redirect_stdout` sends ordinary standard output somewhere else during the block, for example to an in-memory string buffer.",
      "Use these only where their effect is wanted. Redirecting stdout changes process-wide `sys.stdout` and can affect unrelated threads. Suppress a specific, harmless condition rather than hiding a failure the caller needs to know about."
    ]
  },
  "c:exceptions-inside-exit": {
    paragraphs: [
      "If the body of a `with` block raises an error, Python calls the manager's `__exit__` with the exception type, object, and traceback. Returning true tells Python the manager handled it. Returning false or `None` lets it continue to the caller.",
      "For example, a resource manager can close a file and let an invalid-data error still be shown. If closing itself raises an error, that new error propagates and the original is available in its exception context. A cleanup failure can distract from the first cause.",
      "Avoid blanket suppression or unreliable cleanup. If a specific exception is part of the manager's normal behavior, say which one it suppresses and test that unexpected exceptions still reach callers."
    ]
  },
  "c:asynchronous-context-managers": {
    paragraphs: [
      "`async with` is for setup or cleanup that may need to wait, such as opening and closing a network client. Its manager supplies `__aenter__` and `__aexit__`, whose results Python awaits. Use the statement inside an async function.",
      "For example, `async with httpx.AsyncClient() as client:` lets the client manage connections for the block. If an awaited request fails or the task is cancelled after successful entry, Python still invokes the exit method while leaving the block.",
      "Use the manager provided by the async library. You cannot make a synchronous manager asynchronous by adding `await`. The library's own API tells you what to await and who owns cleanup."
    ]
  },
  "c:class-versus-instance-attributes": {
    paragraphs: [
      "A class is a definition for making objects. An instance is one object made from it. An instance attribute, usually assigned with `self.name = ...` inside `__init__`, belongs to that one object. A class attribute belongs to the class and is also found by instances that do not have their own value for that name.",
      "If `metrics = []` is placed on the class, `a.metrics.append(1)` edits the same list that `b.metrics` sees. In the example, `self.metrics = []` runs separately for each `Run`, so adding to `a` leaves `b.metrics` empty.",
      "Use class attributes for things intended to be shared, such as a constant. For per-object mutable data, create a fresh value in `__init__` or use a dataclass field with a default factory."
    ],
    code: `class Run:
    def __init__(self):
        self.metrics = []

a, b = Run(), Run()
a.metrics.append(1)
print(b.metrics)  # []`
  },
  "c:properties-for-computed-and-validated-attributes": {
    paragraphs: [
      "A property lets an attribute call a method behind the scenes. In the example, `Sample(6, 2).mean` looks like reading a field, but the method divides `6` by `2` and returns `3.0`. You do not write parentheses after `mean`.",
      "A read-only property just supplies a getter. A setter can enforce a rule when somebody assigns a value, for example rejecting a negative count before it is stored. Decide what should happen for invalid state too: the example's mean needs a nonzero count.",
      "Use a property for a value people expect to read like a field. A regular method is clearer if getting the value performs a network request, writes a file, or does other surprising work."
    ],
    code: `class Sample:
    def __init__(self, total, count):
        self.total, self.count = total, count
    @property
    def mean(self):
        return self.total / self.count

print(Sample(6, 2).mean)  # 3.0`
  },
  "c:classmethod-constructors-and-staticmethod": {
    paragraphs: [
      "An ordinary method receives one object as `self`. A class method receives the class as `cls`. It can offer a second way to build an object, for example `Report.from_text(text)` parses text and returns `cls(...)`, which can also construct a subclass when that subclass calls it.",
      "A static method receives neither an instance nor the class automatically. It is an ordinary function placed on the class, useful if a helper is clearly part of that class's interface but does not need its state.",
      "If the helper does not logically belong to the class, a module-level function is simpler. When offering an alternative constructor, check its input and return an object that follows the same rules as a normally constructed one."
    ]
  },
  "c:mro-and-cooperative-super": {
    paragraphs: [
      "A class can inherit methods from other classes. The method resolution order, or MRO, is the order Python searches for an inherited method. `SomeClass.__mro__` shows that order. With more than one parent, the next class may not be the one you expect from reading a single class definition.",
      "`super()` means use the next implementation in this order from the current class, not necessarily call one named parent. If several classes contribute setup, each one can handle its part and call `super()` so the next one gets a turn. This is cooperative inheritance.",
      "Agree on compatible arguments and let each participant do its part. Calling a parent directly or omitting `super()` can skip work. If the relationship can be expressed by one object holding another, composition may be easier."
    ]
  },
  "c:composition-over-inheritance": {
    paragraphs: [
      "Inheritance says one kind of object can stand in for another. Composition says an object uses other objects to do its job. A runner can hold a model and a scoring function, call them when needed, and avoid inheriting all their methods.",
      "This lets a test supply a tiny fake model and a real run supply a trained one. The runner only needs to know the expected prediction operation. If it inherited from a particular model class, changing models could also change the runner's own behavior.",
      "Use inheritance when the child really honors the parent's promises. Use composition when you just want to reuse work or swap a collaborator. Prefer the relationship a reader can understand from its public behavior."
    ]
  },
  "c:dataclasses-frozen-slots-default-factory": {
    paragraphs: [
      "A dataclass saves you from writing common methods for a class whose main job is to hold data. It reads annotated fields to generate an initializer and other methods. In the example, `field(default_factory=list)` calls `list()` for each `Run`, so the two runs do not share metrics.",
      "`frozen=True` blocks ordinary assignment to fields. It does not freeze what a field contains: a list inside a frozen instance can still be edited. `slots=True` creates slots for fields and can reduce overhead if you make many instances.",
      "Start with a normal dataclass and add options for a reason. Use a default factory for per-instance mutable values, choose immutable contents if deep immutability matters, and measure memory before assuming slots will help."
    ],
    code: `from dataclasses import dataclass, field
@dataclass
class Run:
    metrics: list[float] = field(default_factory=list)

a, b = Run(), Run()
a.metrics.append(0.9)
print(b.metrics)  # []`
  },
  "c:slots": {
    paragraphs: [
      "Many Python objects have a dictionary of instance attributes. `__slots__` declares the attributes an instance has space for. For example, `__slots__ = ('x', 'y')` can let a point store those two values without its usual per-object dictionary, depending on its base classes.",
      "This can save memory when you have many small objects. It also means you may be unable to attach a new attribute on the fly. Inheritance, weak references, and libraries expecting `__dict__` can change whether slots are a good fit.",
      "Keep normal objects when their flexibility is useful. Measure the difference for your workload; a numerical array may be a better option for millions of values of the same shape."
    ]
  },
  "c:enums-for-closed-sets": {
    paragraphs: [
      "An enum gives names to a fixed set of choices. Instead of passing around arbitrary text for a run's state, use `Status.PENDING` and `Status.DONE`. That tells a reader which set the value belongs to and reduces accidental mixing with unrelated strings.",
      "Incoming data might contain the string `'done'`; `Status('done')` converts it into the member used inside your code, as the example shows. An unsupported value raises `ValueError`, which you can report at the data boundary.",
      "Agree on what leaves the program, such as the member's `.value` when writing JSON. Keep enum members consistent inside the program, and do not add an enum when the set of choices is open-ended."
    ],
    code: `from enum import Enum
class Status(Enum):
    PENDING = "pending"
    DONE = "done"

print(Status("done") is Status.DONE)  # True`
  },
  "c:abstract-base-classes": {
    paragraphs: [
      "An abstract base class (ABC) defines work its subclasses must provide. If a `Reader` base marks `read` with `@abstractmethod`, a subclass that leaves it abstract cannot be instantiated. Subclasses can still inherit useful shared code from the base.",
      "This is helpful when related classes deliberately share a runtime contract, such as readers that all use the same setup. The presence of a method does not prove its signature or output meets every expectation; test the behavior as well.",
      "Use an ABC if inheritance or runtime enforcement is useful. A typing protocol may be a better match if existing unrelated classes just need to provide the same operations without inheriting from you."
    ]
  },
  "c:protocols-structural-typing": {
    paragraphs: [
      "Structural typing means a checker looks at what an object can do, not which class it inherits from. A `typing.Protocol` can ask for a `predict` method with agreed inputs and outputs. Both a trained model and a lightweight test object can satisfy it independently.",
      "This lets a consumer depend on a small promise. The evaluator can call `predict` without needing a common model superclass or caring how the model trained. Describe only the members the consumer needs.",
      "A protocol does not prove predictions are correct. A protocol marked `@runtime_checkable` can check member presence at runtime, but not full signatures or the meaning of the results. Test those separately."
    ]
  }
});
