// Lessons are plain text so the tracker can safely render examples and explanations.
window.PYTHON_LESSONS = {
  refresh: [
    { heading: "Values, collections and decisions", paragraphs: [
      "Python names refer to objects. Numbers, strings and tuples are immutable; lists, dictionaries and sets are mutable. A dictionary maps unique, hashable keys to values; a set stores unique hashable values. None represents an absent value, not zero.",
      "In a condition, None, False, numeric zero and empty containers are false; non-empty containers are true even if their contents are zero. Use `is None` when zero or an empty collection is a valid result. Indexing starts at zero; a slice [start:stop:step] excludes stop. Slicing a list makes a shallow copy.",
      "Use if, elif and else to choose a branch, and for to visit the items of an iterable. range(n) supplies integers from 0 to n-1; enumerate provides both an index and an item. A while loop repeats while its condition is true, so ensure it can eventually stop. `/` performs true division, `//` floor division and `%` gives the remainder."
    ], code: `scores = [0.2, 0.5, 0.8, 0.9]
train = scores[:-1]             # [0.2, 0.5, 0.8]
high = [x for x in scores if x >= 0.5]
by_id = {i: x for i, x in enumerate(high)}
first, *rest = scores
print(f"mean={sum(scores) / len(scores):.2f}")` },
    { heading: "Functions and errors", paragraphs: [
      "A function uses def and return. Parameters can have defaults; *args collects extra positional arguments and **kwargs collects extra keyword arguments. Defaults are evaluated once, at definition time: use None and create a fresh list inside the function rather than using a mutable list as a default.",
      "Use try for an operation that can fail and catch specific exceptions you can handle. else runs only when the try block succeeds; finally runs during cleanup whether or not an exception occurred. Avoid hiding unexpected errors. A module is an importable .py file; put script-only work under `if __name__ == '__main__':` so imports do not start a job."
    ], code: `def normalize(values, scale=None):
    if scale is None:
        scale = max(values)
    if scale == 0:
        raise ValueError("scale must be nonzero")
    return [value / scale for value in values]` },
    { heading: "Useful syntax, used sparingly", paragraphs: [
      "Comprehensions build lists, sets or dictionaries from an iterable with optional filtering; use an ordinary loop when nesting obscures the logic. Unpacking assigns elements to names, and a starred target collects remaining elements into a list. f-strings interpolate expressions and format values, for example :.2f rounds the display to two decimal places without changing the number.",
      "match (Python 3.10+) selects a case by the shape and values of an object and can include an `if` guard; names in patterns usually capture values rather than compare them. The walrus operator := assigns within an expression. Both can help readability in the right place, but neither is essential for routine analysis."
    ] }
  ],
  model: [
    { heading: "Names, identity and copies", paragraphs: [
      "Assignment binds another name to an object; it does not copy the object. Mutating a shared list through one name affects all aliases. `==` compares values using equality; `is` checks whether two names refer to the same object. Use identity for singletons such as None, not to compare numbers or strings.",
      "A shallow copy copies the outer container but shares nested objects; deepcopy recursively copies supported objects. This matters when splitting configuration dictionaries or changing a nested record in a pipeline. Copy intentionally and avoid unnecessary duplication of large arrays."
    ], code: `import copy
rows = [[1, 2], [3, 4]]
shallow = rows.copy()
independent = copy.deepcopy(rows)
shallow[0][0] = 9
print(rows[0][0], independent[0][0])  # 9 1` },
    { heading: "Hashing, protocols and scope", paragraphs: [
      "Dictionary keys and set members must be hashable: their hash must remain stable while stored, and equal values must have equal hashes. Lists are not hashable; a tuple is hashable only when its contents are. Do not define a hash from mutable fields.",
      "Special methods define object behavior: __repr__ is a useful developer representation, __str__ is for users, and __bool__ or __len__ controls truth testing. Arithmetic methods should return NotImplemented for unsupported operand types, allowing Python to try the other operand. Names resolve through local, enclosing, global and built-in scopes (LEGB); use nonlocal for rebinding an enclosing name and minimize global state."
    ] }
  ],
  functions: [
    { heading: "Functions are values", paragraphs: [
      "A function can be assigned, passed to another function and returned. This makes a preprocessing step configurable without a large class hierarchy. A closure remembers bindings in its enclosing scope; loop variables are looked up when the closure runs, so bind the current value explicitly when creating callbacks.",
      "Parameters before / are positional-only; parameters after * are keyword-only. Keyword-only options such as `threshold` make calls clearer. functools.partial fixes some arguments of a callable. reduce folds an iterable into a single result, although sum or a straightforward loop is often easier to read."
    ], code: `def count_above(values, *, threshold):
    return sum(value > threshold for value in values)

checks = [lambda x, limit=limit: x > limit
          for limit in (0.2, 0.8)]
print(count_above([0.1, 0.9], threshold=0.5))
print([check(0.5) for check in checks])  # [True, False]` },
    { heading: "Caching and dispatch", paragraphs: [
      "functools.cache and lru_cache remember results by hashable arguments. They help repeated deterministic calculations but hold references to keys and values, so bound the cache if inputs are numerous. Do not cache functions that depend on changing files, random state or mutable external data without an invalidation strategy.",
      "Caching an instance method includes self in the key and can keep instances alive. singledispatch chooses an implementation from the first argument's runtime type; use it for genuinely different type-specific behavior. A class with __call__ is callable and is useful when a function needs explicit configuration or state."
    ] }
  ],
  decorators: [
    { heading: "Wrap behavior without changing a caller", paragraphs: [
      "A decorator takes a function and returns a replacement. `@deco` above a definition means the resulting function is rebound to deco(function). This is useful for timing, authorization or retry policies, but hidden side effects can make debugging harder.",
      "Use functools.wraps to preserve the wrapped function's name, documentation and __wrapped__ reference. A decorator factory adds an outer function to accept options; a class decorator receives and returns a class. A callable class or a closure can store decorator state. ParamSpec and a return type variable help type checkers preserve the wrapped call signature."
    ], code: `from functools import wraps
from time import perf_counter

def timed(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = perf_counter()
        try:
            return func(*args, **kwargs)
        finally:
            print(f"{func.__name__}: {perf_counter() - start:.3f}s")
    return wrapper

@timed
def total(values):
    return sum(values)` },
    { heading: "Where to use it", paragraphs: [
      "Timing a data-loading function can expose a bottleneck, but measure representative runs rather than trusting one timing. A retry should catch only known transient failures, have a limit and backoff, and be used only when repeating an operation is safe. Do not retry invalid inputs or silently swallow a final failure."
    ] }
  ],
  iter: [
    { heading: "Iterables, iterators and generators", paragraphs: [
      "An iterable can produce an iterator with iter(); an iterator returns its next item with next() and raises StopIteration when exhausted. A for loop performs this protocol for you. Iterators are generally consumed once; a list can be iterated repeatedly.",
      "A generator function pauses at yield and resumes on the next request, so it can process a large file without holding all rows in memory. A generator expression is lazy, unlike a list comprehension. `yield from other` delegates iteration to another iterable or generator."
    ], code: `def valid_values(lines):
    for line in lines:
        text = line.strip()
        if text:
            yield float(text)

values = valid_values(["1.0", "", "2.5"])
print(sum(values))  # 3.5; values is now exhausted` },
    { heading: "Pipelines and iterator tools", paragraphs: [
      "itertools includes chain for concatenation, islice for bounded slices and combinations for pairs or larger selections. groupby groups consecutive equal keys, not all equal keys throughout an unsorted input. Compose small generators for streaming, but remember that collecting them with list or sorting them materializes data.",
      "Advanced generator methods send, throw and close communicate with a paused generator; normal pipelines rarely need them. Use a with block for file ownership so resources close even if processing stops early. For machine-learning training, ensure batches are shuffled or ordered as required and do not accidentally reuse an exhausted iterator."
    ] }
  ],
  ctx: [
    { heading: "Tie cleanup to a scope", paragraphs: [
      "A context manager's __enter__ acquires or prepares a resource; __exit__ runs on leaving the with block, including when an exception occurs. Returning a truthy value from __exit__ suppresses the exception, so ordinary cleanup managers should normally let failures propagate.",
      "Use `with open(...)` to close files reliably. contextlib.contextmanager turns a generator into a manager: setup comes before yield and cleanup belongs in finally. ExitStack handles a dynamic number of managers. suppress is for explicitly expected exceptions; closing adapts objects with close, redirect_stdout temporarily redirects output, and nullcontext represents a no-op context."
    ], code: `from pathlib import Path

def read_labels(path):
    with Path(path).open(encoding="utf-8") as file:
        return [line.strip() for line in file if line.strip()]` },
    { heading: "Async resources", paragraphs: [
      "An asynchronous manager uses async with and implements __aenter__ and __aexit__; it can await acquisition and cleanup, for example an asynchronous HTTP client. Use the context manager supplied by the library rather than assuming a connection is closed when a variable goes out of scope."
    ] }
  ],
  classes: [
    { heading: "Model data and behavior", paragraphs: [
      "An instance attribute belongs to one object; a class attribute is shared unless shadowed. Avoid a mutable class attribute for per-instance data. A property provides attribute-like access to computed or validated values; use a classmethod for alternative constructors and a staticmethod when a function logically belongs to a class but needs neither self nor cls.",
      "A dataclass generates common methods from fields. default_factory creates a fresh mutable value per instance; frozen prevents ordinary field reassignment but does not make nested objects immutable. slots can reduce per-instance overhead and restrict attributes, but measure before using it."
    ], code: `from dataclasses import dataclass, field

@dataclass
class Experiment:
    name: str
    metrics: dict[str, float] = field(default_factory=dict)

run = Experiment("baseline")
run.metrics["accuracy"] = 0.85` },
    { heading: "Interfaces and reuse", paragraphs: [
      "Prefer composition when one object can use another rather than inherit all of its behavior. In multiple inheritance, Python follows the method resolution order (MRO); cooperative methods calling super() allow the next method in that order to run. Use inheritance only when the relationship and contracts are clear.",
      "An Enum names a closed set of choices. An abstract base class can require methods at runtime; a typing Protocol describes the methods an object must provide for static structural typing, without requiring inheritance. A model trainer, for example, can depend on a small `predict` interface rather than a specific estimator."
    ] }
  ],
  meta: [
    { heading: "Attribute lookup and descriptors", paragraphs: [
      "Attribute access can involve the instance dictionary, the class and its bases, and descriptors. A descriptor implements __get__, __set__ or __delete__; data descriptors take precedence over instance attributes, while non-data descriptors can be shadowed. Properties and methods use this mechanism. __set_name__ tells a descriptor its owner and attribute name at class creation.",
      "__getattr__ runs only after normal lookup fails; __getattribute__ runs on every attribute access and must delegate carefully to avoid recursion. These hooks are advanced: ordinary attributes and properties are easier to maintain for most data projects."
    ] },
    { heading: "Class creation and inspection", paragraphs: [
      "__init_subclass__ can register or validate subclasses when they are created. A metaclass controls class creation itself; use one only when a simpler decorator, base class or registry cannot express the requirement. `type(name, bases, namespace)` can construct a class dynamically, though explicit classes are easier to inspect.",
      "The inspect module can examine signatures, modules and other runtime objects, which is useful when debugging a plugin. Introspection can fail for some built-ins or dynamically created objects; handle that explicitly rather than assuming source code is always available."
    ] }
  ],
  typing: [
    { heading: "Types describe a contract", paragraphs: [
      "Annotations communicate expected inputs and outputs to readers and static checkers; Python generally does not enforce them at runtime. `str | None` means either a string or None on Python 3.10+. A generic such as list[float] describes element types; generics can also describe reusable functions and classes.",
      "Protocol describes required behavior, TypedDict describes known dictionary keys, Literal restricts values, Final signals a name should not be reassigned, and NewType distinguishes otherwise similar values to a checker. Use isinstance or an explicit None check to narrow a union before accessing type-specific operations."
    ], code: `def average(values: list[float]) -> float | None:
    if not values:
        return None
    return sum(values) / len(values)

result = average([1.0, 3.0])
if result is not None:
    print(f"{result:.1f}")` },
    { heading: "Practical adoption", paragraphs: [
      "Callable describes callable inputs and outputs; overload expresses relationships between multiple possible signatures, and ParamSpec preserves a callable's parameter list in a decorator. Python 3.12 introduced the `def f[T](...)` generic syntax; use older TypeVar syntax when supporting earlier interpreters.",
      "Start by annotating boundaries and frequently used functions, run mypy or pyright, and fix errors incrementally. A Pydantic model can validate and parse untrusted runtime inputs; static type hints alone do not validate CSV rows, API payloads or model configuration."
    ] }
  ],
  errors: [
    { heading: "Make failures understandable", paragraphs: [
      "Exceptions separate a failure from the normal return path. Catch the most specific exception you can handle and keep the try block small; do not use bare except or turn every failure into a plausible default. EAFP means attempting an operation and handling an expected failure; LBYL checks first. A pre-check can become stale, so still handle I/O errors.",
      "Define domain-specific exceptions when callers need to react differently. `raise NewError(...) from exc` preserves the cause while adding context. add_note can attach diagnostic information without changing the exception type. warnings.warn is appropriate for a deprecation or recoverable warning, not a failed operation."
    ], code: `def parse_score(text):
    try:
        value = float(text)
    except ValueError as exc:
        raise ValueError(f"invalid score: {text!r}") from exc
    if not 0 <= value <= 1:
        raise ValueError("score must be between 0 and 1")
    return value` },
    { heading: "Multiple failures", paragraphs: [
      "ExceptionGroup and except* (Python 3.11+) represent and handle multiple independent exceptions, such as failures from concurrent tasks. An except* clause handles matching members while unmatched exceptions continue to propagate. For a dataset, decide whether one bad row should fail the run or be recorded and quarantined; never silently discard it."
    ] }
  ],
  stdlib: [
    { heading: "Useful structures and files", paragraphs: [
      "Counter counts hashable values, defaultdict creates missing values via a factory, and deque supports efficient operations at both ends. ChainMap searches mappings in order without merging them; namedtuple gives names to tuple positions. heapq is a min-heap for priority work, and bisect finds insertion positions in a sorted sequence.",
      "pathlib.Path constructs paths portably. Specify an encoding such as UTF-8 for text; bytes are raw encoded data, while str is Unicode text. CSV handles tabular text and JSON handles common structured values, but JSON object keys are strings. Never unpickle untrusted data: loading pickle can execute code."
    ], code: `from collections import Counter
from pathlib import Path
import csv

with Path("labels.csv").open(encoding="utf-8", newline="") as file:
    counts = Counter(row["label"] for row in csv.DictReader(file))
print(counts)` },
    { heading: "Time, text and programs", paragraphs: [
      "Use timezone-aware datetimes and zoneinfo for real-world timestamps; daylight-saving transitions make naive local times ambiguous. Regular expressions match text patterns: use raw strings for patterns, validate assumptions and prefer simple string methods when sufficient.",
      "argparse builds command-line interfaces with helpful usage messages. subprocess.run with an argument list, check=True and an explicit timeout runs external tools without a shell by default. Never concatenate untrusted input into a shell command; inspect failures rather than silently continuing."
    ] }
  ],
  packaging: [
    { heading: "Imports and isolated environments", paragraphs: [
      "A module is a Python file; a package groups modules. Import executes a module the first time in a process and caches it in sys.modules. Use explicit absolute imports for clarity and relative imports within a package when appropriate. Keep expensive work out of import time.",
      "A virtual environment isolates project dependencies from other projects. pyproject.toml describes project metadata, dependencies and build configuration. A src layout keeps package source under src/ and helps tests exercise the installed package rather than accidentally importing a local directory."
    ], language: "shell", code: `# In a project managed with uv:
uv init my-project
cd my-project
uv add numpy
uv run python -c "import numpy; print(numpy.__version__)"` },
    { heading: "Reproducibility and distribution", paragraphs: [
      "A lock file records resolved versions for reproducible environments; commit it for applications and use the project's documented workflow to sync it. Record the Python version, data and model configuration too: a dependency lock alone does not reproduce an experiment.",
      "Console-script entry points expose a function as a command after installation. Build and publish a package only when it is ready to distribute, using trusted publishing or protected credentials. Semantic versioning communicates compatibility intent, but read a project's actual versioning policy before upgrading."
    ] }
  ],
  testing: [
    { heading: "Test behavior, not implementation details", paragraphs: [
      "A pytest test is a function whose name starts with test_; assert the expected result and check errors with pytest.raises. Include ordinary, boundary and invalid cases. Parametrize repeats the same behavior check with different input and expected output; fixtures provide reusable setup and teardown at a chosen scope.",
      "tmp_path provides an isolated temporary directory and monkeypatch can temporarily replace an environment variable or dependency. For mocks, patch the name where the code under test looks it up, not necessarily where it was originally defined. autospec helps catch incorrect calls."
    ], code: `import pytest

def mean(values):
    if not values:
        raise ValueError("empty input")
    return sum(values) / len(values)

@pytest.mark.parametrize(("values", "expected"), [
    ([1, 3], 2), ([0], 0),
])
def test_mean(values, expected):
    assert mean(values) == expected

def test_empty():
    with pytest.raises(ValueError):
        mean([])` },
    { heading: "Reliable data tests", paragraphs: [
      "A stub returns controlled answers; a fake is a working lightweight substitute; a mock verifies interactions. Prefer a simple fake when behavior matters more than call counts. Hypothesis generates inputs to test properties, such as normalization preserving length; test the property rather than repeating the implementation.",
      "Coverage shows which lines or branches ran, not whether assertions are meaningful. Test missing values, train/test separation, shapes and known small examples in data pipelines. In test-driven development, first write a failing behavior test, implement the smallest fix, then refactor while the tests remain green."
    ] }
  ],
  quality: [
    { heading: "A repeatable feedback loop", paragraphs: [
      "PEP 8 offers common Python style conventions; consistency within an existing project matters. Clear names and a formatter reduce distracting differences. A docstring explains purpose, parameters, return values and important exceptions when those facts are not obvious; it should describe the public contract rather than repeat the code.",
      "Ruff can lint and format; mypy or pyright can check annotations. Run the same checks locally and in CI so a pull request gets reproducible feedback. A pre-commit hook can run quick checks, but CI is still needed because local hooks can be skipped."
    ], language: "shell", code: `# Example commands for an existing configured project:
uv run ruff check .
uv run ruff format --check .
uv run pytest
uv run mypy src` },
    { heading: "Review for correctness", paragraphs: [
      "Review whether the change solves the problem, handles failures, has meaningful tests and can be understood by someone else. For data and model code, also inspect dataset provenance, leakage, reproducibility, numerical assumptions and whether evaluation reflects the intended deployment."
    ] }
  ],
  clean: [
    { heading: "Make changes easy to reason about", paragraphs: [
      "Choose names that reveal meaning and units, such as `latency_ms` rather than `x`. Keep functions focused on a coherent task, but do not split a simple calculation into tiny helpers that hide the flow. Separate loading data, transforming it and saving results so each can be tested independently.",
      "Long functions, repeated logic and flags that change behavior can be signs of a problem, not automatic proof that a rewrite is needed. Refactor in small steps with tests before and after; change structure without intentionally changing behavior. Add a regression test first when fixing a bug."
    ], code: `def missing_fraction(values):
    if not values:
        raise ValueError("cannot measure an empty dataset")
    return sum(value is None for value in values) / len(values)` },
    { heading: "Balance simplicity and reuse", paragraphs: [
      "YAGNI suggests not building features before they are needed; KISS favors simple solutions; DRY warns against duplicated knowledge. A little repeated code can be clearer than an abstraction forced onto unrelated tasks. Comments should explain a non-obvious reason or constraint, especially a data assumption, rather than narrating syntax."
    ] }
  ],
  design: [
    { heading: "Separate decisions from side effects", paragraphs: [
      "A functional core computes outputs from inputs without touching the network or filesystem; an imperative shell performs I/O and calls the core. Pass dependencies such as a clock, model or storage client as arguments rather than constructing them deep inside a function. This is dependency injection without a framework.",
      "Move file and network access to boundaries and validate external input there. Parse raw input into a representation that guarantees useful invariants, such as a validated configuration object with a positive batch size. Raise an informative error if parsing fails."
    ], code: `def batch_ranges(size, batch_size):
    if size < 0 or batch_size <= 0:
        raise ValueError("invalid size or batch size")
    return [(start, min(start + batch_size, size))
            for start in range(0, size, batch_size)]` },
    { heading: "Small interfaces", paragraphs: [
      "SOLID is a set of design prompts: keep responsibilities coherent, depend on small interfaces and avoid forcing consumers to depend on methods they do not need. Information hiding means exposing a stable, useful interface while keeping implementation details private. A deep module offers useful capability behind a small interface; avoid layers that only forward calls."
    ] }
  ],
  patterns: [
    { heading: "Patterns as tools", paragraphs: [
      "Strategy selects interchangeable behavior; in Python a passed function is often enough. A factory creates an object from a choice or configuration, and a registry maps names to implementations. Validate names rather than dynamically importing arbitrary user input.",
      "An adapter translates one interface into another; a facade offers a simpler interface to a complex subsystem. Observer or publish/subscribe notifies interested consumers about an event; clearly define failure handling and ordering. A command packages an action and its parameters, and undo is only possible when the needed previous state is saved."
    ], code: `def predict_all(rows, predictor):
    return [predictor(row) for row in rows]

def baseline(row):
    return sum(row) / len(row)

print(predict_all([[1, 3], [2, 4]], baseline))` },
    { heading: "Keep it Pythonic", paragraphs: [
      "A module can hold shared constants or a deliberately shared object without a singleton class, but mutable global state complicates tests and concurrent work. Plugins can use explicit registries or package entry points; load only trusted plugins and surface load errors. Start with a function or dictionary and add machinery only when it solves a real problem."
    ] }
  ],
  arch: [
    { heading: "Keep domain logic independent", paragraphs: [
      "Domain models express the rules and concepts of the problem, such as an experiment and its allowed states. A service layer coordinates use cases; a repository offers a domain-oriented interface to persistence. Ports and adapters keeps the core dependent on interfaces (ports) while database and HTTP implementations live at the edge.",
      "A unit of work groups changes into a transaction that commits together or rolls back. Events represent facts that occurred and can decouple work through a message bus, but introduce delivery, ordering and duplication concerns. Keep the system synchronous and simple until an actual requirement justifies more layers."
    ] },
    { heading: "Configuration and ML boundaries", paragraphs: [
      "Read configuration at startup, validate it, and pass it to the components that need it. Keep secrets out of source control and logs. Separate feature preparation, training, model storage and serving so that each can be tested and the same transformations are applied in training and inference."
    ] }
  ],
  concurrency: [
    { heading: "Choose the bottleneck first", paragraphs: [
      "I/O-bound work spends time waiting on network or disk; threads or async I/O can overlap waiting. CPU-bound pure Python work usually needs processes or optimized native libraries for parallel speedup on conventional GIL-enabled CPython. The GIL limits concurrent execution of Python bytecode in one interpreter, but some native libraries release it.",
      "Threads share memory, so protect shared mutable state with Lock and use Event for signaling. queue.Queue provides synchronized producer/consumer communication; use a bounded queue for backpressure. ThreadPoolExecutor and ProcessPoolExecutor simplify task submission, but always retrieve results so worker exceptions are observed."
    ], code: `from concurrent.futures import ThreadPoolExecutor

def square(value):
    return value * value

with ThreadPoolExecutor(max_workers=2) as pool:
    results = list(pool.map(square, [1, 2, 3]))
print(results)  # [1, 4, 9]` },
    { heading: "Processes and modern Python", paragraphs: [
      "Processes have separate memory and incur startup and serialization costs. On Windows protect process-starting code with the __main__ guard and use importable, picklable functions. Measure data transfer and avoid duplicating huge arrays unnecessarily.",
      "Free-threaded CPython builds, available starting with Python 3.13, can run Python threads without the GIL. Some extensions may re-enable the GIL when imported. These builds do not remove the need for synchronization. NumPy and BLAS may already use native threads, so avoid oversubscribing CPUs when combining them with executors."
    ] }
  ],
  asyncio: [
    { heading: "Cooperative I/O", paragraphs: [
      "An event loop schedules coroutines. Calling an async function creates a coroutine; await runs or waits for an awaitable without blocking the loop when the operation cooperates. A task schedules a coroutine concurrently. Async helps many waiting network operations, not a CPU-heavy Python loop that never yields.",
      "TaskGroup (Python 3.11+) waits for its tasks and cancels siblings when one fails, propagating errors as appropriate. gather collects results in input order; its failure and cancellation behavior differs, so choose deliberately. Use timeouts, respect cancellation and clean up resources in finally."
    ], code: `import asyncio

async def main():
    async with asyncio.TaskGroup() as group:
        tasks = [group.create_task(asyncio.sleep(0.01, result=x))
                 for x in (1, 2)]
    print([task.result() for task in tasks])

asyncio.run(main())` },
    { heading: "Bound work and protect the loop", paragraphs: [
      "A semaphore limits simultaneous operations; an asyncio.Queue can decouple producers and consumers with a maximum size. Limits help avoid overwhelming APIs or memory, but do not by themselves enforce a per-second rate limit. Respect service limits and retries.",
      "Use asyncio.to_thread for an appropriate blocking I/O function; do not call a blocking library directly in the event loop. An async HTTP client such as httpx.AsyncClient should be reused with async with, given explicit timeouts, and checked for HTTP errors. Only retry safe or idempotent operations."
    ] }
  ],
  perf: [
    { heading: "Measure before optimizing", paragraphs: [
      "First identify a slow, representative workload and establish a correct baseline. timeit is for small repeated operations; cProfile and pstats show Python call costs over a run, while a sampling profiler can reveal where a running process spends time. tracemalloc tracks Python allocations, not necessarily all memory allocated by native extensions.",
      "Lists have efficient append and indexing; dictionary and set lookup are average-case approximately constant time, while scanning a list is linear. Actual costs depend on data and implementation. CPython uses reference counting plus a cyclic garbage collector; holding references in caches or closures can keep objects alive."
    ] },
    { heading: "NumPy for numerical workloads", paragraphs: [
      "A NumPy ndarray stores regularly typed values in an array with a shape and dtype. Array operations typically run in native code and operate elementwise. Broadcasting aligns dimensions from the right when sizes match or one is 1; inspect shapes to prevent a plausible but unintended result. Integer and floating dtypes affect precision and memory.",
      "For a two-dimensional array with shape (rows, columns), axis=0 reduces down the rows and returns one result per column; axis=1 reduces across columns and returns one result per row. A slice may be a view sharing memory with the original array, unlike a normal list slice; use copy() when independence is required. Vectorization can be faster than Python loops, but large intermediate arrays consume memory. Benchmark on representative sizes and consider batches.",
      "NumPy is a third-party dependency, not part of Python's standard library. In a uv-managed project add it with `uv add numpy` and run your program with `uv run python your_script.py`."
    ], code: `import numpy as np

x = np.array([[1.0, 2.0], [3.0, 4.0]])
mean = x.mean(axis=0)       # one mean per column: [2., 3.]
centered = x - mean         # broadcasts across rows
print(centered.shape)       # (2, 2)
print(centered)` }
  ],
  ops: [
    { heading: "Operational visibility", paragraphs: [
      "Use a module logger from logging.getLogger(__name__); handlers send records to destinations and formatters control presentation. Configure logging once at the application boundary, for example with dictConfig, rather than configuring it on import. Structured logging emits fields that are easier to search and aggregate.",
      "Log a run identifier, relevant dimensions and elapsed time, but never secrets, raw sensitive data or unnecessary personal information. A log message is not a substitute for propagating a failed operation. Avoid logging every row in a large dataset."
    ], code: `import logging

logger = logging.getLogger(__name__)

def report_batch(count):
    logger.info("processed batch: rows=%d", count)` },
    { heading: "Configuration and command lines", paragraphs: [
      "Read settings from environment variables or a configuration file, parse them into appropriate types and reject missing or invalid required values at startup. Never commit tokens. Click and Typer can build approachable command-line interfaces; argparse is a standard-library alternative.",
      "Write machine-readable results to stdout and diagnostic messages to stderr where practical. Return a nonzero exit code for failure so scripts and CI can detect it; report enough context to act without exposing private data."
    ] }
  ],
  data: [
    { heading: "Tabular data for analysis", paragraphs: [
      "A pandas DataFrame is a labeled table; a Series is a labeled column. Inspect shape, dtypes, missing values and sample rows before transforming data. Select named columns, filter with boolean masks, and use groupby for aggregation. Arithmetic often aligns on index labels rather than row position, so check indexes before combining objects.",
      "Missing values are not all interchangeable with zero. Decide whether to remove, impute or explicitly model missingness based on the problem. A join can duplicate rows when keys are not unique; validate key cardinality and row counts. Use explicit datetime parsing and timezones for time-based data.",
      "For these examples, add the third-party packages to a uv-managed project with `uv add pandas scikit-learn`. NumPy arrays typically represent features as a two-dimensional matrix of rows (observations) by columns (features), while a target is often a one-dimensional sequence with one value per observation."
    ], code: `import pandas as pd

df = pd.DataFrame({"team": ["a", "a", "b"],
                   "score": [0.6, None, 0.9]})
print(df.isna().sum())
print(df.groupby("team")["score"].mean())
# Mean ignores missing scores by default; inspect missingness first.` },
    { heading: "Prevent leakage in model workflows", paragraphs: [
      "Separate features X from the target y, then split data before fitting preprocessing or model parameters. Fit imputers, scalers and encoders only on training data; apply the fitted transformations to validation and test data. A scikit-learn Pipeline helps enforce this inside cross-validation. Keep a final test set untouched until model selection is complete.",
      "Use a time-ordered split for forecasting and group-aware splitting when the same person, device or entity appears in multiple rows. Evaluate with a metric suited to the problem and compare against a simple baseline. Random seeds improve repeatability but do not guarantee identical results across all hardware and library versions."
    ], code: `from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline

X = [[1.0], [2.0], [3.0], [4.0], [5.0], [6.0]]
y = [0, 0, 0, 1, 1, 1]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.33, random_state=42, stratify=y)
model = make_pipeline(SimpleImputer(), LogisticRegression())
model.fit(X_train, y_train)
print(model.score(X_test, y_test))  # toy example, not a reliable evaluation` },
    { heading: "Persistence and APIs", paragraphs: [
      "sqlite3 supports local relational storage; use parameter placeholders rather than string interpolation for values and commit transactions deliberately. SQLAlchemy provides Core and ORM abstractions; Alembic records schema migrations. Treat a schema change as a versioned operation, not a manual edit that other environments cannot reproduce.",
      "Validate external inputs with Pydantic or equivalent boundary validation. HTTP clients need explicit timeouts and status checks. FastAPI can expose typed endpoints; resource-oriented APIs use clear URLs, methods and status codes. For model serving, version the model and preprocessing together and validate input shape and types."
    ], code: `import sqlite3
from contextlib import closing

with closing(sqlite3.connect("experiments.db")) as db:
    with db:
        db.execute("CREATE TABLE IF NOT EXISTS runs (name TEXT, score REAL)")
        db.execute("INSERT INTO runs (name, score) VALUES (?, ?)",
                   ("baseline", 0.85))` }
  ],
  security: [
    { heading: "Protect inputs and secrets", paragraphs: [
      "Use parameterized SQL for values, not string formatting; placeholders do not safely substitute SQL identifiers, so allowlist any dynamic table or column names. Invoke subprocesses with a list of arguments and no shell where possible. Validate inputs and avoid passing user text into a shell.",
      "Never load pickle from an untrusted source; deserialization may execute code. Use safer data formats for untrusted inputs and validate their contents. Keep credentials outside source control, restrict access and do not print them in logs. Rotate a secret if it is exposed."
    ] },
    { heading: "Dependencies and authentication", paragraphs: [
      "Store passwords with a dedicated, slow password-hashing scheme such as Argon2id through a maintained library, using its generated per-password salt and recommended settings; never use a fast general-purpose hash by itself. Use a secret manager or environment-based injection for service tokens and grant the least privilege needed.",
      "Audit dependencies with tools such as pip-audit and use Bandit as one source of static security feedback. Neither replaces code review, patching or monitoring. Model artifacts, datasets and dependencies from untrusted sources can execute code or contain sensitive information; verify their provenance."
    ] }
  ],
  internals: [
    { heading: "Useful mental models, not implementation promises", paragraphs: [
      "CPython compiles source into bytecode interpreted by its runtime. dis can display bytecode, but instructions and optimizations vary by Python version. Modern CPython can specialize operations based on observed types; do not assume one bytecode listing explains the performance of every workload.",
      "Dictionaries and sets use hash-based lookup. Hash collisions are resolved internally, so lookup is average-case fast but not guaranteed constant time. Keys must obey the equality and hashing contract. The exact table layout is an implementation detail."
    ], code: `import dis

def add(a, b):
    return a + b

dis.dis(add)  # output depends on the Python version` },
    { heading: "Memory and imports", paragraphs: [
      "In CPython, reference counts reclaim many objects promptly and the cyclic collector handles unreachable reference cycles. Other Python implementations may behave differently, so use explicit context managers for important resources. Imports search configured locations and cache loaded modules in sys.modules; module-level side effects happen on the initial import.",
      "Internals help explain measurements, but start optimization with a profile, efficient data structures and suitable native array operations. Do not infer the memory behavior of a large native tensor solely from Python object counts."
    ] }
  ],
  capstone: [
    { heading: "Build an end-to-end data project", paragraphs: [
      "Choose a question and a small dataset with a clear license and provenance. Record the target, units, missing-value assumptions and split strategy. Build a repeatable command that loads and validates the data, trains a simple baseline, evaluates on held-out data and writes the metrics and configuration.",
      "Use a pipeline so fitted preprocessing is learned only from training data. Add tests for a small known dataset, invalid input and train/test isolation. Store dependencies and run instructions; do not commit private data, secrets or large artifacts without a deliberate policy."
    ] },
    { heading: "Communicate and extend", paragraphs: [
      "Write down the metric, baseline, limitations and situations in which the evaluation may not generalize. A useful next step is a small API or batch inference command that loads a trusted, versioned model and uses the same preprocessing as training. Add timeouts, logging and error handling where appropriate.",
      "The existing builds are optional extensions: packaging, an API, async workers and design review practice different engineering skills. Choose a project relevant to your role and complete it well rather than building infrastructure before the analysis works."
    ] }
  ]
};
