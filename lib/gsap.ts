"use client";

/**
 * Point d'entrée unique de GSAP : les plugins sont enregistrés une seule fois,
 * uniquement côté client. Importer gsap depuis ce fichier, jamais depuis "gsap".
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { CustomEase } from "gsap/CustomEase";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase, Draggable, useGSAP);
}

export { gsap, ScrollTrigger, SplitText, Flip, CustomEase, Draggable, useGSAP };
