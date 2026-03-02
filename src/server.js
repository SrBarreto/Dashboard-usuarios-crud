import { createServer, Model } from "miragejs";

export function makeServer({ environment = "development" } = {}) {
  let server = createServer({
    environment,

    models: {
      user: Model,
    },

    seeds(server) {
      server.create("user", {
        name: "Roger Barreto",
        email: "roger@email.com",
        cargo: "Desenvolvedor Front-end",
      });
      server.create("user", {
        name: "João Silva",
        email: "joao@exemplo.com",
        cargo: "Eletricista",
      });
    },

    routes() {
      this.urlPrefix = "http://localhost:3001"; // Mantemos a mesma URL que você já usa no Axios
      this.namespace = "";

      this.get("/users", (schema) => {
        return schema.users.all().models;
      });

      this.post("/users", (schema, request) => {
        let attrs = JSON.parse(request.requestBody);
        return schema.users.create(attrs);
      });

      this.put("/users/:id", (schema, request) => {
        let id = request.params.id;
        let attrs = JSON.parse(request.requestBody);
        return schema.users.find(id).update(attrs);
      });

      this.del("/users/:id", (schema, request) => {
        let id = request.params.id;
        return schema.users.find(id).destroy();
      });
    },
  });

  return server;
}
