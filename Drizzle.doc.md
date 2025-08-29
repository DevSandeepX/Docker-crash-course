## Docker crash course

<pre>
  <h1>Create Docker Container</h1>

  <code>
   docker run --name mypostgres -e POSTGRES_USER=myuser -e POSTGRES_PASSWORD=mypassword -e POSTGRES_DB=mydatabase -p 5432:5432 -d postgres
   
  </code>
</pre>
