import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.nys.cl",
      },
      {
        protocol: "https",
        hostname: "nys.cl",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/index.php/quienes-somos",
        destination: "/#trayectoria",
        permanent: true,
      },
      {
        source: "/index.php/bienes-raices-e-inversiones",
        destination: "/#areas",
        permanent: true,
      },
      {
        source: "/index.php/arriendos-publicos-y-privados",
        destination: "/#areas",
        permanent: true,
      },
      {
        source: "/index.php/consultoria",
        destination: "/#areas",
        permanent: true,
      },
      {
        source: "/index.php/consultoria-2",
        destination: "/#areas",
        permanent: true,
      },
      {
        source: "/index.php/retail",
        destination: "/#areas",
        permanent: true,
      },
      {
        source: "/index.php/clientes",
        destination: "/#clientes",
        permanent: true,
      },
      {
        source: "/index.php/algunas-de-nuestras-asesorias",
        destination: "/#activos",
        permanent: true,
      },
      {
        source: "/index.php/oficina-virtual",
        destination: "https://www.nysresidencial.cl/oficina-virtual/login",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
