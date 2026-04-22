import {
    type RouteConfig,
    route,
} from "@react-router/dev/routes";

export default [
    route("/", "routes/home.tsx"),
    route("/natal", "routes/Natal.tsx"),
] satisfies RouteConfig;
