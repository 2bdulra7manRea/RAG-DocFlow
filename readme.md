

## Core idea
this system receive documents from the users and store them in db in the document entity. and track the process as history entity
this history entity will track the processing of the document either is embedded or not from the LLM




[document]=>[chunk]=>[embed]=>[store_vector_database]
[question]=>[embed]=>[search_vector_database]=>[LLM_generate_text]