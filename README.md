# Astrodingra · Heidelberg edition

Open index.html in a browser. All 14 diagrams and the science figures are local. Spotify, web fonts and external links use the network. The hero photograph is by Polansky, CC BY 3.0, with a CSS crop and shading. See the footer for credit and license links.

## Architecture sources

Each entry links to the source version by branch. SHA-256 values below identify the file contents reviewed. A diagram covers the named subsystem or deployment mode. Dashed arrows indicate optional, fallback, recovery or separate paths. Double arrows represent a request and response. Diagram colors identify local groups. Research and product overviews describe the supplied portfolio material only.



## ChronosQ

### [Replay and independent validation](maps/0-0.svg)

The replay API rejects a parity mismatch before running the shadow study. The SPSC ring belongs to a separate benchmark.

- [ChronosQ/README.md](https://github.com/dingra11/ChronosQ/blob/main/README.md) · d663f57a1311510ce3c6480feefdeffff662974bfb07d344794b0fa93001e49b

- [ChronosQ/chronosq/api.py](https://github.com/dingra11/ChronosQ/blob/main/chronosq/api.py) · e94aba7cc48d2062e95de08b9f078a7484e07b80ca66b4bda989fa6c4c10caf5

- [ChronosQ/chronosq/research.py](https://github.com/dingra11/ChronosQ/blob/main/chronosq/research.py) · 32595632972f57f6acc459b3b083a75fd0d4278b2f8b119791afee7d3ebc7d25

- [ChronosQ/core/main.cpp](https://github.com/dingra11/ChronosQ/blob/main/core/main.cpp) · deaac6967cd197e16181c454950e392c27ceac067444d3290c8f0fb9406cfe5b



## DistCache 2.0

### [Two shards, four cache processes](maps/1-1.svg)

A SHA-256 ring selects one pair. The router contacts both processes for writes and requires two acknowledgements. A one-sided success is ambiguous. Replica reads require an explicit stale-read option.

- [distcache/README.md](https://github.com/dingra11/distcache/blob/main/README.md) · e78a58f681d633856ad4dc9e62a626cc6e8924ce7ecdef2094a36212ddd07f51

- [distcache/backend/client.py](https://github.com/dingra11/distcache/blob/main/backend/client.py) · dc0c81f1b7a4154240cdbde496f1b57d19de3ad94b0990e84723f3b6370091dd

- [distcache/src/server.cpp](https://github.com/dingra11/distcache/blob/main/src/server.cpp) · ef20bc4ad64916fb5d5de13fe40e8b03c09566ee206960a05c69dd065e001523

### [Inside each cache node](maps/1-2.svg)

Each C++17 server holds its own in-memory cache. The listener closes new connections when the waiting queue reaches 128.

- [distcache/README.md](https://github.com/dingra11/distcache/blob/main/README.md) · e78a58f681d633856ad4dc9e62a626cc6e8924ce7ecdef2094a36212ddd07f51

- [distcache/src/server.cpp](https://github.com/dingra11/distcache/blob/main/src/server.cpp) · ef20bc4ad64916fb5d5de13fe40e8b03c09566ee206960a05c69dd065e001523



## QuorumDB

### [Three-node replication](maps/2-3.svg)

The leader role can move between nodes. Each node persists its own state by syncing a temporary file and renaming it. Local reads can lag a committed write.

- [quorumdb/README.md](https://github.com/dingra11/quorumdb/blob/main/README.md) · a74bbacacaa4b983b3e4c9f0243466a489df3e07c43038eaa0107157982f3bdb

- [quorumdb/main.go](https://github.com/dingra11/quorumdb/blob/main/main.go) · cb66cfe7c1f5e54bfb358b5e868a862ad9b5f0ec4a8585003ff1089c58631688



## StreamForge

### [Local journal and live analytics](maps/3-4.svg)

An accept record reaches disk before the event enters the pending queue. The consumer logs processing before applying a one-minute aggregate. Recovery replays the journal.

- [streamforge/README.md](https://github.com/dingra11/streamforge/blob/main/README.md) · 91b5377023348868fbc93bd5fcbbd326324f774762336e7eabfa5d01103d1906

- [streamforge/journal.go](https://github.com/dingra11/streamforge/blob/main/journal.go) · b46046af0c9d67bf927c2555e14f6390cdb99a89febfdadce209c144bb59797d

- [streamforge/http.go](https://github.com/dingra11/streamforge/blob/main/http.go) · 3ea73c0190a0c04ddd738ff4f930db3a29bd7e94789391f883f17b28634a07ae

### [Optional Kafka deployment](maps/3-5.svg)

A separate build uses Kafka and PostgreSQL. Consumers commit offsets after the database transaction succeeds. The local journal is outside this deployment.

- [streamforge/README.md](https://github.com/dingra11/streamforge/blob/main/README.md) · 91b5377023348868fbc93bd5fcbbd326324f774762336e7eabfa5d01103d1906

- [streamforge/backend_kafka.go](https://github.com/dingra11/streamforge/blob/main/backend_kafka.go) · 411a5d89f36caa8df54122478ee2522c9b6e8959dab6b9a14d78cf36bb62d999



## Bitloom

### [Direct GGUF installation](maps/4-6.svg)

Bitloom Studio 0.11.0rc2 can install a published GGUF without a prepared registry. A previous local file can supply unchanged tensor ranges. Only a verified target is accepted.

- [bitloom/README.md](https://github.com/dingra11/bitloom/blob/main/README.md) · 47d277cd3f9d568d277153275b173be31f1d7924f96581b8bdaaa209cdab89c5

- [bitloom/src/bitloom_cli/direct.py](https://github.com/dingra11/bitloom/blob/main/src/bitloom_cli/direct.py) · 4b9709070dd8a98a3abd01502e2d915980ffbfe1f1b40ee25f06c1b85dbb212b

- [bitloom/src/bitloom_cli/studio.py](https://github.com/dingra11/bitloom/blob/main/src/bitloom_cli/studio.py) · 1d7fe45d2ff65f51a356753f4960731d1425d40834fa91e92650f4a38c749806

### [Progressive delivery](maps/4-7.svg)

The owner prepares the registry once. The receiver can use a preview before fetching the remaining precision. Both stages preserve the native file size. Only the completed upgrade must match the original GGUF hash.

- [bitloom/README.md](https://github.com/dingra11/bitloom/blob/main/README.md) · 47d277cd3f9d568d277153275b173be31f1d7924f96581b8bdaaa209cdab89c5

- [bitloom/src/bitloom_cli/ggstage.py](https://github.com/dingra11/bitloom/blob/main/src/bitloom_cli/ggstage.py) · ac717d2704023868d2fb2ac292b6df927ca994f148596b6b8f6100b8f49f0839

- [bitloom/src/bitloom_cli/ggtransfer.py](https://github.com/dingra11/bitloom/blob/main/src/bitloom_cli/ggtransfer.py) · 230451e8cb310aed3ac223e83460507b38616366cdbe184823a98c41bbcef5d1



## InferFlow

### [Gateway and worker pools](maps/5-8.svg)

The gateway scores each healthy worker by in-flight, queued and active requests. Every worker waits 25 ms after its first dequeue and batches up to four prompts. The default engine streams demo text.

- [inferflow/README.md](https://github.com/dingra11/inferflow/blob/main/README.md) · 8b3ca38c88cf4361ff140138dd238943228e52e14662e2187e7f277d328fffeb

- [inferflow/backend/gateway.py](https://github.com/dingra11/inferflow/blob/main/backend/gateway.py) · 86a460825bcd892ad0d8a7472740945b205aaade5b46174258b2b06a68615f71

- [inferflow/backend/worker.py](https://github.com/dingra11/inferflow/blob/main/backend/worker.py) · c3395a21d105c1a66934edd2c6cf9a84e5ab7a6cc1cca07e1a131db3c61c826f



## CodeGraph

### [Index and query boundaries](maps/6-9.svg)

Python AST indexing updates SQLite synchronously. The optional FAISS ranking replaces hashed vectors for a query. Neo4j receives a separate export. The local retrieval path works without an LLM.

- [codegraph/README.md](https://github.com/dingra11/codegraph/blob/main/README.md) · e83e6844b316d38dd86de01482ef27223759ab485257c8f50302716dd36f042b

- [codegraph/backend/engine.py](https://github.com/dingra11/codegraph/blob/main/backend/engine.py) · 423c6cc5ceae3b33a3c654c758bf6a762a8851290dcfcb3f0e08b0acdc6ed8cf

- [codegraph/backend/app.py](https://github.com/dingra11/codegraph/blob/main/backend/app.py) · 31ebd2bf92ba5e4dc3ad26ffbe172d555738efa172776fb1cb4334509f25d116



## Atomic-Claim Evaluation

### [Claim-level evidence](maps/7-12.svg)

Research scope only. This view describes the evidence needed to assess an answer. It makes no assumptions about the retrieval engine or verifier.

Source — project description from the previous portfolio and supplied research notes. Implementation unverified.



## Sitee

### [Website generation](maps/8-13.svg)

The product description identifies FAISS and Pinecone for context retrieval. It does not establish the deployment topology or how the two stores are combined.

Source — project description from the previous portfolio and supplied research notes. Implementation unverified.



## Brepline

### [LangGraph design](maps/9-10.svg)

The main Brepline README documents a template router and a bounded repair loop. The sibling brepline-div repository describes the same design. The standalone backend differs.

- [brepline/README.md](https://github.com/dingra11/brepline/blob/main/README.md) · 10ecc3e823f07fd8706273fb3d791f78ad170d1a2b1d7ef79caac5f9d183a7dc

### [Standalone job backend](maps/9-11.svg)

The separate brepline_backend repository exposes a different job API. A drawn profile can bypass language generation. The code includes a cache and a candidate repair loop.

- [brepline_backend/README.md](https://github.com/dingra11/brepline_backend/blob/main/README.md) · 0a0f1e5c0f2deff13778dc26d0577092488f9eb612ee6355f862c416f60d7a5e

- [brepline_backend/cadpipe.py](https://github.com/dingra11/brepline_backend/blob/main/cadpipe.py) · 3cd4b63caf591178a44d6c12f8e7f7aa68a1eba664633489d356d9c1e64fc0cd



## Editable sources

Run python diagrams.py with Graphviz dot installed to regenerate the SVGs and architecture.js. Edit projects.js for summary text and app.js for the playlist.