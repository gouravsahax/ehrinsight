# EHR Insight

Secure EHR Insight and Clinical Validator project with ingestion scripts, hybrid RAG, guardrails, testing, a Gradio UI, and more.

## Data Ingestion Pipeline

![Data Ingestion Pipeline](docs/ingestion-pipeline.jpg)

### How it works

1. **Upload:** An admin uploads an EHR CSV file to **Amazon S3 (`incoming/`)**.
2. **Queue the job:** S3 fires an event that puts a message into **Amazon SQS (Ingestion Queue)**.
3. **Download & validate:** A Dockerized **EC2 worker** polls the queue, downloads the CSV, and checks if it is valid.
   - **If invalid:** The message is sent to the **SQS Dead-Letter Queue** so it can be inspected later without blocking other files.
4. **Build text & store rows:** If valid, the worker turns each row into clean clinical text and upserts new records into **Amazon RDS (PostgreSQL)**.
5. **Embed & index:** The worker generates embeddings in batches using **BioClinical-ModernBERT**, then saves the vectors (**pgvector**) and full-text search index (**BM25 / FTS**) in PostgreSQL for hybrid RAG search.
6. **Finish up:** Once saved, the CSV is moved to **S3 (`processed/`)** and the SQS message is deleted.
