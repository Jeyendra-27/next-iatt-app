"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

// Devicon v2.15.1 (MIT), self-hosted in public/icons/devicon/.
const DEVI = "/icons/devicon/";

const STACK = [
  ["React", "react/react-original.svg"],
  ["Next.js", "nextjs/nextjs-original.svg"],
  ["Angular", "angularjs/angularjs-original.svg"],
  ["TypeScript", "typescript/typescript-original.svg"],
  ["Java", "java/java-original.svg"],
  ["Python", "python/python-original.svg"],
  ["PHP", "php/php-original.svg"],
  ["WordPress", "wordpress/wordpress-plain.svg"],
  ["FastAPI", "fastapi/fastapi-original.svg"],
  ["Node.js", "nodejs/nodejs-original.svg"],
  ["Laravel", "laravel/laravel-plain.svg"],
  ["Spring", "spring/spring-original.svg"],
  ["Flutter", "flutter/flutter-original.svg"],
  ["Swift", "swift/swift-original.svg"],
  ["PostgreSQL", "postgresql/postgresql-original.svg"],
  ["MySQL", "mysql/mysql-original.svg"],
  ["MongoDB", "mongodb/mongodb-original.svg"],
  ["Redis", "redis/redis-original.svg"],
  ["TensorFlow", "tensorflow/tensorflow-original.svg"],
  ["PyTorch", "pytorch/pytorch-original.svg"],
  ["Docker", "docker/docker-original.svg"],
  ["Kubernetes", "kubernetes/kubernetes-plain.svg"],
  ["Azure", "azure/azure-original.svg"],
  ["AWS", "amazonwebservices/amazonwebservices-original-wordmark.svg"],
];

/**
 * Grid of technology icons, each swaying at its own random pace (the random
 * timing is assigned after mount to avoid a server/client hydration mismatch).
 */
export default function TechGrid() {
  const gridRef = useRef(null);

  // Give each icon its own random pace after mount (set on the DOM directly,
  // so the server HTML and first client render stay identical).
  useEffect(() => {
    gridRef.current?.querySelectorAll(".tcell img").forEach((img) => {
      img.style.setProperty("--dur", `${(3.4 + Math.random() * 2.4).toFixed(2)}s`);
      img.style.setProperty("--del", `${(-Math.random() * 3).toFixed(2)}s`);
    });
  }, []);

  return (
    <div className="tech-grid rv" id="techGrid" ref={gridRef}>
      {STACK.map(([name, path]) => (
        <div className="tcell" key={name}>
          <Image
            src={DEVI + path}
            alt={name}
            width={52}
            height={52}
            style={{ "--dur": "4s", "--del": "0s" }}
            onError={(e) => {
              e.currentTarget.style.opacity = ".25";
            }}
          />
          <span className="tname">{name}</span>
        </div>
      ))}
    </div>
  );
}
