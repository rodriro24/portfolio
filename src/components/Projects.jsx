"use client";
import React, { useEffect, useState } from "react";
import { assets, workData } from "../../assets/assets";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@radix-ui/themes";
import { useLanguage } from "@/context/LanguageContext";

const Projects = () => {
  const { t } = useLanguage();
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const API_URL =
      "https://myadmin-cms-personal.vercel.app/api/public/projects";
    const API_KEY = "926fb2f3b1062edc128e346afa9033eb0e1782a61baa34c5cb31ee0c6bf3e998";

    async function fetchProjects() {
      try {
        const res = await fetch(API_URL, {
          method: "GET",
          headers: {
            "x-api-key": API_KEY,
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data = await res.json();
        setProjects(data);
        setIsLoading(false);
      } catch (err) {
        console.error("Error:", err);
      }
    }
    fetchProjects();
  }, []);
  return (
    <div id="projects" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className={"text-center mb-2 text-lg ovo"}> {t('projects', 'secondarytitle')} </h4>
      <h2 className="text-center text-5xl ovo">{t('projects', 'title')}</h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 ovo">
        {t('projects', 'text')}
      </p>
      <div className="gridAuto my-10 gap-5">
        { !isLoading ? projects.map((project, i) => {
          return (
            <div
              key={i}
              style={{ backgroundImage: `url(${project.media[0]})` }}
              className="aspect-square bg-no-repeat bg-cover bg-center rounded-lg relative group"
            >
              <div className="bg-white w-10/12 rounded-md absolute bottom-5 left-1/2 -translate-x-1/2 py-3 px-5 flex items-center justify-between duration-500 group-hover:bottom-7 cursor-pointer">
                <div>
                  <h2 className="font-semibold">{project.title}</h2>
                  <p className="text-sm text-gray-700">{project.description}</p>
                </div>
                <div className="border border-black rounded-full w-9 aspect-square flex items-center justify-center shadow-[2px_2px_0_#000] transition-all duration-500">
                  <Link href={project.links.deploy.url} target="_blank" rel="noopener noreferrer">
                    <Image
                      src={assets.send_icon}
                      alt="send icon"
                      className="w-5"
                    />
                  </Link>
                </div>
              </div>
            </div>
          );
        }) : (
          <>
              <Skeleton width="250px" height="250px"/>
              <Skeleton width="250px" height="250px"/>
              <Skeleton width="250px" height="250px" />
              <Skeleton width="250px" height="250px"/>
          </>)}
      </div>

      {projects.length > 4 && !isLoading && (
        <Link
        href={"/projects"}
        className="w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] rounded-full px-10 py-3 mx-auto my-20"
        
      >
        {t('projects', 'button')}
        <Image
          src={assets.right_arrow_bold}
          alt="right arrow"
          className="w-4"
        />
      </Link>
      )}
    </div>
  );
};

export default Projects;
