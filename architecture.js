const diagrams = [
  {
    "i": 0,
    "title": "Replay and independent validation",
    "note": "The replay API rejects a parity mismatch before running the shadow study. The SPSC ring belongs to a separate benchmark.",
    "file": "maps/0-0.svg",
    "refs": [
      "ChronosQ",
      "chronosq/api.py",
      "chronosq/research.py",
      "core/main.cpp"
    ]
  },
  {
    "i": 1,
    "title": "Two shards, four cache processes",
    "note": "A SHA-256 ring selects one pair. The router contacts both processes for writes and requires two acknowledgements. A one-sided success is ambiguous. Replica reads require an explicit stale-read option.",
    "file": "maps/1-1.svg",
    "refs": [
      "distcache",
      "backend/client.py",
      "src/server.cpp"
    ]
  },
  {
    "i": 1,
    "title": "Inside each cache node",
    "note": "Each C++17 server holds its own in-memory cache. The listener closes new connections when the waiting queue reaches 128.",
    "file": "maps/1-2.svg",
    "refs": [
      "distcache",
      "src/server.cpp"
    ]
  },
  {
    "i": 2,
    "title": "Three-node replication",
    "note": "The leader role can move between nodes. Each node persists its own state by syncing a temporary file and renaming it. Local reads can lag a committed write.",
    "file": "maps/2-3.svg",
    "refs": [
      "quorumdb",
      "main.go"
    ]
  },
  {
    "i": 3,
    "title": "Local journal and live analytics",
    "note": "An accept record reaches disk before the event enters the pending queue. The consumer logs processing before applying a one-minute aggregate. Recovery replays the journal.",
    "file": "maps/3-4.svg",
    "refs": [
      "streamforge",
      "journal.go",
      "http.go"
    ]
  },
  {
    "i": 3,
    "title": "Optional Kafka deployment",
    "note": "A separate build uses Kafka and PostgreSQL. Consumers commit offsets after the database transaction succeeds. The local journal is outside this deployment.",
    "file": "maps/3-5.svg",
    "refs": [
      "streamforge",
      "backend_kafka.go"
    ]
  },
  {
    "i": 4,
    "title": "Direct GGUF installation",
    "note": "Bitloom Studio 0.11.0rc2 can install a published GGUF without a prepared registry. A previous local file can supply unchanged tensor ranges. Only a verified target is accepted.",
    "file": "maps/4-6.svg",
    "refs": [
      "bitloom",
      "src/bitloom_cli/direct.py",
      "src/bitloom_cli/studio.py"
    ]
  },
  {
    "i": 4,
    "title": "Progressive delivery",
    "note": "The owner prepares the registry once. The receiver can use a preview before fetching the remaining precision. Both stages preserve the native file size. Only the completed upgrade must match the original GGUF hash.",
    "file": "maps/4-7.svg",
    "refs": [
      "bitloom",
      "src/bitloom_cli/ggstage.py",
      "src/bitloom_cli/ggtransfer.py"
    ]
  },
  {
    "i": 5,
    "title": "Gateway and worker pools",
    "note": "The gateway scores each healthy worker by in-flight, queued and active requests. Every worker waits 25 ms after its first dequeue and batches up to four prompts. The default engine streams demo text.",
    "file": "maps/5-8.svg",
    "refs": [
      "inferflow",
      "backend/gateway.py",
      "backend/worker.py"
    ]
  },
  {
    "i": 6,
    "title": "Index and query boundaries",
    "note": "Python AST indexing updates SQLite synchronously. The optional FAISS ranking replaces hashed vectors for a query. Neo4j receives a separate export. The local retrieval path works without an LLM.",
    "file": "maps/6-9.svg",
    "refs": [
      "codegraph",
      "backend/engine.py",
      "backend/app.py"
    ]
  },
  {
    "i": 9,
    "title": "LangGraph design",
    "note": "The main Brepline README documents a template router and a bounded repair loop. The sibling brepline-div repository describes the same design. The standalone backend differs.",
    "file": "maps/9-10.svg",
    "refs": [
      "brepline"
    ]
  },
  {
    "i": 9,
    "title": "Standalone job backend",
    "note": "The separate brepline_backend repository exposes a different job API. A drawn profile can bypass language generation. The code includes a cache and a candidate repair loop.",
    "file": "maps/9-11.svg",
    "refs": [
      "brepline_backend",
      "cadpipe.py"
    ]
  },
  {
    "i": 7,
    "title": "Claim-level evidence",
    "note": "Research scope only. This view describes the evidence needed to assess an answer. It makes no assumptions about the retrieval engine or verifier.",
    "file": "maps/7-12.svg",
    "refs": []
  },
  {
    "i": 8,
    "title": "Website generation",
    "note": "The product description identifies FAISS and Pinecone for context retrieval. It does not establish the deployment topology or how the two stores are combined.",
    "file": "maps/8-13.svg",
    "refs": []
  }
];