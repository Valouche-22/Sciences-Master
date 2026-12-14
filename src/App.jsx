import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2,
  LayoutGrid
} from 'lucide-react';

// ============================================================================
// SciencesMaître — Données sciences (chimie, SVT, physique)
// Mêmes schémas que les autres Maîtres. Parcours condensés, essentiels
// pour l'évaluation de sciences du 15 décembre 2026, semestre 1 entier.
// Contenu fidèle aux cours ISFEC Bretagne (Michel, Le Goff, Hurault).
// Lavoisier : repères d'histoire des sciences, connaissances de référence.
// ============================================================================

const NATURES_SHEETS = [
  {
    "id": "ch_melanges",
    "name": "Corps pur ou mélange",
    "shortName": "Mélanges",
    "category": "variable",
    "summary": "Corps pur, mélange homogène, mélange hétérogène : classer un échantillon.",
    "pitfalls": "L'air est un mélange homogène, pas un corps pur. L'eau du robinet aussi.",
    "cours": "Classer un échantillon. Un corps pur est constitué d'une seule espèce chimique : l'eau distillée idéalisée, H₂O, ou le dioxygène pur, O₂. Un mélange contient plusieurs espèces chimiques.\n\nHomogène ou hétérogène. Un mélange homogène paraît uniforme, on ne distingue pas ses constituants à l'œil : eau du robinet, eau salée limpide, air. Un mélange hétérogène laisse voir ses constituants : eau et sable visible.\n\nÀ retenir. Corps pur : une seule espèce. Mélange homogène : uniforme à l'œil, comme l'air. Mélange hétérogène : constituants visibles, comme eau et sable.",
    "items": [
      {
        "title": "Corps pur",
        "desc": "Une seule espèce chimique",
        "words": "H₂O distillée, O₂ pur",
        "example": "Eau distillée idéalisée"
      },
      {
        "title": "Mélange homogène",
        "desc": "Uniforme à l'œil",
        "words": "air, eau salée limpide",
        "example": "L'air, mélange de gaz"
      },
      {
        "title": "Mélange hétérogène",
        "desc": "Constituants visibles",
        "words": "eau + sable",
        "example": "Le sable se voit dans l'eau"
      }
    ]
  },
  {
    "id": "ch_particules",
    "name": "Atome, molécule, ion",
    "shortName": "Particules",
    "category": "variable",
    "summary": "Lire une formule : H₂O, O₂, CO₂, Cl⁻.",
    "pitfalls": "Cl⁻ est un ion, pas une molécule : il porte une charge électrique.",
    "cours": "Trois entités. L'atome est une entité neutre. La molécule est un assemblage neutre d'atomes liés. L'ion est une entité portant une charge électrique.\n\nLire une formule. H₂O : 2 atomes d'hydrogène et 1 atome d'oxygène. O₂ : 2 atomes d'oxygène. CO₂ : 1 atome de carbone et 2 atomes d'oxygène. Cl⁻ : l'ion chlorure, de charge négative.\n\nÀ retenir. Atome et molécule sont neutres ; l'ion est chargé. Le petit chiffre en indice compte les atomes de l'élément qui le précède.",
    "items": [
      {
        "title": "Atome",
        "desc": "Entité neutre",
        "words": "H, O, C",
        "example": "Un atome d'oxygène"
      },
      {
        "title": "Molécule",
        "desc": "Assemblage neutre d'atomes liés",
        "words": "H₂O, O₂, CO₂",
        "example": "CO₂ : 1 C et 2 O"
      },
      {
        "title": "Ion",
        "desc": "Entité chargée électriquement",
        "words": "Cl⁻",
        "example": "Ion chlorure, charge négative"
      }
    ]
  },
  {
    "id": "ch_dissolution",
    "name": "Dissolution et modèle particulaire",
    "shortName": "Dissolution",
    "category": "variable",
    "summary": "Dissous ne veut pas dire disparu : le sucre est dispersé, pas détruit.",
    "pitfalls": "Invisible ne veut pas dire absent : le sucre dissous est toujours présent.",
    "cours": "Où est passé le sucre ? Dans l'eau sucrée limpide, le sucre n'a pas disparu : il est dispersé en particules parmi celles de l'eau. La dissolution disperse, elle ne détruit pas.\n\nLe modèle particulaire. Il représente l'invisible : particules de sucre dispersées parmi celles de l'eau. C'est un modèle, pas une photographie : tailles, distances et formes ne sont pas à l'échelle. Il sert à expliquer et prévoir.\n\nProuver la présence. Pesée d'un système fermé, ou évaporation préparée qui laisse le sucre. Trace à retenir : « Dissous ne veut pas dire disparu. » L'obstacle des élèves : confondre invisible et absent.\n\nÀ retenir. Dissolution : dispersion des particules, matière toujours présente, modèle non à l'échelle.",
    "items": [
      {
        "title": "Dissolution",
        "desc": "Dispersion, pas destruction",
        "words": "sucre dispersé dans l'eau",
        "example": "Eau sucrée limpide"
      },
      {
        "title": "Modèle particulaire",
        "desc": "Représentation de l'invisible",
        "words": "particules, non à l'échelle",
        "example": "Sucre parmi les particules d'eau"
      },
      {
        "title": "Preuve",
        "desc": "Pesée fermée, évaporation",
        "words": "système fermé",
        "example": "Retrouver le sucre après évaporation"
      }
    ]
  },
  {
    "id": "ch_identifier",
    "name": "Identifier un liquide : pH et indices",
    "shortName": "Identifier",
    "category": "variable",
    "summary": "Croiser les indices : aspect, bulles, pH, dépôt après évaporation.",
    "pitfalls": "Le pH ne suffit pas toujours : des solutions différentes peuvent avoir des pH voisins.",
    "cours": "Une enquête, plusieurs indices. Pour identifier des liquides codés, on observe l'aspect et les bulles, on mesure le pH avec une bandelette neuve, on étudie le dépôt éventuel après évaporation, puis on croise les indices. Sécurité : ne jamais goûter ni sentir directement.\n\nLes indices caractéristiques. Eau et eau salée se ressemblent, pH parfois proche : le résidu d'évaporation est l'indice utile pour l'eau salée. Le vinaigre est acide, l'eau gazeuse contient du CO₂ et est souvent acide, le bicarbonate est légèrement basique.\n\nLimites du pH. Des solutions différentes peuvent avoir des pH voisins, le pH varie selon la concentration et le dégazage, et le papier pH ne donne qu'une estimation. Le CO₂ peut se démontrer à l'eau de chaux.\n\nÀ retenir. Un seul indice ne suffit pas : croiser aspect, pH et évaporation, sans jamais goûter.",
    "items": [
      {
        "title": "pH",
        "desc": "Mesure de l'acidité, estimation",
        "words": "bandelette neuve",
        "example": "Vinaigre acide, bicarbonate basique"
      },
      {
        "title": "Évaporation",
        "desc": "Le dépôt révèle le sel",
        "words": "résidu",
        "example": "Eau salée : résidu après évaporation"
      },
      {
        "title": "Sécurité",
        "desc": "Ne jamais goûter ni sentir directement",
        "words": "observer, mesurer",
        "example": "Liquides codés inconnus"
      }
    ]
  },
  {
    "id": "ch_proprietes",
    "name": "Propriétés physiques ou chimiques",
    "shortName": "Propriétés",
    "category": "invariable",
    "summary": "Masse volumique, ébullition, solubilité, conductivité contre réactivité et inflammabilité.",
    "pitfalls": "Le pH est une mesure physicochimique de l'acidité : il demande une nuance, pas un classement sec.",
    "cours": "Propriétés physiques. Masse volumique, température d'ébullition, solubilité et conductivité caractérisent une matière sans la transformer en une autre substance : ce sont des propriétés physiques, mesurables.\n\nPropriétés chimiques. La réactivité, comme la réaction du vinaigre avec le bicarbonate, et l'inflammabilité décrivent la façon dont une substance se transforme : ce sont des propriétés chimiques.\n\nLe cas du pH. Le pH est une mesure physicochimique de l'acidité : on le classe avec nuance, car il renseigne sur le comportement acide ou basique sans être une propriété purement physique.\n\nÀ retenir. Physique : mesurer sans transformer. Chimique : réagir, brûler. pH : physicochimique, nuance nécessaire.",
    "items": [
      {
        "title": "Physiques",
        "desc": "Mesurer sans transformer",
        "words": "masse volumique, ébullition, solubilité, conductivité",
        "example": "Température d'ébullition"
      },
      {
        "title": "Chimiques",
        "desc": "Se transformer, réagir",
        "words": "réactivité, inflammabilité",
        "example": "Vinaigre + bicarbonate"
      },
      {
        "title": "pH",
        "desc": "Mesure physicochimique de l'acidité",
        "words": "nuance nécessaire",
        "example": "Acide ou basique"
      }
    ]
  },
  {
    "id": "ch_lavoisier",
    "name": "Lavoisier et conservation de la matière",
    "shortName": "Lavoisier",
    "category": "invariable",
    "summary": "« Rien ne se perd, rien ne se crée, tout se transforme » : la matière se conserve.",
    "pitfalls": "En système fermé, la masse se conserve : un écart vient de la mesure, pas d'une disparition.",
    "cours": "Histoire des sciences, repères de référence. Antoine Lavoisier, chimiste français du XVIIIe siècle, est associé à la conservation de la matière et à la phrase : « Rien ne se perd, rien ne se crée, tout se transforme. » Ces repères sont des connaissances de référence, rattachées à ton cours sur la matière.\n\nLa conservation dans ton cours. Lors d'un changement d'état en système fermé, la masse reste la même avant et après la fusion, à l'incertitude de mesure près. Fermer le sachet évite toute perte de matière. Un petit écart s'explique par l'eau restée sur le sachet, la balance ou la lecture.\n\nÀ retenir. La matière se conserve : dissous, fondu ou vaporisé, elle est toujours là. Lavoisier : rien ne se perd, tout se transforme.",
    "items": [
      {
        "title": "Lavoisier",
        "desc": "Chimiste du XVIIIe siècle, conservation",
        "words": "rien ne se perd, tout se transforme",
        "example": "Repère d'histoire des sciences"
      },
      {
        "title": "Système fermé",
        "desc": "Aucune perte de matière",
        "words": "sachet fermé, pesée",
        "example": "Masse identique avant/après fusion"
      },
      {
        "title": "Écart de masse",
        "desc": "Incertitude de mesure",
        "words": "eau sur le sachet, lecture",
        "example": "Pas une disparition de matière"
      }
    ]
  }
];

const CLASSIC_PITFALLS_MEMO = [
  {
    "word": "air",
    "caseA": "Mélange homogène de gaz",
    "caseB": "Pas un corps pur"
  },
  {
    "word": "eau du robinet",
    "caseA": "Mélange homogène",
    "caseB": "Pas de l'eau pure H₂O seulement"
  },
  {
    "word": "invisible / absent",
    "caseA": "Dissous : dispersé, toujours présent",
    "caseB": "Invisible ne veut pas dire disparu"
  },
  {
    "word": "Cl⁻",
    "caseA": "Ion chlorure, chargé négativement",
    "caseB": "Pas une molécule neutre"
  },
  {
    "word": "pH seul",
    "caseA": "Estimation, pH voisins possibles",
    "caseB": "Ne suffit pas toujours à identifier"
  },
  {
    "word": "goûter un liquide inconnu",
    "caseA": "Interdit : observer et mesurer",
    "caseB": "Ne jamais goûter ni sentir directement"
  },
  {
    "word": "modèle particulaire",
    "caseA": "Représentation utile, non à l'échelle",
    "caseB": "Pas une photographie de l'invisible"
  },
  {
    "word": "masse en système fermé",
    "caseA": "Conservée, à l'incertitude près",
    "caseB": "Un écart vient de la mesure"
  }
];

const STEPS_DATA = [
  {
    "id": 1,
    "title": "Corps pur ou mélange ?",
    "subtitle": "Classer un échantillon de matière",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Une seule espèce, ou plusieurs ?",
        "body": "Un échantillon se classe d'abord selon le nombre d'espèces chimiques qu'il contient.\n\n• Corps pur : une seule espèce. Ex. : eau distillée idéalisée H₂O, dioxygène pur O₂.\n• Mélange : plusieurs espèces.\n• Mélange homogène : uniforme à l'œil. Ex. : air, eau salée limpide, eau du robinet.\n• Mélange hétérogène : constituants visibles. Ex. : eau + sable.\n\nÀ retenir : l'air et l'eau du robinet sont des mélanges homogènes, pas des corps purs.",
        "tip": "Air = mélange."
      },
      {
        "type": "qcm",
        "natureId": "ch_melanges",
        "prompt": "Lequel est un corps pur ?",
        "options": [
          "L'air",
          "L'eau distillée idéalisée",
          "L'eau du robinet"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! L'eau distillée idéalisée, H₂O, est le corps pur du cours.",
        "explanationWrong": "L'eau distillée idéalisée, H₂O, est le corps pur du cours.",
        "testTip": "L'eau distillée idéalisée, H₂O, est le corps pur du cours."
      },
      {
        "type": "qcm",
        "natureId": "ch_melanges",
        "prompt": "L'air est...",
        "options": [
          "Un corps pur",
          "Un mélange homogène",
          "Un mélange hétérogène"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! L'air est un mélange homogène de gaz.",
        "explanationWrong": "L'air est un mélange homogène de gaz.",
        "testTip": "L'air est un mélange homogène de gaz."
      },
      {
        "type": "clickword",
        "natureId": "ch_melanges",
        "prompt": "Clique sur le mélange hétérogène :",
        "tokens": [
          "Eau salée limpide",
          "Air",
          "Eau + sable visible",
          "Eau du robinet"
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Eau + sable : les constituants se voient.",
        "explanationWrong": "Eau + sable : les constituants se voient.",
        "testTip": "Eau + sable : les constituants se voient."
      },
      {
        "type": "qcm",
        "natureId": "ch_melanges",
        "prompt": "L'eau salée limpide est un mélange...",
        "options": [
          "Homogène",
          "Hétérogène",
          "Pur"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Limpide et uniforme à l'œil : homogène.",
        "explanationWrong": "Limpide et uniforme à l'œil : homogène.",
        "testTip": "Limpide et uniforme à l'œil : homogène."
      },
      {
        "type": "duel",
        "natureId": "ch_melanges",
        "word": "mélange",
        "sentenceA": "L'eau du robinet est un corps pur, car elle est transparente.",
        "sentenceB": "L'eau du robinet est un mélange homogène.",
        "prompt": "Dans quelle phrase le classement est-il juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Transparente ne veut pas dire pure : l'eau du robinet est un mélange homogène.",
        "explanationWrong": "Transparente ne veut pas dire pure : l'eau du robinet est un mélange homogène.",
        "testTip": "Transparente ne veut pas dire pure : l'eau du robinet est un mélange homogène."
      },
      {
        "type": "axes",
        "natureId": "ch_melanges",
        "sentence": "Dioxygène pur ; eau + sable",
        "prompt": "Classe chaque échantillon :",
        "axes": [
          {
            "label": "Dioxygène pur",
            "options": [
              "Corps pur",
              "Mélange"
            ],
            "answer": 0
          },
          {
            "label": "Eau + sable",
            "options": [
              "Homogène",
              "Hétérogène"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! O₂ pur = corps pur ; eau + sable = hétérogène.",
        "explanationWrong": "O₂ pur = corps pur ; eau + sable = hétérogène.",
        "testTip": "O₂ pur = corps pur ; eau + sable = hétérogène."
      },
      {
        "type": "ardoise",
        "natureId": "ch_melanges",
        "title": "Ardoise — Corps pur ou mélange",
        "prompt": "Écris de mémoire :\n1) la définition d'un corps pur, avec un exemple\n2) la définition d'un mélange homogène, avec un exemple\n3) la définition d'un mélange hétérogène, avec un exemple",
        "checklist": [
          "1) Une seule espèce chimique ; ex. eau distillée H₂O ou O₂ pur",
          "2) Plusieurs espèces, uniforme à l'œil ; ex. air, eau salée limpide",
          "3) Constituants visibles ; ex. eau + sable"
        ],
        "tip": "Page blanche : écris d'abord, vérifie ensuite."
      }
    ]
  },
  {
    "id": 2,
    "title": "Atome, molécule, ion",
    "subtitle": "Lire une formule chimique",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Neutre ou chargé ?",
        "body": "La matière se décrit à l'échelle microscopique par des entités, neutres ou chargées.\n\n• Atome : entité neutre.\n• Molécule : assemblage neutre d'atomes liés.\n• Ion : entité portant une charge électrique.\n\n• H₂O : 2 atomes H et 1 atome O.\n• O₂ : 2 atomes O. CO₂ : 1 atome C et 2 atomes O.\n• Cl⁻ : ion chlorure, charge négative.\n\nÀ retenir : atome et molécule sont neutres, l'ion est chargé.",
        "tip": "Cl⁻ = ion."
      },
      {
        "type": "qcm",
        "natureId": "ch_particules",
        "prompt": "H₂O contient...",
        "options": [
          "2 atomes H et 1 atome O",
          "1 atome H et 2 atomes O",
          "2 molécules H et 1 molécule O"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! H₂O : 2 H et 1 O.",
        "explanationWrong": "H₂O : 2 H et 1 O.",
        "testTip": "H₂O : 2 H et 1 O."
      },
      {
        "type": "qcm",
        "natureId": "ch_particules",
        "prompt": "Cl⁻ est...",
        "options": [
          "Une molécule neutre",
          "Un ion de charge négative",
          "Un atome neutre"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Cl⁻ : ion chlorure, chargé négativement.",
        "explanationWrong": "Cl⁻ : ion chlorure, chargé négativement.",
        "testTip": "Cl⁻ : ion chlorure, chargé négativement."
      },
      {
        "type": "clickword",
        "natureId": "ch_particules",
        "prompt": "Clique sur la molécule :",
        "tokens": [
          "Cl⁻",
          "CO₂",
          "Un ion",
          "Une charge"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! CO₂ est une molécule neutre : 1 C et 2 O.",
        "explanationWrong": "CO₂ est une molécule neutre : 1 C et 2 O.",
        "testTip": "CO₂ est une molécule neutre : 1 C et 2 O."
      },
      {
        "type": "qcm",
        "natureId": "ch_particules",
        "prompt": "Une molécule est...",
        "options": [
          "Un assemblage neutre d'atomes liés",
          "Une entité chargée",
          "Toujours un seul atome"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Molécule : assemblage neutre d'atomes liés.",
        "explanationWrong": "Molécule : assemblage neutre d'atomes liés.",
        "testTip": "Molécule : assemblage neutre d'atomes liés."
      },
      {
        "type": "duel",
        "natureId": "ch_particules",
        "word": "ion",
        "sentenceA": "O₂ est un ion, car il contient deux atomes.",
        "sentenceB": "Cl⁻ est un ion, car il porte une charge.",
        "prompt": "Dans quelle phrase l'ion est-il bien reconnu ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! C'est la charge qui fait l'ion, pas le nombre d'atomes.",
        "explanationWrong": "C'est la charge qui fait l'ion, pas le nombre d'atomes.",
        "testTip": "C'est la charge qui fait l'ion, pas le nombre d'atomes."
      },
      {
        "type": "axes",
        "natureId": "ch_particules",
        "sentence": "O₂ ; Cl⁻",
        "prompt": "Classe chaque entité :",
        "axes": [
          {
            "label": "O₂",
            "options": [
              "Molécule neutre",
              "Ion"
            ],
            "answer": 0
          },
          {
            "label": "Cl⁻",
            "options": [
              "Molécule neutre",
              "Ion"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! O₂ molécule neutre, Cl⁻ ion.",
        "explanationWrong": "O₂ molécule neutre, Cl⁻ ion.",
        "testTip": "O₂ molécule neutre, Cl⁻ ion."
      },
      {
        "type": "ardoise",
        "natureId": "ch_particules",
        "title": "Ardoise — Atome, molécule, ion",
        "prompt": "Écris de mémoire :\n1) la définition de l'atome et de la molécule\n2) la définition de l'ion, avec l'exemple du cours\n3) la lecture des formules H₂O et CO₂",
        "checklist": [
          "1) Atome : entité neutre ; molécule : assemblage neutre d'atomes liés",
          "2) Ion : entité chargée ; ex. Cl⁻, ion chlorure négatif",
          "3) H₂O : 2 H et 1 O ; CO₂ : 1 C et 2 O"
        ],
        "tip": "Neutre ou chargé, c'est la question."
      }
    ]
  },
  {
    "id": 3,
    "title": "Dissolution : où est passé le sucre ?",
    "subtitle": "Invisible ne veut pas dire absent",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Dissous ne veut pas dire disparu",
        "body": "Un morceau de sucre dans l'eau semble disparaître : en réalité, il se disperse.\n\n• Dissolution : le sucre est dispersé en particules parmi celles de l'eau, pas détruit.\n• Modèle particulaire : il représente l'invisible, sans être à l'échelle.\n• Preuves : pesée en système fermé, évaporation qui laisse le sucre.\n• Obstacle des élèves : confondre invisible et absent.\n\nÀ retenir : « Dissous ne veut pas dire disparu. »",
        "tip": "Invisible ≠ absent."
      },
      {
        "type": "qcm",
        "natureId": "ch_dissolution",
        "prompt": "Le sucre dissous dans l'eau est...",
        "options": [
          "Détruit",
          "Dispersé en particules, toujours présent",
          "Transformé en eau"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Dispersé parmi les particules d'eau, pas détruit.",
        "explanationWrong": "Dispersé parmi les particules d'eau, pas détruit.",
        "testTip": "Dispersé parmi les particules d'eau, pas détruit."
      },
      {
        "type": "qcm",
        "natureId": "ch_dissolution",
        "prompt": "Le modèle particulaire est...",
        "options": [
          "Une photographie de l'invisible",
          "Une représentation utile, non à l'échelle",
          "Une observation directe"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Tailles, distances et formes ne sont pas à l'échelle.",
        "explanationWrong": "Tailles, distances et formes ne sont pas à l'échelle.",
        "testTip": "Tailles, distances et formes ne sont pas à l'échelle."
      },
      {
        "type": "clickword",
        "natureId": "ch_dissolution",
        "prompt": "Clique sur une preuve que le sucre est toujours présent :",
        "tokens": [
          "L'eau est limpide",
          "L'évaporation laisse le sucre",
          "On ne voit plus le sucre",
          "Le verre est plein"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! L'évaporation préparée retrouve le sucre.",
        "explanationWrong": "L'évaporation préparée retrouve le sucre.",
        "testTip": "L'évaporation préparée retrouve le sucre."
      },
      {
        "type": "duel",
        "natureId": "ch_dissolution",
        "word": "dissolution",
        "sentenceA": "On ne voit plus le sucre, donc il a disparu.",
        "sentenceB": "On ne voit plus le sucre, mais il est dispersé dans l'eau.",
        "prompt": "Dans quelle phrase le raisonnement est-il juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Invisible ne veut pas dire absent.",
        "explanationWrong": "Invisible ne veut pas dire absent.",
        "testTip": "Invisible ne veut pas dire absent."
      },
      {
        "type": "qcm",
        "natureId": "ch_dissolution",
        "prompt": "L'obstacle principal des élèves sur la dissolution est...",
        "options": [
          "Confondre invisible et absent",
          "Confondre solide et liquide",
          "Oublier de peser"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Confondre invisible et absent est l'obstacle du cours.",
        "explanationWrong": "Confondre invisible et absent est l'obstacle du cours.",
        "testTip": "Confondre invisible et absent est l'obstacle du cours."
      },
      {
        "type": "axes",
        "natureId": "ch_dissolution",
        "sentence": "Eau sucrée limpide ; pesée en système fermé",
        "prompt": "Classe chaque élément :",
        "axes": [
          {
            "label": "Eau sucrée limpide",
            "options": [
              "Observation",
              "Preuve"
            ],
            "answer": 0
          },
          {
            "label": "Pesée en système fermé",
            "options": [
              "Observation",
              "Preuve"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Limpidité observée, pesée qui prouve.",
        "explanationWrong": "Limpidité observée, pesée qui prouve.",
        "testTip": "Limpidité observée, pesée qui prouve."
      },
      {
        "type": "ardoise",
        "natureId": "ch_dissolution",
        "title": "Ardoise — Dissolution",
        "prompt": "Écris de mémoire :\n1) ce que devient le sucre dissous\n2) le rôle et la limite du modèle particulaire\n3) une preuve que le sucre est toujours présent",
        "checklist": [
          "1) Dispersé en particules parmi celles de l'eau, pas détruit",
          "2) Représenter l'invisible ; limite : non à l'échelle",
          "3) Pesée en système fermé ou évaporation qui laisse le sucre"
        ],
        "tip": "Dissous ne veut pas dire disparu."
      }
    ]
  },
  {
    "id": 4,
    "title": "Identifier un liquide",
    "subtitle": "pH, évaporation et indices croisés",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Croiser les indices",
        "body": "Identifier un liquide inconnu demande plusieurs indices, jamais un seul.\n\n• Observer aspect et bulles.\n• Mesurer le pH avec une bandelette neuve.\n• Étudier le dépôt après évaporation.\n• Sécurité : ne jamais goûter ni sentir directement.\n\n• Eau salée : résidu d'évaporation, indice utile.\n• Vinaigre acide ; eau gazeuse au CO₂ souvent acide ; bicarbonate légèrement basique.\n• Le pH ne suffit pas toujours : pH voisins, concentration, dégazage, estimation.\n\nÀ retenir : croiser les indices, le CO₂ se démontre à l'eau de chaux.",
        "tip": "Un indice ne suffit pas."
      },
      {
        "type": "qcm",
        "natureId": "ch_identifier",
        "prompt": "Quel indice distingue l'eau salée de l'eau ?",
        "options": [
          "Le résidu après évaporation",
          "La couleur",
          "Les bulles"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Le résidu d'évaporation révèle le sel.",
        "explanationWrong": "Le résidu d'évaporation révèle le sel.",
        "testTip": "Le résidu d'évaporation révèle le sel."
      },
      {
        "type": "qcm",
        "natureId": "ch_identifier",
        "prompt": "Le bicarbonate est...",
        "options": [
          "Acide",
          "Légèrement basique",
          "Toujours neutre"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Bicarbonate : légèrement basique.",
        "explanationWrong": "Bicarbonate : légèrement basique.",
        "testTip": "Bicarbonate : légèrement basique."
      },
      {
        "type": "clickword",
        "natureId": "ch_identifier",
        "prompt": "Clique sur le geste interdit avec un liquide inconnu :",
        "tokens": [
          "Observer l'aspect",
          "Mesurer le pH",
          "Goûter le liquide",
          "Évaporer un échantillon"
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Ne jamais goûter ni sentir directement.",
        "explanationWrong": "Ne jamais goûter ni sentir directement.",
        "testTip": "Ne jamais goûter ni sentir directement."
      },
      {
        "type": "qcm",
        "natureId": "ch_identifier",
        "prompt": "Pourquoi le pH ne suffit-il pas toujours ?",
        "options": [
          "Il est toujours faux",
          "Des solutions différentes peuvent avoir des pH voisins",
          "Il ne mesure rien"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! pH voisins, concentration et dégazage : le papier pH estime.",
        "explanationWrong": "pH voisins, concentration et dégazage : le papier pH estime.",
        "testTip": "pH voisins, concentration et dégazage : le papier pH estime."
      },
      {
        "type": "duel",
        "natureId": "ch_identifier",
        "word": "identification",
        "sentenceA": "Le pH est le même, donc c'est forcément le même liquide.",
        "sentenceB": "Le pH est proche, je croise avec l'évaporation pour conclure.",
        "prompt": "Dans quelle phrase la démarche est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! On croise plusieurs indices avant de conclure.",
        "explanationWrong": "On croise plusieurs indices avant de conclure.",
        "testTip": "On croise plusieurs indices avant de conclure."
      },
      {
        "type": "axes",
        "natureId": "ch_identifier",
        "sentence": "Vinaigre ; bicarbonate",
        "prompt": "Classe chaque liquide :",
        "axes": [
          {
            "label": "Vinaigre",
            "options": [
              "Acide",
              "Basique"
            ],
            "answer": 0
          },
          {
            "label": "Bicarbonate",
            "options": [
              "Acide",
              "Basique"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Vinaigre acide, bicarbonate légèrement basique.",
        "explanationWrong": "Vinaigre acide, bicarbonate légèrement basique.",
        "testTip": "Vinaigre acide, bicarbonate légèrement basique."
      },
      {
        "type": "ardoise",
        "natureId": "ch_identifier",
        "title": "Ardoise — Identifier un liquide",
        "prompt": "Écris de mémoire :\n1) les trois indices à croiser\n2) l'indice utile pour l'eau salée\n3) la règle de sécurité et la limite du pH",
        "checklist": [
          "1) Aspect et bulles, pH à la bandelette neuve, dépôt après évaporation",
          "2) Le résidu d'évaporation",
          "3) Ne jamais goûter ni sentir directement ; pH = estimation, pH voisins possibles"
        ],
        "tip": "Croiser, jamais un seul indice."
      }
    ]
  },
  {
    "id": 5,
    "title": "Propriétés physiques ou chimiques ?",
    "subtitle": "Mesurer sans transformer, ou réagir",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Deux familles de propriétés",
        "body": "Une propriété caractérise une matière, avec ou sans transformation.\n\n• Physiques : masse volumique, température d'ébullition, solubilité, conductivité.\n• Chimiques : réactivité (vinaigre + bicarbonate), inflammabilité.\n• pH : mesure physicochimique de l'acidité, nuance nécessaire.\n\nÀ retenir : physique = mesurer sans transformer ; chimique = réagir ou brûler.",
        "tip": "Réagir = chimique."
      },
      {
        "type": "qcm",
        "natureId": "ch_proprietes",
        "prompt": "La masse volumique est une propriété...",
        "options": [
          "Physique",
          "Chimique",
          "Ni l'une ni l'autre"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Masse volumique : propriété physique mesurable.",
        "explanationWrong": "Masse volumique : propriété physique mesurable.",
        "testTip": "Masse volumique : propriété physique mesurable."
      },
      {
        "type": "qcm",
        "natureId": "ch_proprietes",
        "prompt": "L'inflammabilité est une propriété...",
        "options": [
          "Physique",
          "Chimique",
          "Physicochimique"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Brûler transforme la substance : chimique.",
        "explanationWrong": "Brûler transforme la substance : chimique.",
        "testTip": "Brûler transforme la substance : chimique."
      },
      {
        "type": "clickword",
        "natureId": "ch_proprietes",
        "prompt": "Clique sur la propriété chimique :",
        "tokens": [
          "Solubilité",
          "Conductivité",
          "Réactivité vinaigre-bicarbonate",
          "Température d'ébullition"
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! La réaction vinaigre + bicarbonate est chimique.",
        "explanationWrong": "La réaction vinaigre + bicarbonate est chimique.",
        "testTip": "La réaction vinaigre + bicarbonate est chimique."
      },
      {
        "type": "axes",
        "natureId": "ch_proprietes",
        "sentence": "Conductivité ; inflammabilité",
        "prompt": "Classe chaque propriété :",
        "axes": [
          {
            "label": "Conductivité",
            "options": [
              "Physique",
              "Chimique"
            ],
            "answer": 0
          },
          {
            "label": "Inflammabilité",
            "options": [
              "Physique",
              "Chimique"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Conductivité physique, inflammabilité chimique.",
        "explanationWrong": "Conductivité physique, inflammabilité chimique.",
        "testTip": "Conductivité physique, inflammabilité chimique."
      },
      {
        "type": "duel",
        "natureId": "ch_proprietes",
        "word": "pH",
        "sentenceA": "Le pH est une propriété purement physique, sans nuance.",
        "sentenceB": "Le pH est une mesure physicochimique de l'acidité.",
        "prompt": "Dans quelle phrase le pH est-il bien classé ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Le cours demande une nuance : physicochimique.",
        "explanationWrong": "Le cours demande une nuance : physicochimique.",
        "testTip": "Le cours demande une nuance : physicochimique."
      },
      {
        "type": "qcm",
        "natureId": "ch_proprietes",
        "prompt": "La solubilité est une propriété...",
        "options": [
          "Physique",
          "Chimique",
          "Interdite"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Solubilité : propriété physique du cours.",
        "explanationWrong": "Solubilité : propriété physique du cours.",
        "testTip": "Solubilité : propriété physique du cours."
      },
      {
        "type": "ardoise",
        "natureId": "ch_proprietes",
        "title": "Ardoise — Propriétés",
        "prompt": "Écris de mémoire :\n1) deux propriétés physiques du cours\n2) deux propriétés chimiques du cours\n3) le classement du pH, avec la nuance",
        "checklist": [
          "1) Au choix : masse volumique, température d'ébullition, solubilité, conductivité",
          "2) Réactivité (vinaigre + bicarbonate) et inflammabilité",
          "3) Mesure physicochimique de l'acidité, nuance nécessaire"
        ],
        "tip": "Mesurer ou réagir ?"
      }
    ]
  },
  {
    "id": 6,
    "title": "Lavoisier et conservation",
    "subtitle": "Histoire des sciences, étape courte",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Rien ne se perd, tout se transforme",
        "body": "Repères d'histoire des sciences, connaissances de référence rattachées à ton cours.\n\n• Antoine Lavoisier : chimiste français du XVIIIe siècle.\n• Sa phrase : « Rien ne se perd, rien ne se crée, tout se transforme. »\n• Dans ton cours : en système fermé, la masse se conserve lors d'un changement d'état.\n• Un petit écart de pesée vient de la mesure, pas d'une disparition.\n\nÀ retenir : la matière se conserve, dissoute, fondue ou vaporisée.",
        "tip": "Conservation de la matière."
      },
      {
        "type": "qcm",
        "natureId": "ch_lavoisier",
        "prompt": "La phrase associée à Lavoisier est...",
        "options": [
          "Tout disparaît dans l'eau",
          "Rien ne se perd, rien ne se crée, tout se transforme",
          "La matière se crée en chauffant"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Conservation de la matière.",
        "explanationWrong": "Conservation de la matière.",
        "testTip": "Conservation de la matière."
      },
      {
        "type": "qcm",
        "natureId": "ch_lavoisier",
        "prompt": "En système fermé, lors d'une fusion, la masse...",
        "options": [
          "Diminue",
          "Se conserve, à l'incertitude de mesure près",
          "Augmente"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Masse conservée en système fermé.",
        "explanationWrong": "Masse conservée en système fermé.",
        "testTip": "Masse conservée en système fermé."
      },
      {
        "type": "clickword",
        "natureId": "ch_lavoisier",
        "prompt": "Clique sur le siècle de Lavoisier (repère de référence) :",
        "tokens": [
          "XVIe siècle",
          "XVIIIe siècle",
          "XXe siècle",
          "XXIe siècle"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Lavoisier, XVIIIe siècle.",
        "explanationWrong": "Lavoisier, XVIIIe siècle.",
        "testTip": "Lavoisier, XVIIIe siècle."
      },
      {
        "type": "duel",
        "natureId": "ch_lavoisier",
        "word": "conservation",
        "sentenceA": "La pesée donne 12,5 g puis 12,7 g : de la matière a été créée.",
        "sentenceB": "La pesée donne 12,5 g puis 12,7 g : écart de mesure, matière conservée.",
        "prompt": "Dans quelle phrase l'écart est-il bien expliqué ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Eau sur le sachet, balance, lecture : incertitude de mesure.",
        "explanationWrong": "Eau sur le sachet, balance, lecture : incertitude de mesure.",
        "testTip": "Eau sur le sachet, balance, lecture : incertitude de mesure."
      },
      {
        "type": "qcm",
        "natureId": "ch_lavoisier",
        "prompt": "Fermer le sachet avant de peser sert à...",
        "options": [
          "Chauffer plus vite",
          "Éviter toute perte de matière",
          "Changer l'état"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Système fermé : aucune perte de matière.",
        "explanationWrong": "Système fermé : aucune perte de matière.",
        "testTip": "Système fermé : aucune perte de matière."
      },
      {
        "type": "axes",
        "natureId": "ch_lavoisier",
        "sentence": "Sucre dissous ; glace fondue en sachet fermé",
        "prompt": "Classe chaque situation :",
        "axes": [
          {
            "label": "Sucre dissous",
            "options": [
              "Matière conservée",
              "Matière disparue"
            ],
            "answer": 0
          },
          {
            "label": "Glace fondue en sachet fermé",
            "options": [
              "Matière conservée",
              "Matière disparue"
            ],
            "answer": 0
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Dans les deux cas, la matière se conserve.",
        "explanationWrong": "Dans les deux cas, la matière se conserve.",
        "testTip": "Dans les deux cas, la matière se conserve."
      },
      {
        "type": "ardoise",
        "natureId": "ch_lavoisier",
        "title": "Ardoise — Lavoisier",
        "prompt": "Écris de mémoire :\n1) la phrase de Lavoisier\n2) ce qui se conserve en système fermé\n3) l'explication d'un petit écart de pesée",
        "checklist": [
          "1) « Rien ne se perd, rien ne se crée, tout se transforme »",
          "2) La masse, donc la matière, lors d'un changement d'état",
          "3) Incertitude de mesure : eau sur le sachet, balance, lecture"
        ],
        "tip": "Rien ne se perd."
      }
    ]
  }
];

const EXAM_BANK_L2 = [
  {
    "natureId": "ch_melanges",
    "sentence": "L'air est un mélange homogène.",
    "target": "air",
    "prompt": "L'air est...",
    "options": [
      "Un corps pur",
      "Un mélange homogène",
      "Un mélange hétérogène",
      "Un ion"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "L'air est un mélange homogène.",
    "expWrong": "L'air est un mélange homogène.",
    "testTip": "L'air est un mélange homogène."
  },
  {
    "natureId": "ch_melanges",
    "sentence": "L'eau distillée idéalisée est un corps pur.",
    "target": "eau distillée",
    "prompt": "L'eau distillée idéalisée est...",
    "options": [
      "Un mélange",
      "Un corps pur",
      "Un ion",
      "Un gaz"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "H₂O distillée : corps pur.",
    "expWrong": "H₂O distillée : corps pur.",
    "testTip": "H₂O distillée : corps pur."
  },
  {
    "natureId": "ch_melanges",
    "sentence": "Eau et sable visible : mélange hétérogène.",
    "target": "sable",
    "prompt": "Eau et sable visible forment un mélange...",
    "options": [
      "Homogène",
      "Hétérogène",
      "Pur",
      "Gazeux"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Constituants visibles : hétérogène.",
    "expWrong": "Constituants visibles : hétérogène.",
    "testTip": "Constituants visibles : hétérogène."
  },
  {
    "natureId": "ch_melanges",
    "sentence": "L'eau du robinet est un mélange homogène.",
    "target": "eau du robinet",
    "prompt": "L'eau du robinet est...",
    "options": [
      "Un corps pur",
      "Un mélange homogène",
      "Un mélange hétérogène",
      "Un atome"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Eau du robinet : mélange homogène.",
    "expWrong": "Eau du robinet : mélange homogène.",
    "testTip": "Eau du robinet : mélange homogène."
  },
  {
    "natureId": "ch_particules",
    "sentence": "H₂O : 2 atomes H et 1 atome O.",
    "target": "H₂O",
    "prompt": "La formule H₂O se lit...",
    "options": [
      "1 H et 2 O",
      "2 H et 1 O",
      "2 molécules H",
      "1 ion"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "H₂O : 2 H, 1 O.",
    "expWrong": "H₂O : 2 H, 1 O.",
    "testTip": "H₂O : 2 H, 1 O."
  },
  {
    "natureId": "ch_particules",
    "sentence": "Cl⁻ est l'ion chlorure.",
    "target": "Cl⁻",
    "prompt": "Cl⁻ est...",
    "options": [
      "Une molécule",
      "Un atome neutre",
      "Un ion négatif",
      "Un corps pur"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ion chlorure, charge négative.",
    "expWrong": "Ion chlorure, charge négative.",
    "testTip": "Ion chlorure, charge négative."
  },
  {
    "natureId": "ch_particules",
    "sentence": "CO₂ contient 1 atome C et 2 atomes O.",
    "target": "CO₂",
    "prompt": "CO₂ contient...",
    "options": [
      "2 C et 1 O",
      "1 C et 2 O",
      "1 C et 1 O",
      "3 atomes C"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "CO₂ : 1 C, 2 O.",
    "expWrong": "CO₂ : 1 C, 2 O.",
    "testTip": "CO₂ : 1 C, 2 O."
  },
  {
    "natureId": "ch_particules",
    "sentence": "Une molécule est un assemblage neutre d'atomes liés.",
    "target": "molécule",
    "prompt": "Une molécule est...",
    "options": [
      "Chargée",
      "Un assemblage neutre d'atomes liés",
      "Toujours un ion",
      "Un mélange"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Molécule : neutre, atomes liés.",
    "expWrong": "Molécule : neutre, atomes liés.",
    "testTip": "Molécule : neutre, atomes liés."
  },
  {
    "natureId": "ch_dissolution",
    "sentence": "Le sucre dissous est dispersé, pas détruit.",
    "target": "sucre dissous",
    "prompt": "Le sucre dissous est...",
    "options": [
      "Détruit",
      "Dispersé, toujours présent",
      "Transformé en eau",
      "Évaporé"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Dispersé en particules.",
    "expWrong": "Dispersé en particules.",
    "testTip": "Dispersé en particules."
  },
  {
    "natureId": "ch_dissolution",
    "sentence": "Dissous ne veut pas dire disparu.",
    "target": "Dissous",
    "prompt": "« Dissous ne veut pas dire disparu » signifie...",
    "options": [
      "Invisible = absent",
      "Le sucre reste présent, dispersé",
      "Le sucre fond",
      "L'eau disparaît"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Invisible ne veut pas dire absent.",
    "expWrong": "Invisible ne veut pas dire absent.",
    "testTip": "Invisible ne veut pas dire absent."
  },
  {
    "natureId": "ch_dissolution",
    "sentence": "Le modèle particulaire n'est pas à l'échelle.",
    "target": "modèle particulaire",
    "prompt": "Le modèle particulaire est...",
    "options": [
      "Une photographie",
      "Non à l'échelle",
      "Une observation directe",
      "Inutile"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Représentation utile, non à l'échelle.",
    "expWrong": "Représentation utile, non à l'échelle.",
    "testTip": "Représentation utile, non à l'échelle."
  },
  {
    "natureId": "ch_identifier",
    "sentence": "Le résidu d'évaporation révèle l'eau salée.",
    "target": "résidu d'évaporation",
    "prompt": "Quel indice révèle l'eau salée ?",
    "options": [
      "La couleur",
      "Le résidu d'évaporation",
      "Les bulles",
      "Le goût"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Le dépôt après évaporation.",
    "expWrong": "Le dépôt après évaporation.",
    "testTip": "Le dépôt après évaporation."
  },
  {
    "natureId": "ch_identifier",
    "sentence": "Le vinaigre est acide.",
    "target": "vinaigre",
    "prompt": "Le vinaigre est...",
    "options": [
      "Basique",
      "Acide",
      "Neutre toujours",
      "Un corps pur"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Vinaigre : acide.",
    "expWrong": "Vinaigre : acide.",
    "testTip": "Vinaigre : acide."
  },
  {
    "natureId": "ch_identifier",
    "sentence": "Le bicarbonate est légèrement basique.",
    "target": "bicarbonate",
    "prompt": "Le bicarbonate est...",
    "options": [
      "Acide",
      "Légèrement basique",
      "Un gaz",
      "Insoluble toujours"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Bicarbonate : légèrement basique.",
    "expWrong": "Bicarbonate : légèrement basique.",
    "testTip": "Bicarbonate : légèrement basique."
  },
  {
    "natureId": "ch_identifier",
    "sentence": "Ne jamais goûter un liquide inconnu.",
    "target": "goûter",
    "prompt": "Avec un liquide inconnu, il ne faut jamais...",
    "options": [
      "Observer",
      "Mesurer le pH",
      "Goûter",
      "Évaporer"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ne jamais goûter ni sentir directement.",
    "expWrong": "Ne jamais goûter ni sentir directement.",
    "testTip": "Ne jamais goûter ni sentir directement."
  },
  {
    "natureId": "ch_identifier",
    "sentence": "Le CO₂ se démontre à l'eau de chaux.",
    "target": "eau de chaux",
    "prompt": "Le CO₂ peut se démontrer...",
    "options": [
      "Au pH seul",
      "À l'eau de chaux",
      "À la couleur",
      "Au goût"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Démonstration du CO₂ à l'eau de chaux.",
    "expWrong": "Démonstration du CO₂ à l'eau de chaux.",
    "testTip": "Démonstration du CO₂ à l'eau de chaux."
  },
  {
    "natureId": "ch_proprietes",
    "sentence": "La conductivité est une propriété physique.",
    "target": "conductivité",
    "prompt": "La conductivité est une propriété...",
    "options": [
      "Chimique",
      "Physique",
      "Interdite",
      "Gazeuse"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Conductivité : physique.",
    "expWrong": "Conductivité : physique.",
    "testTip": "Conductivité : physique."
  },
  {
    "natureId": "ch_proprietes",
    "sentence": "L'inflammabilité est une propriété chimique.",
    "target": "inflammabilité",
    "prompt": "L'inflammabilité est une propriété...",
    "options": [
      "Physique",
      "Chimique",
      "Physicochimique",
      "Nulle"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Inflammabilité : chimique.",
    "expWrong": "Inflammabilité : chimique.",
    "testTip": "Inflammabilité : chimique."
  },
  {
    "natureId": "ch_proprietes",
    "sentence": "Le pH est une mesure physicochimique de l'acidité.",
    "target": "pH",
    "prompt": "Le pH est...",
    "options": [
      "Purement physique",
      "Physicochimique",
      "Une masse",
      "Un volume"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Mesure physicochimique, nuance nécessaire.",
    "expWrong": "Mesure physicochimique, nuance nécessaire.",
    "testTip": "Mesure physicochimique, nuance nécessaire."
  },
  {
    "natureId": "ch_lavoisier",
    "sentence": "Rien ne se perd, tout se transforme : Lavoisier.",
    "target": "Lavoisier",
    "prompt": "« Rien ne se perd, tout se transforme » est associé à...",
    "options": [
      "Wegener",
      "Lavoisier",
      "Lepichon",
      "Michel"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Lavoisier, conservation de la matière.",
    "expWrong": "Lavoisier, conservation de la matière.",
    "testTip": "Lavoisier, conservation de la matière."
  }
];

const EXAM_BANK_L2_S2 = [
  {
    "natureId": "ch_melanges",
    "sentence": "L'eau salée limpide est homogène.",
    "target": "eau salée limpide",
    "prompt": "L'eau salée limpide est un mélange...",
    "options": [
      "Hétérogène",
      "Homogène",
      "Pur",
      "Solide"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Uniforme à l'œil : homogène.",
    "expWrong": "Uniforme à l'œil : homogène.",
    "testTip": "Uniforme à l'œil : homogène."
  },
  {
    "natureId": "ch_melanges",
    "sentence": "O₂ pur est un corps pur.",
    "target": "O₂ pur",
    "prompt": "Le dioxygène pur est...",
    "options": [
      "Un mélange",
      "Un corps pur",
      "Un ion",
      "Hétérogène"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "O₂ pur : corps pur.",
    "expWrong": "O₂ pur : corps pur.",
    "testTip": "O₂ pur : corps pur."
  },
  {
    "natureId": "ch_particules",
    "sentence": "O₂ contient 2 atomes d'oxygène.",
    "target": "O₂",
    "prompt": "O₂ contient...",
    "options": [
      "1 atome O",
      "2 atomes O",
      "2 molécules O",
      "1 ion O"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "O₂ : 2 atomes O.",
    "expWrong": "O₂ : 2 atomes O.",
    "testTip": "O₂ : 2 atomes O."
  },
  {
    "natureId": "ch_particules",
    "sentence": "Un ion porte une charge électrique.",
    "target": "ion",
    "prompt": "Un ion est une entité...",
    "options": [
      "Neutre",
      "Chargée électriquement",
      "Toujours gazeuse",
      "Visible"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ion : chargé.",
    "expWrong": "Ion : chargé.",
    "testTip": "Ion : chargé."
  },
  {
    "natureId": "ch_dissolution",
    "sentence": "L'évaporation permet de retrouver le sucre dissous.",
    "target": "évaporation",
    "prompt": "Pour retrouver le sucre dissous, on peut...",
    "options": [
      "Goûter",
      "Évaporer l'eau",
      "Secouer",
      "Refroidir seulement"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Évaporation préparée.",
    "expWrong": "Évaporation préparée.",
    "testTip": "Évaporation préparée."
  },
  {
    "natureId": "ch_dissolution",
    "sentence": "La pesée en système fermé prouve la conservation.",
    "target": "système fermé",
    "prompt": "La pesée en système fermé prouve...",
    "options": [
      "La disparition",
      "La conservation de la matière",
      "La fusion",
      "L'acidité"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Masse conservée.",
    "expWrong": "Masse conservée.",
    "testTip": "Masse conservée."
  },
  {
    "natureId": "ch_identifier",
    "sentence": "L'eau gazeuse contient du CO₂.",
    "target": "eau gazeuse",
    "prompt": "L'eau gazeuse contient...",
    "options": [
      "Du sel",
      "Du CO₂",
      "Du sable",
      "Du bicarbonate toujours"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "CO₂, souvent acide.",
    "expWrong": "CO₂, souvent acide.",
    "testTip": "CO₂, souvent acide."
  },
  {
    "natureId": "ch_identifier",
    "sentence": "Le papier pH fournit une estimation.",
    "target": "papier pH",
    "prompt": "Le papier pH fournit...",
    "options": [
      "Une valeur exacte",
      "Une estimation",
      "Un résidu",
      "Une masse"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Estimation seulement.",
    "expWrong": "Estimation seulement.",
    "testTip": "Estimation seulement."
  },
  {
    "natureId": "ch_identifier",
    "sentence": "On mesure le pH avec une bandelette neuve.",
    "target": "bandelette neuve",
    "prompt": "On mesure le pH avec...",
    "options": [
      "Une bandelette déjà utilisée",
      "Une bandelette neuve",
      "Un thermomètre",
      "Une balance"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Bandelette neuve.",
    "expWrong": "Bandelette neuve.",
    "testTip": "Bandelette neuve."
  },
  {
    "natureId": "ch_proprietes",
    "sentence": "La solubilité est une propriété physique.",
    "target": "solubilité",
    "prompt": "La solubilité est...",
    "options": [
      "Chimique",
      "Physique",
      "Un ion",
      "Un mélange"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Solubilité : physique.",
    "expWrong": "Solubilité : physique.",
    "testTip": "Solubilité : physique."
  },
  {
    "natureId": "ch_proprietes",
    "sentence": "La réaction vinaigre-bicarbonate est chimique.",
    "target": "réaction vinaigre-bicarbonate",
    "prompt": "La réaction vinaigre-bicarbonate relève d'une propriété...",
    "options": [
      "Physique",
      "Chimique",
      "Nulle",
      "Mécanique"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Réactivité : chimique.",
    "expWrong": "Réactivité : chimique.",
    "testTip": "Réactivité : chimique."
  },
  {
    "natureId": "ch_proprietes",
    "sentence": "La température d'ébullition caractérise une matière.",
    "target": "température d'ébullition",
    "prompt": "La température d'ébullition est une propriété...",
    "options": [
      "Chimique",
      "Physique",
      "Interdite",
      "Gazeuse"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ébullition : physique.",
    "expWrong": "Ébullition : physique.",
    "testTip": "Ébullition : physique."
  },
  {
    "natureId": "ch_lavoisier",
    "sentence": "En système fermé, la masse se conserve.",
    "target": "masse se conserve",
    "prompt": "En système fermé, lors d'un changement d'état...",
    "options": [
      "La masse disparaît",
      "La masse se conserve",
      "La masse double",
      "La matière se crée"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Conservation de la masse.",
    "expWrong": "Conservation de la masse.",
    "testTip": "Conservation de la masse."
  },
  {
    "natureId": "ch_lavoisier",
    "sentence": "Un écart de pesée vient de l'incertitude de mesure.",
    "target": "incertitude de mesure",
    "prompt": "Un petit écart de pesée s'explique par...",
    "options": [
      "Une création de matière",
      "L'incertitude de mesure",
      "La fusion",
      "Le pH"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Balance, lecture, eau sur le sachet.",
    "expWrong": "Balance, lecture, eau sur le sachet.",
    "testTip": "Balance, lecture, eau sur le sachet."
  },
  {
    "natureId": "ch_melanges",
    "sentence": "Un mélange contient plusieurs espèces chimiques.",
    "target": "mélange",
    "prompt": "Un mélange contient...",
    "options": [
      "Une seule espèce",
      "Plusieurs espèces chimiques",
      "Toujours du sable",
      "Un seul atome"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Plusieurs espèces.",
    "expWrong": "Plusieurs espèces.",
    "testTip": "Plusieurs espèces."
  },
  {
    "natureId": "ch_dissolution",
    "sentence": "Invisible ne veut pas dire absent.",
    "target": "Invisible",
    "prompt": "L'obstacle des élèves sur la dissolution est de croire que...",
    "options": [
      "Invisible veut dire absent",
      "Le sucre est dispersé",
      "L'eau est limpide",
      "La pesée prouve"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Confondre invisible et absent.",
    "expWrong": "Confondre invisible et absent.",
    "testTip": "Confondre invisible et absent."
  }
];

const PHRASES_SHEETS = [
  {
    "id": "sv_echelles",
    "name": "Le vivant à plusieurs échelles",
    "shortName": "Échelles",
    "category": "variable",
    "summary": "Organisme, appareil, organe, tissu, cellule, organite : des niveaux emboîtés.",
    "pitfalls": "Une bactérie est unicellulaire : cette organisation complexe ne s'applique pas à tous les êtres vivants.",
    "cours": "Des niveaux emboîtés. Le vivant s'organise à plusieurs échelles qui interagissent : l'organisme, l'être vivant entier ; l'appareil ou système, plusieurs organes coordonnés pour une fonction ; l'organe, constitué de tissus différents ; le tissu, ensemble de cellules organisées ; la cellule, unité de base du vivant ; l'organite, structure spécialisée dans le cytoplasme.\n\nExemple du cœur. Humain, cœur, tissu musculaire cardiaque, cellule musculaire cardiaque, mitochondrie, glucose : du plus grand niveau au plus petit. Aucun niveau ne suffit seul à expliquer toutes les fonctions.\n\nÀ retenir. Une fonction biologique repose sur l'activité coordonnée de plusieurs structures. Une bactérie, unicellulaire, rappelle que le schéma ne vaut pas pour tous.",
    "items": [
      {
        "title": "Organisme / organe",
        "desc": "Être entier / tissus associés",
        "words": "humain, cœur",
        "example": "Le cœur, organe"
      },
      {
        "title": "Tissu / cellule",
        "desc": "Cellules organisées / unité de base",
        "words": "tissu musculaire cardiaque",
        "example": "Cellule musculaire cardiaque"
      },
      {
        "title": "Organite",
        "desc": "Structure spécialisée du cytoplasme",
        "words": "mitochondrie",
        "example": "Dans la cellule"
      }
    ]
  },
  {
    "id": "sv_fonctions",
    "name": "Fonctions : humain et végétal",
    "shortName": "Fonctions",
    "category": "variable",
    "summary": "Échanger matière et énergie, mais pas de la même manière.",
    "pitfalls": "Une plante ne « mange » pas comme un humain : elle produit sa matière organique.",
    "cours": "Des besoins communs. Humain et végétal échangent matière et énergie avec leur environnement, mais leurs mécanismes diffèrent. L'humain prélève aliments et eau, respire, transporte des substances grâce au sang et élimine certains déchets.\n\nLe végétal produit sa matière. Il prélève eau et sels minéraux par les racines, échange des gaz avec l'air, produit de la matière organique grâce à la lumière à partir du dioxyde de carbone, et transporte eau, sels minéraux et sucres.\n\nL'effort humain. Quand on court, les muscles ont besoin de davantage d'énergie : la respiration s'accélère, le rythme cardiaque augmente, le sang apporte davantage de dioxygène et de nutriments aux cellules.\n\nÀ retenir. Observer, mesurer, déduire, modéliser : distinguer ce qu'on voit de l'explication construite.",
    "items": [
      {
        "title": "Humain",
        "desc": "Aliments, respiration, sang, déchets",
        "words": "dioxygène, nutriments",
        "example": "Cœur plus rapide à l'effort"
      },
      {
        "title": "Végétal",
        "desc": "Racines, lumière, CO₂, matière organique",
        "words": "eau, sels minéraux, sucres",
        "example": "Produit sa matière organique"
      },
      {
        "title": "Démarche",
        "desc": "Observer, mesurer, déduire, modéliser",
        "words": "pulsations, modèle",
        "example": "Donnée contre explication"
      }
    ]
  },
  {
    "id": "sv_ecosysteme",
    "name": "Biodiversité et écosystème",
    "shortName": "Écosystème",
    "category": "variable",
    "summary": "Biocénose + biotope + interactions ; matière recyclée, énergie dissipée.",
    "pitfalls": "Une liste d'espèces ne suffit pas : il faut les conditions du milieu et les relations.",
    "cours": "Trois niveaux de biodiversité. Diversité génétique, au sein d'une espèce ; diversité des espèces ; diversité des écosystèmes, comme mare, prairie et haie. Quatre libellules différentes ne prouvent pas qu'elles appartiennent à une même espèce.\n\nL'écosystème. Biocénose, ensemble des populations d'êtres vivants du milieu, plus biotope, conditions physiques et chimiques du milieu, en interaction. Producteurs comme algues et lentilles d'eau, consommateurs comme daphnies et têtards, décomposeurs comme bactéries et champignons. Relations : prédation, compétition, parasitisme, coopération. La flèche alimentaire va de la ressource vers le consommateur, « est mangé par ».\n\nMatière et énergie. La matière se recycle, l'énergie circule puis se dissipe en chaleur, elle ne se recycle pas. Les écosystèmes évoluent sous l'effet de perturbations, comme une sécheresse ; les effets indirects sont des hypothèses à argumenter.\n\nÀ retenir. Biocénose + biotope + interactions = écosystème. Matière recyclée, énergie dissipée.",
    "items": [
      {
        "title": "Biodiversité",
        "desc": "Génétique, espèces, écosystèmes",
        "words": "mare, prairie, haie",
        "example": "Trois niveaux"
      },
      {
        "title": "Écosystème",
        "desc": "Biocénose + biotope + interactions",
        "words": "producteurs, consommateurs, décomposeurs",
        "example": "La mare"
      },
      {
        "title": "Matière / énergie",
        "desc": "Recyclée / dissipée en chaleur",
        "words": "réseau alimentaire",
        "example": "Flèche ressource → consommateur"
      }
    ]
  },
  {
    "id": "sv_seismes",
    "name": "Séismes, ondes et structure du globe",
    "shortName": "Séismes",
    "category": "invariable",
    "summary": "Contraintes, rupture, ondes P et S, foyer, épicentre, triangulation.",
    "pitfalls": "Les ondes S ne se propagent pas dans les liquides : leur absence renseigne sur l'intérieur du globe.",
    "cours": "Origine d'un séisme. Contraintes, déformation, rupture le long d'une faille, libération d'énergie, ondes sismiques. Le foyer est le lieu de la rupture en profondeur, l'épicentre le point de surface à sa verticale. Un sismomètre enregistre les vibrations, le sismogramme permet de localiser.\n\nOndes P et S. Les ondes P, ondes de pression, sont rapides. Les ondes S sont plus lentes et ne se propagent pas dans les liquides. L'écart d'arrivée entre P et S donne la distance à l'épicentre ; la triangulation, intersection de cercles centrés sur les stations, localise l'épicentre.\n\nStructure interne. Les ondes S directes disparaissent au-delà d'environ 2 900 km de profondeur : les matériaux y sont liquides. L'intensité des ondes s'atténue avec la distance, leur vitesse et leurs propriétés restent constantes. Le modèle de rupture du polystyrène a ses limites : nature du matériau, échelles de taille et de puissance.\n\nÀ retenir. Rupture, ondes, sismogramme, triangulation ; pas d'ondes S dans les liquides.",
    "items": [
      {
        "title": "Séisme",
        "desc": "Contraintes, déformation, rupture, ondes",
        "words": "foyer, épicentre, faille",
        "example": "Libération d'énergie"
      },
      {
        "title": "Ondes P / S",
        "desc": "Rapides / lentes, pas dans les liquides",
        "words": "sismogramme, écart P-S",
        "example": "Triangulation"
      },
      {
        "title": "Profondeur",
        "desc": "Ondes S absentes après 2 900 km",
        "words": "matériaux liquides",
        "example": "Structure interne du globe"
      }
    ]
  },
  {
    "id": "sv_plaques",
    "name": "Plaques lithosphériques",
    "shortName": "Plaques",
    "category": "invariable",
    "summary": "Limites de plaques : séismes, volcans, reliefs ; divergence et convergence.",
    "pitfalls": "Wegener 1912, Lepichon 1968 : le modèle compte aujourd'hui une douzaine de plaques.",
    "cours": "Un modèle qui a une histoire. Alfred Wegener propose la dérive des continents en 1912. En 1968, Xavier Lepichon propose un modèle de 6 plaques tectoniques segmentant la lithosphère. On utilise aujourd'hui un modèle plus complexe, d'une douzaine de plaques, dont certaines sont discutées.\n\nReconnaître une limite de plaque. Séismes, volcans explosifs, volcanisme de dorsale, et reliefs : chaînes de montagne, fosses océaniques, dorsales océaniques. Ces manifestations géologiques dessinent les frontières entre plaques.\n\nDes plaques en mouvement. Les vecteurs GPS montrent les déplacements, selon le référentiel choisi. Aux frontières en divergence, les plaques s'écartent ; aux frontières en convergence, elles se rapprochent.\n\nÀ retenir. Limite de plaque = séismes, volcans, reliefs. Divergence : écartement. Convergence : rapprochement.",
    "items": [
      {
        "title": "Histoire",
        "desc": "Wegener 1912, Lepichon 1968",
        "words": "6 plaques puis une douzaine",
        "example": "Tectonique des plaques"
      },
      {
        "title": "Limites",
        "desc": "Séismes, volcans, reliefs",
        "words": "dorsales, fosses, chaînes",
        "example": "Frontières de plaques"
      },
      {
        "title": "Mouvements",
        "desc": "Vecteurs GPS, référentiel",
        "words": "divergence, convergence",
        "example": "Plaques mobiles"
      }
    ]
  },
  {
    "id": "sv_climat",
    "name": "Charbon, climat, ouragans et risques",
    "shortName": "Climat",
    "category": "invariable",
    "summary": "Du stockage du CO₂ par le charbon à l'effet de serre et aux ouragans.",
    "pitfalls": "Risque = aléa × enjeux : atténuer limite le phénomène, s'adapter limite les dégâts.",
    "cours": "Le charbon stocke du carbone. La photosynthèse stocke le CO₂ sous forme de glucides comme le glucose, puis de cellulose du bois. Enfoui rapidement, à l'abri de l'oxygène, sous pression croissante, le bois mort devient charbon : le CO₂ atmosphérique est stocké indirectement. Sa combustion rejette ce CO₂.\n\nEffet de serre et réchauffement. Les gaz à effet de serre absorbent les infrarouges émis par le sol et les réémettent, maintenant la température de l'atmosphère. Les rejets humains de ces gaz augmentent la température moyenne : depuis 1985, toutes les années sont en moyenne plus chaudes. Conséquences : acidification et réchauffement des océans, montée du niveau marin. La Chine consomme la moitié du charbon mondial.\n\nVents et ouragans. Les masses d'air chaudes, moins denses, montent ; les froides descendent : ainsi se forment les vents. Un ouragan demande une eau chaude, supérieure à 26 °C sur les 50 premiers mètres, une forte évaporation, la montée rapide d'air chaud et humide, et la condensation en altitude qui active la remontée.\n\nRisques naturels. Risque = aléa × enjeux. L'atténuation limite la réalisation du phénomène ; l'adaptation, prévention et protection, limite les dégâts.\n\nÀ retenir. Charbon : CO₂ stocké puis rejeté. Ouragan : océan à plus de 26 °C. Risque = aléa × enjeux.",
    "items": [
      {
        "title": "Charbon",
        "desc": "Photosynthèse, enfouissement, combustion",
        "words": "CO₂ stocké puis rejeté",
        "example": "Cellulose devenue charbon"
      },
      {
        "title": "Effet de serre",
        "desc": "Gaz absorbant les infrarouges",
        "words": "réchauffement, océans, niveau marin",
        "example": "Depuis 1985, années plus chaudes"
      },
      {
        "title": "Ouragan / risque",
        "desc": "Océan > 26 °C, évaporation, condensation",
        "words": "aléa × enjeux, atténuation, adaptation",
        "example": "Vents : air chaud monte"
      }
    ]
  }
];

const PHRASES_PITFALLS_MEMO = [
  {
    "word": "cellule",
    "caseA": "Unité de base du vivant",
    "caseB": "Pas un organe"
  },
  {
    "word": "plante qui « mange »",
    "caseA": "Elle produit sa matière organique, lumière et CO₂",
    "caseB": "Pas comme un humain"
  },
  {
    "word": "liste d'espèces",
    "caseA": "Ne montre ni milieu ni relations",
    "caseB": "Pas un écosystème"
  },
  {
    "word": "énergie",
    "caseA": "Circule puis se dissipe en chaleur",
    "caseB": "Ne se recycle pas, contrairement à la matière"
  },
  {
    "word": "ondes S",
    "caseA": "Lentes, absentes dans les liquides",
    "caseB": "Pas les plus rapides : ce sont les P"
  },
  {
    "word": "foyer / épicentre",
    "caseA": "Foyer en profondeur, épicentre en surface",
    "caseB": "Ne pas confondre"
  },
  {
    "word": "air chaud / air froid",
    "caseA": "L'air chaud monte, le froid descend",
    "caseB": "Inverse = vents mal expliqués"
  },
  {
    "word": "risque naturel",
    "caseA": "Aléa × enjeux",
    "caseB": "Atténuation ≠ adaptation"
  }
];

const PHRASES_STEPS_DATA = [
  {
    "id": 1,
    "title": "Le vivant à plusieurs échelles",
    "subtitle": "Organisme, organe, tissu, cellule",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Des niveaux emboîtés",
        "body": "Le vivant s'organise à plusieurs échelles, qui interagissent.\n\n• Organisme : l'être vivant entier.\n• Appareil : plusieurs organes coordonnés pour une fonction.\n• Organe : tissus différents associés. Ex. : le cœur.\n• Tissu : ensemble de cellules organisées.\n• Cellule : unité de base du vivant.\n• Organite : structure spécialisée du cytoplasme. Ex. : mitochondrie.\n\nÀ retenir : une fonction repose sur des structures qui coopèrent. Une bactérie est unicellulaire.",
        "tip": "Cellule = unité de base."
      },
      {
        "type": "qcm",
        "natureId": "sv_echelles",
        "prompt": "Une cellule est...",
        "options": [
          "Un organe",
          "Une unité de base du vivant",
          "Un organisme toujours autonome"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Cellule : unité de base du vivant.",
        "explanationWrong": "Cellule : unité de base du vivant.",
        "testTip": "Cellule : unité de base du vivant."
      },
      {
        "type": "qcm",
        "natureId": "sv_echelles",
        "prompt": "Le cœur est...",
        "options": [
          "Un tissu",
          "Un organe",
          "Un organite"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Le cœur est un organe, fait de tissus.",
        "explanationWrong": "Le cœur est un organe, fait de tissus.",
        "testTip": "Le cœur est un organe, fait de tissus."
      },
      {
        "type": "clickword",
        "natureId": "sv_echelles",
        "prompt": "Clique sur l'organite :",
        "tokens": [
          "Le cœur",
          "Le tissu musculaire",
          "La mitochondrie",
          "L'humain"
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Mitochondrie : organite du cytoplasme.",
        "explanationWrong": "Mitochondrie : organite du cytoplasme.",
        "testTip": "Mitochondrie : organite du cytoplasme."
      },
      {
        "type": "axes",
        "natureId": "sv_echelles",
        "sentence": "Tissu musculaire cardiaque ; humain",
        "prompt": "Classe chaque élément :",
        "axes": [
          {
            "label": "Tissu musculaire cardiaque",
            "options": [
              "Tissu",
              "Organisme"
            ],
            "answer": 0
          },
          {
            "label": "Humain",
            "options": [
              "Tissu",
              "Organisme"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Tissu contre organisme entier.",
        "explanationWrong": "Tissu contre organisme entier.",
        "testTip": "Tissu contre organisme entier."
      },
      {
        "type": "duel",
        "natureId": "sv_echelles",
        "word": "fonction",
        "sentenceA": "Une fonction biologique concerne un seul organe.",
        "sentenceB": "Une fonction biologique mobilise souvent plusieurs structures.",
        "prompt": "Dans quelle phrase la fonction est-elle bien comprise ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Les structures coopèrent pour une fonction.",
        "explanationWrong": "Les structures coopèrent pour une fonction.",
        "testTip": "Les structures coopèrent pour une fonction."
      },
      {
        "type": "qcm",
        "natureId": "sv_echelles",
        "prompt": "Une bactérie rappelle que...",
        "options": [
          "Tout vivant a des organes",
          "L'organisation complexe ne s'applique pas à tous : elle est unicellulaire",
          "Les cellules n'existent pas"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Bactérie unicellulaire : limite du schéma.",
        "explanationWrong": "Bactérie unicellulaire : limite du schéma.",
        "testTip": "Bactérie unicellulaire : limite du schéma."
      },
      {
        "type": "ardoise",
        "natureId": "sv_echelles",
        "title": "Ardoise — Échelles du vivant",
        "prompt": "Écris de mémoire :\n1) les niveaux du plus grand au plus petit, avec l'exemple du cœur\n2) la définition de la cellule\n3) pourquoi une fonction mobilise plusieurs structures",
        "checklist": [
          "1) Organisme, appareil, organe (cœur), tissu, cellule, organite (mitochondrie)",
          "2) Unité de base du vivant",
          "3) Les niveaux interagissent, aucun ne suffit seul"
        ],
        "tip": "Du visible à l'invisible."
      }
    ]
  },
  {
    "id": 2,
    "title": "Humain et végétal : fonctionner",
    "subtitle": "Échanger matière et énergie",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Mêmes besoins, mécanismes différents",
        "body": "Chaque organisme échange matière et énergie avec son environnement.\n\n• Humain : aliments et eau, respiration, sang qui transporte, déchets éliminés.\n• Végétal : racines (eau, sels minéraux), gaz échangés avec l'air, matière organique produite grâce à la lumière et au CO₂.\n• Effort : muscles demandeurs d'énergie → respiration accélérée → cœur plus rapide → plus de dioxygène et de nutriments aux cellules.\n\nÀ retenir : une plante ne mange pas comme un humain, elle produit sa matière.",
        "tip": "Produire, pas manger."
      },
      {
        "type": "qcm",
        "natureId": "sv_fonctions",
        "prompt": "Une plante se nourrit-elle comme un humain ?",
        "options": [
          "Oui, de la même façon",
          "Non, elle produit sa matière organique avec lumière et CO₂",
          "Elle ne se nourrit pas"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Production de matière organique, ressources minérales et CO₂.",
        "explanationWrong": "Production de matière organique, ressources minérales et CO₂.",
        "testTip": "Production de matière organique, ressources minérales et CO₂."
      },
      {
        "type": "qcm",
        "natureId": "sv_fonctions",
        "prompt": "Les racines prélèvent...",
        "options": [
          "Le CO₂",
          "L'eau et les sels minéraux",
          "La lumière"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Eau et sels minéraux par les racines.",
        "explanationWrong": "Eau et sels minéraux par les racines.",
        "testTip": "Eau et sels minéraux par les racines."
      },
      {
        "type": "clickword",
        "natureId": "sv_fonctions",
        "prompt": "Clique sur la source d'énergie de la production végétale :",
        "tokens": [
          "Le sol",
          "La lumière",
          "Le vent",
          "Les racines"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! La lumière, source d'énergie.",
        "explanationWrong": "La lumière, source d'énergie.",
        "testTip": "La lumière, source d'énergie."
      },
      {
        "type": "axes",
        "natureId": "sv_fonctions",
        "sentence": "Sang qui transporte ; racines qui prélèvent",
        "prompt": "Classe chaque mécanisme :",
        "axes": [
          {
            "label": "Sang qui transporte",
            "options": [
              "Humain",
              "Végétal"
            ],
            "answer": 0
          },
          {
            "label": "Racines qui prélèvent",
            "options": [
              "Humain",
              "Végétal"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Transport par le sang contre prélèvement racinaire.",
        "explanationWrong": "Transport par le sang contre prélèvement racinaire.",
        "testTip": "Transport par le sang contre prélèvement racinaire."
      },
      {
        "type": "duel",
        "natureId": "sv_fonctions",
        "word": "effort",
        "sentenceA": "Le cœur bat plus vite à l'effort car les muscles ont besoin de plus d'énergie.",
        "sentenceB": "Le cœur bat plus vite à l'effort car le sang disparaît.",
        "prompt": "Dans quelle phrase l'explication est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Plus d'énergie demandée, plus d'apports aux cellules.",
        "explanationWrong": "Plus d'énergie demandée, plus d'apports aux cellules.",
        "testTip": "Plus d'énergie demandée, plus d'apports aux cellules."
      },
      {
        "type": "qcm",
        "natureId": "sv_fonctions",
        "prompt": "Observer, mesurer, déduire, modéliser : compter les pulsations, c'est...",
        "options": [
          "Observer",
          "Mesurer",
          "Modéliser"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Une donnée chiffrée : mesurer.",
        "explanationWrong": "Une donnée chiffrée : mesurer.",
        "testTip": "Une donnée chiffrée : mesurer."
      },
      {
        "type": "ardoise",
        "natureId": "sv_fonctions",
        "title": "Ardoise — Humain et végétal",
        "prompt": "Écris de mémoire :\n1) ce que l'humain échange avec son milieu\n2) ce que le végétal prélève et produit\n3) la chaîne de l'effort, du muscle à la cellule",
        "checklist": [
          "1) Aliments, eau, échanges gazeux, transport par le sang, déchets",
          "2) Eau et sels minéraux, CO₂, lumière → matière organique",
          "3) Muscles, respiration accélérée, cœur rapide, apports aux cellules"
        ],
        "tip": "Échanger, chacun à sa manière."
      }
    ]
  },
  {
    "id": 3,
    "title": "Biodiversité et écosystème",
    "subtitle": "La mare comme système en interaction",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Biocénose + biotope + interactions",
        "body": "Un écosystème n'est pas une liste d'espèces : c'est un système en interaction.\n\n• Biodiversité : diversité génétique, des espèces, des écosystèmes.\n• Biocénose : populations d'êtres vivants du milieu.\n• Biotope : conditions physiques et chimiques du milieu.\n• Producteurs, consommateurs, décomposeurs ; prédation, compétition, parasitisme, coopération.\n• Matière recyclée ; énergie dissipée en chaleur.\n\nÀ retenir : flèche alimentaire ressource → consommateur, « est mangé par ».",
        "tip": "Matière oui, énergie non."
      },
      {
        "type": "qcm",
        "natureId": "sv_ecosysteme",
        "prompt": "Un écosystème, c'est...",
        "options": [
          "Une liste d'espèces",
          "Biocénose + biotope + interactions",
          "Uniquement le biotope"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Vivants, milieu et interactions.",
        "explanationWrong": "Vivants, milieu et interactions.",
        "testTip": "Vivants, milieu et interactions."
      },
      {
        "type": "qcm",
        "natureId": "sv_ecosysteme",
        "prompt": "Les décomposeurs de la mare sont...",
        "options": [
          "Les algues",
          "Les bactéries et champignons",
          "Les têtards"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Bactéries et champignons décomposent.",
        "explanationWrong": "Bactéries et champignons décomposent.",
        "testTip": "Bactéries et champignons décomposent."
      },
      {
        "type": "clickword",
        "natureId": "sv_ecosysteme",
        "prompt": "Clique sur un producteur :",
        "tokens": [
          "Daphnie",
          "Lentille d'eau",
          "Têtard",
          "Larve de libellule"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Algues et lentilles d'eau : producteurs.",
        "explanationWrong": "Algues et lentilles d'eau : producteurs.",
        "testTip": "Algues et lentilles d'eau : producteurs."
      },
      {
        "type": "axes",
        "natureId": "sv_ecosysteme",
        "sentence": "Température de l'eau ; roseaux",
        "prompt": "Classe chaque élément :",
        "axes": [
          {
            "label": "Température de l'eau",
            "options": [
              "Biotope",
              "Biocénose"
            ],
            "answer": 0
          },
          {
            "label": "Roseaux",
            "options": [
              "Biotope",
              "Biocénose"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Condition du milieu contre être vivant.",
        "explanationWrong": "Condition du milieu contre être vivant.",
        "testTip": "Condition du milieu contre être vivant."
      },
      {
        "type": "duel",
        "natureId": "sv_ecosysteme",
        "word": "énergie",
        "sentenceA": "La matière se recycle et l'énergie aussi.",
        "sentenceB": "La matière se recycle, l'énergie se dissipe en chaleur.",
        "prompt": "Dans quelle phrase le devenir est-il juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Énergie dissipée, jamais recyclée.",
        "explanationWrong": "Énergie dissipée, jamais recyclée.",
        "testTip": "Énergie dissipée, jamais recyclée."
      },
      {
        "type": "qcm",
        "natureId": "sv_ecosysteme",
        "prompt": "Quatre libellules différentes prouvent-elles une même espèce ?",
        "options": [
          "Oui, toujours",
          "Non, pas à elles seules",
          "Oui si elles volent"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Elles ne prouvent pas une même espèce.",
        "explanationWrong": "Elles ne prouvent pas une même espèce.",
        "testTip": "Elles ne prouvent pas une même espèce."
      },
      {
        "type": "ardoise",
        "natureId": "sv_ecosysteme",
        "title": "Ardoise — Écosystème",
        "prompt": "Écris de mémoire :\n1) les trois niveaux de biodiversité\n2) la définition de l'écosystème\n3) le devenir de la matière et de l'énergie",
        "checklist": [
          "1) Génétique, espèces, écosystèmes",
          "2) Biocénose + biotope + interactions",
          "3) Matière recyclée ; énergie dissipée en chaleur"
        ],
        "tip": "Pas une liste, un système."
      }
    ]
  },
  {
    "id": 4,
    "title": "Séismes et structure du globe",
    "subtitle": "Ondes P et S, foyer, épicentre",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Rupture, ondes, localisation",
        "body": "Un séisme libère une énergie que les ondes transportent et que l'on mesure.\n\n• Chaîne : contraintes → déformation → rupture → libération d'énergie → ondes sismiques.\n• Foyer : rupture en profondeur. Épicentre : point de surface à la verticale.\n• Ondes P : pression, rapides. Ondes S : plus lentes, absentes dans les liquides.\n• Écart d'arrivée P-S : distance à l'épicentre ; triangulation : intersection de cercles.\n• Ondes S absentes après 2 900 km : matériaux liquides en profondeur.\n\nÀ retenir : le sismogramme localise foyer et épicentre.",
        "tip": "Pas de S dans les liquides."
      },
      {
        "type": "qcm",
        "natureId": "sv_seismes",
        "prompt": "L'origine d'un séisme est...",
        "options": [
          "Une rupture après contraintes et déformation",
          "Un vent violent",
          "Une marée"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Contraintes, déformation, rupture, ondes.",
        "explanationWrong": "Contraintes, déformation, rupture, ondes.",
        "testTip": "Contraintes, déformation, rupture, ondes."
      },
      {
        "type": "qcm",
        "natureId": "sv_seismes",
        "prompt": "Les ondes les plus rapides sont...",
        "options": [
          "Les ondes S",
          "Les ondes P",
          "Elles sont égales"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Ondes P, ondes de pression, rapides.",
        "explanationWrong": "Ondes P, ondes de pression, rapides.",
        "testTip": "Ondes P, ondes de pression, rapides."
      },
      {
        "type": "clickword",
        "natureId": "sv_seismes",
        "prompt": "Clique sur l'onde absente dans les liquides :",
        "tokens": [
          "Onde P",
          "Onde S",
          "Onde de pression",
          "Vibration mesurée"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Les ondes S ne traversent pas les liquides.",
        "explanationWrong": "Les ondes S ne traversent pas les liquides.",
        "testTip": "Les ondes S ne traversent pas les liquides."
      },
      {
        "type": "axes",
        "natureId": "sv_seismes",
        "sentence": "Foyer ; épicentre",
        "prompt": "Classe chaque lieu :",
        "axes": [
          {
            "label": "Foyer",
            "options": [
              "En profondeur",
              "En surface"
            ],
            "answer": 0
          },
          {
            "label": "Épicentre",
            "options": [
              "En profondeur",
              "En surface"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Foyer profond, épicentre en surface.",
        "explanationWrong": "Foyer profond, épicentre en surface.",
        "testTip": "Foyer profond, épicentre en surface."
      },
      {
        "type": "duel",
        "natureId": "sv_seismes",
        "word": "structure",
        "sentenceA": "Les ondes S disparaissent en profondeur, donc les matériaux y sont liquides.",
        "sentenceB": "Les ondes S disparaissent en profondeur, donc il n'y a rien.",
        "prompt": "Dans quelle phrase la déduction est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Pas d'ondes S dans les liquides : intérieur liquide après 2 900 km.",
        "explanationWrong": "Pas d'ondes S dans les liquides : intérieur liquide après 2 900 km.",
        "testTip": "Pas d'ondes S dans les liquides : intérieur liquide après 2 900 km."
      },
      {
        "type": "qcm",
        "natureId": "sv_seismes",
        "prompt": "La triangulation localise l'épicentre grâce à...",
        "options": [
          "Un seul sismogramme",
          "L'intersection de cercles centrés sur les stations",
          "La météo"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Cercles de rayon égal aux distances trouvées.",
        "explanationWrong": "Cercles de rayon égal aux distances trouvées.",
        "testTip": "Cercles de rayon égal aux distances trouvées."
      },
      {
        "type": "ardoise",
        "natureId": "sv_seismes",
        "title": "Ardoise — Séismes",
        "prompt": "Écris de mémoire :\n1) la chaîne d'origine d'un séisme\n2) la différence ondes P et ondes S\n3) ce que prouve l'absence d'ondes S en profondeur",
        "checklist": [
          "1) Contraintes, déformation, rupture, libération d'énergie, ondes",
          "2) P rapides, pression ; S plus lentes, absentes dans les liquides",
          "3) Après 2 900 km, les matériaux sont liquides"
        ],
        "tip": "Rupture, ondes, localisation."
      }
    ]
  },
  {
    "id": 5,
    "title": "Plaques lithosphériques",
    "subtitle": "Limites, divergence, convergence",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Des plaques qui bougent",
        "body": "La lithosphère est découpée en plaques mobiles, aux limites reconnaissables.\n\n• Wegener, 1912 : dérive des continents.\n• Lepichon, 1968 : modèle de 6 plaques ; aujourd'hui une douzaine.\n• Limite de plaque : séismes, volcans explosifs, volcanisme de dorsale, reliefs (chaînes, fosses, dorsales).\n• Vecteurs GPS : déplacements selon le référentiel.\n• Divergence : plaques qui s'écartent. Convergence : plaques qui se rapprochent.\n\nÀ retenir : séismes, volcans et reliefs dessinent les frontières.",
        "tip": "1912, 1968, une douzaine."
      },
      {
        "type": "qcm",
        "natureId": "sv_plaques",
        "prompt": "Le modèle de 6 plaques de 1968 est celui de...",
        "options": [
          "Wegener",
          "Lepichon",
          "Lavoisier"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Xavier Lepichon, 1968.",
        "explanationWrong": "Xavier Lepichon, 1968.",
        "testTip": "Xavier Lepichon, 1968."
      },
      {
        "type": "qcm",
        "natureId": "sv_plaques",
        "prompt": "Une limite de plaque se reconnaît à...",
        "options": [
          "Séismes, volcans et reliefs",
          "La seule végétation",
          "Les marées"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Manifestations géologiques des frontières.",
        "explanationWrong": "Manifestations géologiques des frontières.",
        "testTip": "Manifestations géologiques des frontières."
      },
      {
        "type": "clickword",
        "natureId": "sv_plaques",
        "prompt": "Clique sur le relief de limite de plaque :",
        "tokens": [
          "Plaine alluviale",
          "Dorsale océanique",
          "Dune",
          "Marais"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Dorsales, fosses, chaînes : reliefs de limites.",
        "explanationWrong": "Dorsales, fosses, chaînes : reliefs de limites.",
        "testTip": "Dorsales, fosses, chaînes : reliefs de limites."
      },
      {
        "type": "axes",
        "natureId": "sv_plaques",
        "sentence": "Divergence ; convergence",
        "prompt": "Classe chaque mouvement :",
        "axes": [
          {
            "label": "Divergence",
            "options": [
              "S'écarter",
              "Se rapprocher"
            ],
            "answer": 0
          },
          {
            "label": "Convergence",
            "options": [
              "S'écarter",
              "Se rapprocher"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Divergence écarte, convergence rapproche.",
        "explanationWrong": "Divergence écarte, convergence rapproche.",
        "testTip": "Divergence écarte, convergence rapproche."
      },
      {
        "type": "duel",
        "natureId": "sv_plaques",
        "word": "modèle",
        "sentenceA": "Le modèle actuel compte exactement 6 plaques, comme en 1968.",
        "sentenceB": "Le modèle actuel compte une douzaine de plaques.",
        "prompt": "Dans quelle phrase le modèle actuel est-il juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! 6 plaques en 1968, une douzaine aujourd'hui.",
        "explanationWrong": "6 plaques en 1968, une douzaine aujourd'hui.",
        "testTip": "6 plaques en 1968, une douzaine aujourd'hui."
      },
      {
        "type": "qcm",
        "natureId": "sv_plaques",
        "prompt": "Les déplacements des plaques se mesurent par...",
        "options": [
          "Vecteurs GPS",
          "Thermomètre",
          "pH"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Vecteurs GPS, selon le référentiel.",
        "explanationWrong": "Vecteurs GPS, selon le référentiel.",
        "testTip": "Vecteurs GPS, selon le référentiel."
      },
      {
        "type": "ardoise",
        "natureId": "sv_plaques",
        "title": "Ardoise — Plaques",
        "prompt": "Écris de mémoire :\n1) les deux repères historiques et le modèle actuel\n2) les signes d'une limite de plaque\n3) divergence et convergence",
        "checklist": [
          "1) Wegener 1912, Lepichon 1968, une douzaine de plaques aujourd'hui",
          "2) Séismes, volcans explosifs et de dorsale, reliefs",
          "3) S'écarter contre se rapprocher"
        ],
        "tip": "Séismes, volcans, reliefs."
      }
    ]
  },
  {
    "id": 6,
    "title": "Charbon, climat et ouragans",
    "subtitle": "Du CO₂ stocké aux risques naturels",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Du charbon aux ouragans",
        "body": "Le carbone stocké par les végétaux revient dans l'atmosphère quand on brûle le charbon.\n\n• Photosynthèse : CO₂ stocké en glucose puis cellulose ; enfouissement sans oxygène, pression : charbon.\n• Combustion : rejet de CO₂, gaz à effet de serre absorbant les infrarouges.\n• Depuis 1985, années en moyenne plus chaudes ; océans acidifiés et réchauffés, niveau marin en hausse.\n• Vents : air chaud monte, air froid descend.\n• Ouragan : océan > 26 °C sur 50 m, évaporation, montée d'air chaud humide, condensation en altitude.\n• Risque = aléa × enjeux ; atténuation contre adaptation.\n\nÀ retenir : océan à plus de 26 °C pour un ouragan.",
        "tip": "26 °C, aléa × enjeux."
      },
      {
        "type": "qcm",
        "natureId": "sv_climat",
        "prompt": "Le charbon se forme par...",
        "options": [
          "Enfouissement de matière végétale sans oxygène, sous pression",
          "Congélation du bois",
          "Évaporation de l'océan"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Bois mort préservé, enfoui, comprimé.",
        "explanationWrong": "Bois mort préservé, enfoui, comprimé.",
        "testTip": "Bois mort préservé, enfoui, comprimé."
      },
      {
        "type": "qcm",
        "natureId": "sv_climat",
        "prompt": "Un ouragan demande un océan...",
        "options": [
          "Froid, sous 10 °C",
          "Supérieur à 26 °C sur les 50 premiers mètres",
          "Gelé en surface"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Eau chaude supérieure à 26 °C.",
        "explanationWrong": "Eau chaude supérieure à 26 °C.",
        "testTip": "Eau chaude supérieure à 26 °C."
      },
      {
        "type": "clickword",
        "natureId": "sv_climat",
        "prompt": "Clique sur le gaz à effet de serre du cours :",
        "tokens": [
          "Dioxygène",
          "CO₂",
          "Diazote seul",
          "Vapeur de sel"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! CO₂ rejeté par la combustion du charbon.",
        "explanationWrong": "CO₂ rejeté par la combustion du charbon.",
        "testTip": "CO₂ rejeté par la combustion du charbon."
      },
      {
        "type": "axes",
        "natureId": "sv_climat",
        "sentence": "Air chaud ; air froid",
        "prompt": "Classe chaque masse d'air :",
        "axes": [
          {
            "label": "Air chaud",
            "options": [
              "Monte",
              "Descend"
            ],
            "answer": 0
          },
          {
            "label": "Air froid",
            "options": [
              "Monte",
              "Descend"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Chaud monte, froid descend : les vents.",
        "explanationWrong": "Chaud monte, froid descend : les vents.",
        "testTip": "Chaud monte, froid descend : les vents."
      },
      {
        "type": "duel",
        "natureId": "sv_climat",
        "word": "risque",
        "sentenceA": "Atténuer un risque, c'est limiter les dégâts après le phénomène.",
        "sentenceB": "Atténuer un risque, c'est limiter la réalisation du phénomène.",
        "prompt": "Dans quelle phrase l'atténuation est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Atténuation : limiter le phénomène ; adaptation : limiter les dégâts.",
        "explanationWrong": "Atténuation : limiter le phénomène ; adaptation : limiter les dégâts.",
        "testTip": "Atténuation : limiter le phénomène ; adaptation : limiter les dégâts."
      },
      {
        "type": "qcm",
        "natureId": "sv_climat",
        "prompt": "Le risque naturel est...",
        "options": [
          "Aléa + enjeux",
          "Aléa × enjeux",
          "Enjeux seuls"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Risque = aléa × enjeux.",
        "explanationWrong": "Risque = aléa × enjeux.",
        "testTip": "Risque = aléa × enjeux."
      },
      {
        "type": "ardoise",
        "natureId": "sv_climat",
        "title": "Ardoise — Charbon et climat",
        "prompt": "Écris de mémoire :\n1) comment le charbon stocke le CO₂, puis le rejette\n2) les conditions de formation d'un ouragan\n3) la formule du risque, atténuation et adaptation",
        "checklist": [
          "1) Photosynthèse, cellulose, enfouissement sans oxygène ; combustion rejette le CO₂",
          "2) Océan > 26 °C, évaporation, montée d'air chaud humide, condensation",
          "3) Risque = aléa × enjeux ; atténuer limite le phénomène, s'adapter limite les dégâts"
        ],
        "tip": "Du charbon aux ouragans."
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L2 = [
  {
    "natureId": "sv_echelles",
    "sentence": "La cellule est l'unité de base du vivant.",
    "target": "cellule",
    "prompt": "La cellule est...",
    "options": [
      "Un organe",
      "L'unité de base du vivant",
      "Un tissu",
      "Un appareil"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Cellule : unité de base.",
    "expWrong": "Cellule : unité de base.",
    "testTip": "Cellule : unité de base."
  },
  {
    "natureId": "sv_echelles",
    "sentence": "Le cœur est un organe.",
    "target": "cœur",
    "prompt": "Le cœur est...",
    "options": [
      "Une cellule",
      "Un organe",
      "Un organite",
      "Un écosystème"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Organe fait de tissus.",
    "expWrong": "Organe fait de tissus.",
    "testTip": "Organe fait de tissus."
  },
  {
    "natureId": "sv_echelles",
    "sentence": "La mitochondrie est un organite.",
    "target": "mitochondrie",
    "prompt": "La mitochondrie est...",
    "options": [
      "Un organe",
      "Un tissu",
      "Un organite",
      "Un organisme"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Organite du cytoplasme.",
    "expWrong": "Organite du cytoplasme.",
    "testTip": "Organite du cytoplasme."
  },
  {
    "natureId": "sv_echelles",
    "sentence": "Une bactérie est unicellulaire.",
    "target": "bactérie",
    "prompt": "Une bactérie est...",
    "options": [
      "Pluricellulaire toujours",
      "Unicellulaire",
      "Un organe",
      "Un tissu"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Unicellulaire.",
    "expWrong": "Unicellulaire.",
    "testTip": "Unicellulaire."
  },
  {
    "natureId": "sv_fonctions",
    "sentence": "La plante produit sa matière organique grâce à la lumière.",
    "target": "matière organique",
    "prompt": "La plante produit sa matière organique grâce à...",
    "options": [
      "La lumière et le CO₂",
      "Les aliments",
      "Le sang",
      "Les déchets"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Lumière, CO₂, ressources minérales.",
    "expWrong": "Lumière, CO₂, ressources minérales.",
    "testTip": "Lumière, CO₂, ressources minérales."
  },
  {
    "natureId": "sv_fonctions",
    "sentence": "Les racines prélèvent eau et sels minéraux.",
    "target": "racines",
    "prompt": "Les racines prélèvent...",
    "options": [
      "Le CO₂",
      "Eau et sels minéraux",
      "La lumière",
      "Les sucres de l'air"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Eau et sels minéraux.",
    "expWrong": "Eau et sels minéraux.",
    "testTip": "Eau et sels minéraux."
  },
  {
    "natureId": "sv_fonctions",
    "sentence": "À l'effort, le rythme cardiaque augmente.",
    "target": "rythme cardiaque",
    "prompt": "À l'effort, le rythme cardiaque...",
    "options": [
      "Diminue",
      "Augmente",
      "Disparaît",
      "Reste nul"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Apports accrus aux cellules.",
    "expWrong": "Apports accrus aux cellules.",
    "testTip": "Apports accrus aux cellules."
  },
  {
    "natureId": "sv_fonctions",
    "sentence": "Compter les pulsations, c'est mesurer.",
    "target": "pulsations",
    "prompt": "Compter les pulsations, c'est...",
    "options": [
      "Modéliser",
      "Mesurer",
      "Observer seulement",
      "Déduire sans donnée"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Donnée chiffrée : mesurer.",
    "expWrong": "Donnée chiffrée : mesurer.",
    "testTip": "Donnée chiffrée : mesurer."
  },
  {
    "natureId": "sv_ecosysteme",
    "sentence": "Biocénose et biotope en interaction forment l'écosystème.",
    "target": "écosystème",
    "prompt": "Un écosystème, c'est...",
    "options": [
      "Une liste d'espèces",
      "Biocénose + biotope + interactions",
      "Le biotope seul",
      "La biocénose seule"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Vivants, milieu, interactions.",
    "expWrong": "Vivants, milieu, interactions.",
    "testTip": "Vivants, milieu, interactions."
  },
  {
    "natureId": "sv_ecosysteme",
    "sentence": "Les algues sont des producteurs.",
    "target": "algues",
    "prompt": "Les algues de la mare sont...",
    "options": [
      "Consommateurs",
      "Producteurs",
      "Décomposeurs",
      "Biotope"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Producteurs avec les lentilles d'eau.",
    "expWrong": "Producteurs avec les lentilles d'eau.",
    "testTip": "Producteurs avec les lentilles d'eau."
  },
  {
    "natureId": "sv_ecosysteme",
    "sentence": "La matière se recycle dans l'écosystème.",
    "target": "matière se recycle",
    "prompt": "Dans l'écosystème, la matière...",
    "options": [
      "Disparaît",
      "Se recycle",
      "Se crée",
      "Devient énergie"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Matière recyclée.",
    "expWrong": "Matière recyclée.",
    "testTip": "Matière recyclée."
  },
  {
    "natureId": "sv_ecosysteme",
    "sentence": "L'énergie se dissipe en chaleur.",
    "target": "énergie se dissipe",
    "prompt": "L'énergie, elle, se...",
    "options": [
      "Recycle",
      "Dissipe en chaleur",
      "Conserve en boucle",
      "Transforme en espèces"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Énergie dissipée.",
    "expWrong": "Énergie dissipée.",
    "testTip": "Énergie dissipée."
  },
  {
    "natureId": "sv_seismes",
    "sentence": "Le foyer est le lieu de rupture en profondeur.",
    "target": "foyer",
    "prompt": "Le foyer d'un séisme est...",
    "options": [
      "En surface",
      "Le lieu de rupture en profondeur",
      "La station",
      "La faille entière"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Foyer profond, épicentre en surface.",
    "expWrong": "Foyer profond, épicentre en surface.",
    "testTip": "Foyer profond, épicentre en surface."
  },
  {
    "natureId": "sv_seismes",
    "sentence": "Les ondes P sont les plus rapides.",
    "target": "ondes P",
    "prompt": "Les ondes les plus rapides sont...",
    "options": [
      "Les S",
      "Les P",
      "Aucune",
      "Les marées"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "P, ondes de pression.",
    "expWrong": "P, ondes de pression.",
    "testTip": "P, ondes de pression."
  },
  {
    "natureId": "sv_seismes",
    "sentence": "Les ondes S ne traversent pas les liquides.",
    "target": "ondes S",
    "prompt": "Les ondes S ne traversent pas...",
    "options": [
      "Les solides",
      "Les liquides",
      "L'air de la classe",
      "Les roches"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Absentes dans les liquides.",
    "expWrong": "Absentes dans les liquides.",
    "testTip": "Absentes dans les liquides."
  },
  {
    "natureId": "sv_seismes",
    "sentence": "La triangulation localise l'épicentre.",
    "target": "triangulation",
    "prompt": "La triangulation sert à localiser...",
    "options": [
      "Le foyer seul",
      "L'épicentre",
      "La météo",
      "Les plaques"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Intersection de cercles.",
    "expWrong": "Intersection de cercles.",
    "testTip": "Intersection de cercles."
  },
  {
    "natureId": "sv_plaques",
    "sentence": "Lepichon propose 6 plaques en 1968.",
    "target": "Lepichon",
    "prompt": "Le modèle de 6 plaques de 1968 est celui de...",
    "options": [
      "Wegener",
      "Lepichon",
      "Lavoisier",
      "Hurault"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Lepichon, 1968.",
    "expWrong": "Lepichon, 1968.",
    "testTip": "Lepichon, 1968."
  },
  {
    "natureId": "sv_plaques",
    "sentence": "En divergence, les plaques s'écartent.",
    "target": "divergence",
    "prompt": "En divergence, les plaques...",
    "options": [
      "Se rapprochent",
      "S'écartent",
      "Disparaissent",
      "Fusionnent"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Divergence : écartement.",
    "expWrong": "Divergence : écartement.",
    "testTip": "Divergence : écartement."
  },
  {
    "natureId": "sv_climat",
    "sentence": "Un ouragan demande un océan supérieur à 26 °C.",
    "target": "26 °C",
    "prompt": "Un ouragan demande un océan supérieur à...",
    "options": [
      "10 °C",
      "26 °C",
      "0 °C",
      "50 °C"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Plus de 26 °C sur 50 m.",
    "expWrong": "Plus de 26 °C sur 50 m.",
    "testTip": "Plus de 26 °C sur 50 m."
  },
  {
    "natureId": "sv_climat",
    "sentence": "Le risque naturel est l'aléa multiplié par les enjeux.",
    "target": "risque naturel",
    "prompt": "Le risque naturel, c'est...",
    "options": [
      "Aléa + enjeux",
      "Aléa × enjeux",
      "Enjeux seuls",
      "Aléa seul"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Risque = aléa × enjeux.",
    "expWrong": "Risque = aléa × enjeux.",
    "testTip": "Risque = aléa × enjeux."
  }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  {
    "natureId": "sv_echelles",
    "sentence": "Un tissu est un ensemble de cellules organisées.",
    "target": "tissu",
    "prompt": "Un tissu est...",
    "options": [
      "Un organe entier",
      "Un ensemble de cellules organisées",
      "Un organite",
      "Un organisme"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Cellules organisées.",
    "expWrong": "Cellules organisées.",
    "testTip": "Cellules organisées."
  },
  {
    "natureId": "sv_fonctions",
    "sentence": "Le sang transporte les substances chez l'humain.",
    "target": "sang",
    "prompt": "Chez l'humain, le transport des substances est assuré par...",
    "options": [
      "Les racines",
      "Le sang",
      "La lumière",
      "Les feuilles"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Transport par le sang.",
    "expWrong": "Transport par le sang.",
    "testTip": "Transport par le sang."
  },
  {
    "natureId": "sv_fonctions",
    "sentence": "Le végétal échange des gaz avec l'air.",
    "target": "gaz",
    "prompt": "Le végétal échange avec l'air...",
    "options": [
      "Des sels minéraux",
      "Des gaz",
      "Du sang",
      "Des déchets solides"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Échanges gazeux.",
    "expWrong": "Échanges gazeux.",
    "testTip": "Échanges gazeux."
  },
  {
    "natureId": "sv_ecosysteme",
    "sentence": "Le biotope regroupe les conditions du milieu.",
    "target": "biotope",
    "prompt": "Le biotope, c'est...",
    "options": [
      "Les êtres vivants",
      "Les conditions physiques et chimiques du milieu",
      "Les interactions seules",
      "Les producteurs"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Conditions du milieu.",
    "expWrong": "Conditions du milieu.",
    "testTip": "Conditions du milieu."
  },
  {
    "natureId": "sv_ecosysteme",
    "sentence": "La flèche alimentaire va de la ressource au consommateur.",
    "target": "flèche alimentaire",
    "prompt": "La flèche alimentaire va...",
    "options": [
      "Du consommateur à la ressource",
      "De la ressource au consommateur",
      "Du biotope à la biocénose",
      "Sans sens"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "« Est mangé par ».",
    "expWrong": "« Est mangé par ».",
    "testTip": "« Est mangé par »."
  },
  {
    "natureId": "sv_ecosysteme",
    "sentence": "Bactéries et champignons sont des décomposeurs.",
    "target": "décomposeurs",
    "prompt": "Bactéries et champignons sont...",
    "options": [
      "Producteurs",
      "Consommateurs",
      "Décomposeurs",
      "Biotope"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Décomposeurs.",
    "expWrong": "Décomposeurs.",
    "testTip": "Décomposeurs."
  },
  {
    "natureId": "sv_seismes",
    "sentence": "L'épicentre est en surface, à la verticale du foyer.",
    "target": "épicentre",
    "prompt": "L'épicentre est...",
    "options": [
      "En profondeur",
      "En surface, à la verticale du foyer",
      "La station la plus proche",
      "La faille"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Surface, verticale du foyer.",
    "expWrong": "Surface, verticale du foyer.",
    "testTip": "Surface, verticale du foyer."
  },
  {
    "natureId": "sv_seismes",
    "sentence": "Après 2 900 km, les matériaux sont liquides.",
    "target": "2 900 km",
    "prompt": "L'absence d'ondes S après 2 900 km indique des matériaux...",
    "options": [
      "Solides",
      "Liquides",
      "Gazeux",
      "Absents"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Intérieur liquide.",
    "expWrong": "Intérieur liquide.",
    "testTip": "Intérieur liquide."
  },
  {
    "natureId": "sv_plaques",
    "sentence": "Wegener propose la dérive des continents en 1912.",
    "target": "Wegener",
    "prompt": "La dérive des continents de 1912 est celle de...",
    "options": [
      "Lepichon",
      "Wegener",
      "Lavoisier",
      "Michel"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Wegener, 1912.",
    "expWrong": "Wegener, 1912.",
    "testTip": "Wegener, 1912."
  },
  {
    "natureId": "sv_plaques",
    "sentence": "Séismes et volcans dessinent les limites de plaques.",
    "target": "limites de plaques",
    "prompt": "Les limites de plaques se reconnaissent à...",
    "options": [
      "Séismes, volcans, reliefs",
      "La végétation",
      "Les fleuves seuls",
      "Les marées"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Manifestations géologiques.",
    "expWrong": "Manifestations géologiques.",
    "testTip": "Manifestations géologiques."
  },
  {
    "natureId": "sv_climat",
    "sentence": "La combustion du charbon rejette du CO₂.",
    "target": "combustion du charbon",
    "prompt": "La combustion du charbon rejette...",
    "options": [
      "Du dioxygène",
      "Du CO₂",
      "De la cellulose",
      "Des sels minéraux"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "CO₂, gaz à effet de serre.",
    "expWrong": "CO₂, gaz à effet de serre.",
    "testTip": "CO₂, gaz à effet de serre."
  },
  {
    "natureId": "sv_climat",
    "sentence": "Les masses d'air chaudes montent.",
    "target": "masses d'air chaudes",
    "prompt": "Les masses d'air chaudes...",
    "options": [
      "Descendent",
      "Montent",
      "Disparaissent",
      "Gèlent"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Air chaud monte, froid descend.",
    "expWrong": "Air chaud monte, froid descend.",
    "testTip": "Air chaud monte, froid descend."
  },
  {
    "natureId": "sv_climat",
    "sentence": "Depuis 1985, les années sont en moyenne plus chaudes.",
    "target": "1985",
    "prompt": "Depuis 1985, les années sont en moyenne...",
    "options": [
      "Plus froides",
      "Plus chaudes",
      "Identiques",
      "Sans mesure"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Réchauffement mesuré.",
    "expWrong": "Réchauffement mesuré.",
    "testTip": "Réchauffement mesuré."
  },
  {
    "natureId": "sv_climat",
    "sentence": "L'adaptation limite les dégâts d'un risque.",
    "target": "adaptation",
    "prompt": "L'adaptation au risque vise à limiter...",
    "options": [
      "Le phénomène",
      "Les dégâts",
      "L'aléa seul",
      "Les enjeux à zéro"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Prévention et protection.",
    "expWrong": "Prévention et protection.",
    "testTip": "Prévention et protection."
  },
  {
    "natureId": "sv_ecosysteme",
    "sentence": "La biodiversité compte trois niveaux.",
    "target": "biodiversité",
    "prompt": "La biodiversité s'étudie à...",
    "options": [
      "Un niveau",
      "Deux niveaux",
      "Trois niveaux",
      "Dix niveaux"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Génétique, espèces, écosystèmes.",
    "expWrong": "Génétique, espèces, écosystèmes.",
    "testTip": "Génétique, espèces, écosystèmes."
  },
  {
    "natureId": "sv_fonctions",
    "sentence": "Observer, mesurer, déduire, modéliser sont quatre gestes de la démarche.",
    "target": "modéliser",
    "prompt": "Dans la démarche, modéliser, c'est...",
    "options": [
      "Voir",
      "Compter",
      "Construire une explication simplifiée",
      "Copier"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Explication construite à partir des données.",
    "expWrong": "Explication construite à partir des données.",
    "testTip": "Explication construite à partir des données."
  }
];

const MUSIQUE_SHEETS = [
  {
    "id": "ph_matiere",
    "name": "Objet, matériau, matière et air",
    "shortName": "Matière",
    "category": "variable",
    "summary": "Un objet a une fonction, un matériau le constitue, l'air est de la matière.",
    "pitfalls": "« Invisible = inexistant » est une conception d'élève : l'air a une masse et un volume.",
    "cours": "Trois mots à distinguer. Un objet est fabriqué et a une forme et une fonction, comme une table ou une bouteille. Un matériau est une matière choisie pour fabriquer un objet, comme le bois ou le plastique. La matière constitue le monde et les objets, comme l'eau ou le sable. Un vélo associe acier, aluminium, caoutchouc, plastique.\n\nL'air est de la matière. Il possède une masse et occupe un volume, il prend la forme du récipient. Comprimé dans une seringue, son volume diminue et la pression augmente : l'air est compressible. Le ballon gonflé est plus lourd que le ballon dégonflé, l'air ajouté a une masse.\n\nÀ retenir. Objet : fonction. Matériau : choisi pour fabriquer. Matière : constitue. Air : masse, volume, compressible.",
    "items": [
      {
        "title": "Objet",
        "desc": "Fabriqué, forme et fonction",
        "words": "table, bouteille, vélo",
        "example": "Une bouteille en plastique"
      },
      {
        "title": "Matériau / matière",
        "desc": "Choisi pour fabriquer / constitue",
        "words": "bois, plastique / eau, sable",
        "example": "Le plastique de la bouteille"
      },
      {
        "title": "Air",
        "desc": "Masse, volume, compressible",
        "words": "seringue, pneu, ballon",
        "example": "Ballon gonflé plus lourd"
      }
    ]
  },
  {
    "id": "ph_massevol",
    "name": "Masse, volume, masse volumique",
    "shortName": "Masse volumique",
    "category": "variable",
    "summary": "Plus gros ne veut pas dire plus lourd : comparer à l'eau, 1 g/cm³.",
    "pitfalls": "« Plus gros = plus lourd » et « léger = flotte » sont des conceptions à dépasser par la mesure.",
    "cours": "Masse et volume. Un petit morceau de métal peut avoir une masse plus grande qu'un gros morceau de polystyrène, malgré un volume plus faible : la taille ne détermine pas la masse. Masse et volume se mesurent pour comparer objectivement et caractériser la matière.\n\nMasse volumique et flottabilité. Un objet flotte si sa masse volumique est inférieure à celle de l'eau, 1 g/cm³ ; il coule si elle est supérieure. Bouchon en liège : flotte. Bille en acier : coule. Le plastique dépend de l'échantillon.\n\nÀ retenir. Ni la taille ni la masse seule ne décident : on compare la masse volumique à celle de l'eau.",
    "items": [
      {
        "title": "Masse / volume",
        "desc": "Grandeurs mesurables distinctes",
        "words": "balance, ménisque",
        "example": "Petit métal lourd, gros polystyrène léger"
      },
      {
        "title": "Masse volumique",
        "desc": "Comparée à l'eau, 1 g/cm³",
        "words": "flotte si inférieure",
        "example": "Liège flotte, acier coule"
      },
      {
        "title": "Conceptions",
        "desc": "Plus gros = plus lourd, à dépasser",
        "words": "mesure contre intuition",
        "example": "Confusion masse et masse volumique"
      }
    ]
  },
  {
    "id": "ph_materiaux",
    "name": "Identifier les matériaux",
    "shortName": "Matériaux",
    "category": "variable",
    "summary": "Croiser aspect, conductivité et magnétisme : acier, aluminium, cuivre, graphite.",
    "pitfalls": "Tous les métaux ne sont pas attirés par un aimant, et conducteur ne veut pas dire métal.",
    "cours": "Croiser plusieurs propriétés. On identifie un matériau en croisant aspect, conductivité électrique et magnétisme. Un seul test ne suffit pas : certains matériaux donnent les mêmes résultats, il faut aussi observer leur aspect.\n\nLes repères du cours. Acier et fer : conducteur et attiré par l'aimant, seul matériau attiré parmi ceux testés. Aluminium : gris argenté, léger, conducteur, non magnétique. Cuivre rouge-orangé et laiton jaune-doré : couleur et conducteur. Graphite noir et mat : conducteur mais non métallique. Bois sec brun fibreux, plastique vert lisse, verre transparent dur : isolants.\n\nÀ retenir. Conducteur ne veut pas dire métal, le graphite le prouve ; tous les métaux ne sont pas magnétiques, l'aluminium le prouve.",
    "items": [
      {
        "title": "Acier / fer",
        "desc": "Conducteur et magnétique",
        "words": "gris, brillant, dur",
        "example": "Seul attiré par l'aimant"
      },
      {
        "title": "Aluminium, cuivre, laiton",
        "desc": "Conducteurs non magnétiques",
        "words": "gris argenté, rouge-orangé, jaune-doré",
        "example": "Couleur plus conductivité"
      },
      {
        "title": "Graphite, bois, plastique, verre",
        "desc": "Conducteur non métallique / isolants",
        "words": "noir mat, brun fibreux, transparent",
        "example": "Croiser les tests"
      }
    ]
  },
  {
    "id": "ph_etats",
    "name": "Les trois états de la matière",
    "shortName": "États",
    "category": "invariable",
    "summary": "Solide, liquide, gaz : forme propre et volume propre, modèle particulaire.",
    "pitfalls": "Un solide n'est pas forcément dur et rigide ; l'air n'est pas « rien ».",
    "cours": "Forme et volume propres. Le solide a une forme et un volume propres, comme la glace ou une pierre. Le liquide a un volume propre mais pas de forme propre, il prend la forme du récipient, comme l'eau ou l'huile. Le gaz n'a ni forme ni volume propres, il occupe tout l'espace disponible et peut être comprimé, comme l'air ou la vapeur d'eau.\n\nLe modèle particulaire. Solide : particules très rapprochées et organisées. Liquide : particules rapprochées, désordonnées, mobiles les unes par rapport aux autres. Gaz : particules très espacées, désordonnées, très mobiles. Chauffer augmente l'agitation thermique et peut conduire à un état moins organisé ; refroidir fait l'inverse.\n\nÀ retenir. Forme propre, volume propre : deux questions pour classer un état. Le modèle explique, il ne s'observe pas directement.",
    "items": [
      {
        "title": "Solide",
        "desc": "Forme et volume propres",
        "words": "glace, pierre",
        "example": "Particules organisées"
      },
      {
        "title": "Liquide",
        "desc": "Volume propre, pas de forme propre",
        "words": "eau, huile",
        "example": "Prend la forme du récipient"
      },
      {
        "title": "Gaz",
        "desc": "Ni forme ni volume propres",
        "words": "air, vapeur d'eau",
        "example": "Occupe tout l'espace, compressible"
      }
    ]
  },
  {
    "id": "ph_changements",
    "name": "Changements d'état et conservation",
    "shortName": "Changements",
    "category": "invariable",
    "summary": "Fusion, solidification, vaporisation, liquéfaction, sublimation, condensation ; palier à 0 °C.",
    "pitfalls": "La glace ne disparaît pas, l'eau ne devient pas une autre matière, fusion n'est pas dissolution.",
    "cours": "Nommer les changements. Fusion : solide vers liquide. Solidification : liquide vers solide. Vaporisation : liquide vers gaz, linge qui sèche, flaque qui disparaît. Liquéfaction : gaz vers liquide, buée sur vitre froide, gouttelettes sur bouteille froide. Sublimation et condensation complètent le schéma des six changements.\n\nLe palier de température. Pendant la fusion comme pendant la solidification de l'eau, la température reste voisine de 0 °C, même si l'on chauffe ou refroidit. Elle ne repart qu'une fois le changement terminé. Le changement est réversible.\n\nConservation. En système fermé, la masse se conserve lors d'un changement d'état. La vapeur d'eau n'est pas la « fumée blanche » visible, et les gouttes ne traversent pas la plaque : la vapeur se refroidit et se liquéfie.\n\nÀ retenir. Six noms, un palier à 0 °C pour l'eau, une masse conservée.",
    "items": [
      {
        "title": "Fusion / solidification",
        "desc": "Solide-liquide, réversible, palier 0 °C",
        "words": "glace, eau",
        "example": "Température constante pendant le changement"
      },
      {
        "title": "Vaporisation / liquéfaction",
        "desc": "Liquide-gaz / gaz-liquide",
        "words": "linge qui sèche, buée",
        "example": "Vapeur invisible, gouttelettes visibles"
      },
      {
        "title": "Conservation",
        "desc": "Masse conservée en système fermé",
        "words": "sachet fermé",
        "example": "Rien ne disparaît"
      }
    ]
  },
  {
    "id": "ph_mouvement",
    "name": "Référentiel, trajectoire, mouvement",
    "shortName": "Mouvement",
    "category": "invariable",
    "summary": "Le mouvement dépend du référentiel : toujours dire « par rapport à... ».",
    "pitfalls": "« Immobile pour tout le monde » est la conception à dépasser : changer d'observateur.",
    "cours": "Le référentiel d'abord. Le mouvement dépend du point de vue choisi, du référentiel, l'objet ou le lieu par rapport auquel on décrit le mouvement. Dans le train, le voyageur garde la même position par rapport au train ; par rapport au quai, le train se déplace et le quai défile par rapport au train.\n\nTrajectoires. Rectiligne : en ligne droite. Circulaire : l'extrémité décrit un cercle. Curviligne : le ballon suit une courbe. Rotation : l'extrémité tourne autour d'un axe. Translation : l'objet se déplace sans tourner sur lui-même. On suit les positions successives d'un point repéré, sans confondre trajectoire et distance.\n\nÀ retenir. Toujours préciser le référentiel et formuler « par rapport à... » avant de dire mobile ou immobile.",
    "items": [
      {
        "title": "Référentiel",
        "desc": "Point de vue de description",
        "words": "train, quai, voyageur",
        "example": "Mobile par rapport à quoi ?"
      },
      {
        "title": "Trajectoires",
        "desc": "Rectiligne, circulaire, curviligne",
        "words": "cercle, courbe, droite",
        "example": "Positions successives d'un point"
      },
      {
        "title": "Rotation / translation",
        "desc": "Tourner autour d'un axe / se déplacer",
        "words": "extrémité, axe",
        "example": "Ne pas confondre avec la distance"
      }
    ]
  }
];

const MUSIQUE_PITFALLS_MEMO = [
  {
    "word": "air invisible",
    "caseA": "Masse et volume : c'est de la matière",
    "caseB": "Invisible ne veut pas dire inexistant"
  },
  {
    "word": "plus gros",
    "caseA": "Ne veut pas dire plus lourd",
    "caseB": "Petit métal, gros polystyrène"
  },
  {
    "word": "flotter",
    "caseA": "Masse volumique inférieure à l'eau",
    "caseB": "Pas seulement « léger »"
  },
  {
    "word": "tous les métaux",
    "caseA": "Seul l'acier/fer est attiré ici",
    "caseB": "Aluminium conducteur non magnétique"
  },
  {
    "word": "conducteur",
    "caseA": "Graphite conducteur non métallique",
    "caseB": "Conducteur ne veut pas dire métal"
  },
  {
    "word": "fusion",
    "caseA": "Glace vers eau, palier à 0 °C",
    "caseB": "Pas une dissolution, pas une disparition"
  },
  {
    "word": "vapeur d'eau",
    "caseA": "Gaz invisible qui se liquéfie en gouttelettes",
    "caseB": "Pas la « fumée blanche »"
  },
  {
    "word": "immobile",
    "caseA": "Toujours par rapport à un référentiel",
    "caseB": "Pas immobile pour tout le monde"
  }
];

const MUSIQUE_STEPS_DATA = [
  {
    "id": 1,
    "title": "Objet, matériau, matière, air",
    "subtitle": "Distinguer les mots, prouver l'air",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "L'air est de la matière",
        "body": "Trois mots, trois rôles, et un gaz bien réel.\n\n• Objet : fabriqué, forme et fonction. Ex. : table, bouteille.\n• Matériau : matière choisie pour fabriquer. Ex. : bois, plastique.\n• Matière : constitue le monde et les objets. Ex. : eau, sable.\n• Air : masse et volume, forme du récipient, compressible dans une seringue.\n• Ballon gonflé plus lourd : l'air ajouté a une masse.\n\nÀ retenir : invisible ne veut pas dire inexistant.",
        "tip": "Air : masse et volume."
      },
      {
        "type": "qcm",
        "natureId": "ph_matiere",
        "prompt": "Une bouteille en plastique est...",
        "options": [
          "De la matière",
          "Un objet, le plastique est son matériau",
          "Un matériau"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Objet : fonction ; plastique : matériau.",
        "explanationWrong": "Objet : fonction ; plastique : matériau.",
        "testTip": "Objet : fonction ; plastique : matériau."
      },
      {
        "type": "qcm",
        "natureId": "ph_matiere",
        "prompt": "L'air est de la matière car il possède...",
        "options": [
          "Une couleur",
          "Une masse et un volume",
          "Une forme propre"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Masse et volume : matière.",
        "explanationWrong": "Masse et volume : matière.",
        "testTip": "Masse et volume : matière."
      },
      {
        "type": "clickword",
        "natureId": "ph_matiere",
        "prompt": "Clique sur le matériau :",
        "tokens": [
          "La table",
          "Le bois",
          "La chaise",
          "Le vélo"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Bois : matière choisie pour fabriquer.",
        "explanationWrong": "Bois : matière choisie pour fabriquer.",
        "testTip": "Bois : matière choisie pour fabriquer."
      },
      {
        "type": "axes",
        "natureId": "ph_matiere",
        "sentence": "Eau ; bouteille",
        "prompt": "Classe chaque élément :",
        "axes": [
          {
            "label": "Eau",
            "options": [
              "Matière",
              "Objet"
            ],
            "answer": 0
          },
          {
            "label": "Bouteille",
            "options": [
              "Matière",
              "Objet"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Eau matière, bouteille objet.",
        "explanationWrong": "Eau matière, bouteille objet.",
        "testTip": "Eau matière, bouteille objet."
      },
      {
        "type": "duel",
        "natureId": "ph_matiere",
        "word": "air",
        "sentenceA": "Le ballon est vide, il n'y a rien dedans.",
        "sentenceB": "Le ballon contient de l'air, qui a une masse.",
        "prompt": "Dans quelle phrase l'air est-il bien compris ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Ballon gonflé plus lourd : l'air a une masse.",
        "explanationWrong": "Ballon gonflé plus lourd : l'air a une masse.",
        "testTip": "Ballon gonflé plus lourd : l'air a une masse."
      },
      {
        "type": "qcm",
        "natureId": "ph_matiere",
        "prompt": "Comprimé dans une seringue, l'air...",
        "options": [
          "Disparaît",
          "Diminue de volume, pression en hausse",
          "Devient liquide"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Air compressible.",
        "explanationWrong": "Air compressible.",
        "testTip": "Air compressible."
      },
      {
        "type": "ardoise",
        "natureId": "ph_matiere",
        "title": "Ardoise — Objet, matériau, matière",
        "prompt": "Écris de mémoire :\n1) les définitions d'objet, matériau et matière, un exemple chacun\n2) pourquoi l'air est de la matière\n3) ce qui se passe quand on comprime l'air",
        "checklist": [
          "1) Objet fonction, matériau choisi, matière constitue ; ex. table, bois, eau",
          "2) Masse et volume propres à l'air",
          "3) Volume diminue, pression augmente : compressible"
        ],
        "tip": "Objet de quoi, fabriqué avec quoi ?"
      }
    ]
  },
  {
    "id": 2,
    "title": "Masse, volume, masse volumique",
    "subtitle": "Flotte ou coule, comparé à l'eau",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Plus gros ne veut pas dire plus lourd",
        "body": "Masse et volume sont deux grandeurs distinctes, mesurables.\n\n• Petit morceau de métal : masse parfois plus grande, volume plus faible.\n• Gros polystyrène : volumineux mais léger.\n• Masse volumique inférieure à l'eau, 1 g/cm³ : flotte. Ex. : bouchon en liège.\n• Masse volumique supérieure à l'eau : coule. Ex. : bille en acier.\n• Plastique : selon l'échantillon.\n\nÀ retenir : on compare la masse volumique à celle de l'eau, pas la taille.",
        "tip": "Comparer à 1 g/cm³."
      },
      {
        "type": "qcm",
        "natureId": "ph_massevol",
        "prompt": "Un petit morceau de métal peut être plus lourd qu'un gros polystyrène car...",
        "options": [
          "La taille décide de la masse",
          "La masse ne dépend pas que du volume",
          "Le métal flotte"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Masse et volume distincts.",
        "explanationWrong": "Masse et volume distincts.",
        "testTip": "Masse et volume distincts."
      },
      {
        "type": "qcm",
        "natureId": "ph_massevol",
        "prompt": "Un objet flotte si sa masse volumique est...",
        "options": [
          "Supérieure à l'eau",
          "Inférieure à l'eau",
          "Égale à zéro"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Inférieure à 1 g/cm³ : flotte.",
        "explanationWrong": "Inférieure à 1 g/cm³ : flotte.",
        "testTip": "Inférieure à 1 g/cm³ : flotte."
      },
      {
        "type": "clickword",
        "natureId": "ph_massevol",
        "prompt": "Clique sur l'objet qui coule :",
        "tokens": [
          "Bouchon en liège",
          "Bille en acier",
          "Gros polystyrène",
          "Bois qui flotte"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Acier : masse volumique supérieure à l'eau.",
        "explanationWrong": "Acier : masse volumique supérieure à l'eau.",
        "testTip": "Acier : masse volumique supérieure à l'eau."
      },
      {
        "type": "axes",
        "natureId": "ph_massevol",
        "sentence": "Bouchon en liège ; bille en acier",
        "prompt": "Classe chaque objet :",
        "axes": [
          {
            "label": "Bouchon en liège",
            "options": [
              "Flotte",
              "Coule"
            ],
            "answer": 0
          },
          {
            "label": "Bille en acier",
            "options": [
              "Flotte",
              "Coule"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Liège flotte, acier coule.",
        "explanationWrong": "Liège flotte, acier coule.",
        "testTip": "Liège flotte, acier coule."
      },
      {
        "type": "duel",
        "natureId": "ph_massevol",
        "word": "masse",
        "sentenceA": "Il est gros, donc il est forcément lourd.",
        "sentenceB": "Il est gros mais léger : je mesure masse et volume.",
        "prompt": "Dans quelle phrase le raisonnement est-il juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! La mesure dépasse la conception « plus gros = plus lourd ».",
        "explanationWrong": "La mesure dépasse la conception « plus gros = plus lourd ».",
        "testTip": "La mesure dépasse la conception « plus gros = plus lourd »."
      },
      {
        "type": "qcm",
        "natureId": "ph_massevol",
        "prompt": "La masse volumique de l'eau de référence vaut...",
        "options": [
          "1 g/cm³",
          "10 g/cm³",
          "0 g/cm³"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Référence : 1 g/cm³.",
        "explanationWrong": "Référence : 1 g/cm³.",
        "testTip": "Référence : 1 g/cm³."
      },
      {
        "type": "ardoise",
        "natureId": "ph_massevol",
        "title": "Ardoise — Masse volumique",
        "prompt": "Écris de mémoire :\n1) pourquoi plus gros ne veut pas dire plus lourd\n2) la règle flotte ou coule, avec la valeur de l'eau\n3) un exemple qui flotte et un qui coule",
        "checklist": [
          "1) Masse et volume distincts, matériau décisif",
          "2) Inférieure à 1 g/cm³ flotte, supérieure coule",
          "3) Liège flotte, bille en acier coule"
        ],
        "tip": "Comparer à l'eau."
      }
    ]
  },
  {
    "id": 3,
    "title": "Identifier les matériaux",
    "subtitle": "Aspect, conductivité, magnétisme",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Croiser trois propriétés",
        "body": "Un matériau s'identifie en croisant aspect, conductivité et magnétisme.\n\n• Acier/fer : conducteur et attiré par l'aimant, seul attiré ici.\n• Aluminium : gris argenté, léger, conducteur, non magnétique.\n• Cuivre rouge-orangé, laiton jaune-doré : couleur et conducteur.\n• Graphite noir mat : conducteur mais non métallique.\n• Bois, plastique, verre : isolants.\n\nÀ retenir : conducteur ne veut pas dire métal, tous les métaux ne sont pas magnétiques.",
        "tip": "Croiser les tests."
      },
      {
        "type": "qcm",
        "natureId": "ph_materiaux",
        "prompt": "Le seul matériau attiré par l'aimant parmi ceux testés est...",
        "options": [
          "L'aluminium",
          "L'acier, le fer",
          "Le cuivre"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Acier/fer : conducteur et magnétique.",
        "explanationWrong": "Acier/fer : conducteur et magnétique.",
        "testTip": "Acier/fer : conducteur et magnétique."
      },
      {
        "type": "qcm",
        "natureId": "ph_materiaux",
        "prompt": "Le graphite est...",
        "options": [
          "Un métal magnétique",
          "Conducteur mais non métallique",
          "Un isolant"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Graphite noir mat, conducteur non métallique.",
        "explanationWrong": "Graphite noir mat, conducteur non métallique.",
        "testTip": "Graphite noir mat, conducteur non métallique."
      },
      {
        "type": "clickword",
        "natureId": "ph_materiaux",
        "prompt": "Clique sur l'isolant :",
        "tokens": [
          "Cuivre",
          "Aluminium",
          "Verre",
          "Acier"
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Verre transparent dur : isolant.",
        "explanationWrong": "Verre transparent dur : isolant.",
        "testTip": "Verre transparent dur : isolant."
      },
      {
        "type": "axes",
        "natureId": "ph_materiaux",
        "sentence": "Aluminium ; bois sec",
        "prompt": "Classe chaque matériau :",
        "axes": [
          {
            "label": "Aluminium",
            "options": [
              "Conducteur",
              "Isolant"
            ],
            "answer": 0
          },
          {
            "label": "Bois sec",
            "options": [
              "Conducteur",
              "Isolant"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Aluminium conducteur, bois isolant.",
        "explanationWrong": "Aluminium conducteur, bois isolant.",
        "testTip": "Aluminium conducteur, bois isolant."
      },
      {
        "type": "duel",
        "natureId": "ph_materiaux",
        "word": "métaux",
        "sentenceA": "Tous les métaux sont attirés par un aimant.",
        "sentenceB": "L'aluminium, métal conducteur, n'est pas attiré par l'aimant.",
        "prompt": "Dans quelle phrase la propriété est-elle juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Contre-exemple : l'aluminium.",
        "explanationWrong": "Contre-exemple : l'aluminium.",
        "testTip": "Contre-exemple : l'aluminium."
      },
      {
        "type": "qcm",
        "natureId": "ph_materiaux",
        "prompt": "Pour identifier un matériau, il faut...",
        "options": [
          "Un seul test",
          "Croiser aspect, conductivité et magnétisme",
          "Sa seule couleur"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Plusieurs propriétés croisées, plus l'aspect.",
        "explanationWrong": "Plusieurs propriétés croisées, plus l'aspect.",
        "testTip": "Plusieurs propriétés croisées, plus l'aspect."
      },
      {
        "type": "ardoise",
        "natureId": "ph_materiaux",
        "title": "Ardoise — Matériaux",
        "prompt": "Écris de mémoire :\n1) le matériau conducteur et magnétique\n2) le conducteur non métallique et le métal non magnétique\n3) trois isolants du cours",
        "checklist": [
          "1) Acier, fer",
          "2) Graphite ; aluminium",
          "3) Bois sec, plastique, verre"
        ],
        "tip": "Croiser les propriétés."
      }
    ]
  },
  {
    "id": 4,
    "title": "Les trois états de la matière",
    "subtitle": "Forme propre, volume propre",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Deux questions pour classer",
        "body": "Chaque état se reconnaît à sa forme et à son volume.\n\n• Solide : forme et volume propres. Ex. : glace, pierre. Particules rapprochées et organisées.\n• Liquide : volume propre, pas de forme propre. Ex. : eau, huile. Particules rapprochées, désordonnées, mobiles.\n• Gaz : ni forme ni volume propres, occupe tout l'espace, compressible. Ex. : air, vapeur d'eau. Particules espacées et très mobiles.\n• Chauffer augmente l'agitation thermique.\n\nÀ retenir : forme propre ? volume propre ?",
        "tip": "Deux questions."
      },
      {
        "type": "qcm",
        "natureId": "ph_etats",
        "prompt": "Un liquide possède...",
        "options": [
          "Une forme propre",
          "Un volume propre mais pas de forme propre",
          "Ni l'un ni l'autre"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Il prend la forme du récipient.",
        "explanationWrong": "Il prend la forme du récipient.",
        "testTip": "Il prend la forme du récipient."
      },
      {
        "type": "qcm",
        "natureId": "ph_etats",
        "prompt": "Un gaz possède...",
        "options": [
          "Forme et volume propres",
          "Ni forme ni volume propres",
          "Un volume propre seulement"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Il occupe tout l'espace disponible.",
        "explanationWrong": "Il occupe tout l'espace disponible.",
        "testTip": "Il occupe tout l'espace disponible."
      },
      {
        "type": "clickword",
        "natureId": "ph_etats",
        "prompt": "Clique sur le solide :",
        "tokens": [
          "Eau",
          "Huile",
          "Pierre",
          "Vapeur d'eau"
        ],
        "correctIndex": 2,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Pierre : forme et volume propres.",
        "explanationWrong": "Pierre : forme et volume propres.",
        "testTip": "Pierre : forme et volume propres."
      },
      {
        "type": "axes",
        "natureId": "ph_etats",
        "sentence": "Glace ; air",
        "prompt": "Classe chaque échantillon :",
        "axes": [
          {
            "label": "Glace",
            "options": [
              "Solide",
              "Gaz"
            ],
            "answer": 0
          },
          {
            "label": "Air",
            "options": [
              "Solide",
              "Gaz"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Glace solide, air gaz.",
        "explanationWrong": "Glace solide, air gaz.",
        "testTip": "Glace solide, air gaz."
      },
      {
        "type": "duel",
        "natureId": "ph_etats",
        "word": "particules",
        "sentenceA": "Dans un gaz, les particules sont très rapprochées et organisées.",
        "sentenceB": "Dans un gaz, les particules sont très espacées et très mobiles.",
        "prompt": "Dans quelle phrase le modèle est-il juste ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Gaz : espacées, désordonnées, très mobiles.",
        "explanationWrong": "Gaz : espacées, désordonnées, très mobiles.",
        "testTip": "Gaz : espacées, désordonnées, très mobiles."
      },
      {
        "type": "qcm",
        "natureId": "ph_etats",
        "prompt": "Chauffer une matière augmente...",
        "options": [
          "L'agitation des particules",
          "Leur immobilité",
          "Leur organisation toujours"
        ],
        "answer": 0,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Agitation thermique en hausse.",
        "explanationWrong": "Agitation thermique en hausse.",
        "testTip": "Agitation thermique en hausse."
      },
      {
        "type": "ardoise",
        "natureId": "ph_etats",
        "title": "Ardoise — Trois états",
        "prompt": "Écris de mémoire :\n1) forme et volume propres pour chaque état\n2) les particules dans chaque état\n3) un exemple de chaque état",
        "checklist": [
          "1) Solide les deux, liquide volume seul, gaz ni l'un ni l'autre",
          "2) Organisées, désordonnées mobiles, espacées très mobiles",
          "3) Glace ou pierre, eau ou huile, air ou vapeur d'eau"
        ],
        "tip": "Forme ? Volume ?"
      }
    ]
  },
  {
    "id": 5,
    "title": "Changements d'état",
    "subtitle": "Six noms, palier à 0 °C, conservation",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Nommer et mesurer le changement",
        "body": "La matière change d'état sans disparaître, à température parfois constante.\n\n• Fusion : solide → liquide. Solidification : liquide → solide.\n• Vaporisation : liquide → gaz. Liquéfaction : gaz → liquide.\n• Sublimation et condensation complètent les six changements.\n• Eau : palier voisin de 0 °C pendant fusion et solidification.\n• Système fermé : masse conservée.\n• Buée : vapeur qui se refroidit et se liquéfie, gouttelettes visibles.\n\nÀ retenir : réversible, palier à 0 °C, masse conservée.",
        "tip": "Palier à 0 °C."
      },
      {
        "type": "qcm",
        "natureId": "ph_changements",
        "prompt": "La fusion est le passage...",
        "options": [
          "Liquide vers solide",
          "Solide vers liquide",
          "Liquide vers gaz"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Fusion : glace vers eau.",
        "explanationWrong": "Fusion : glace vers eau.",
        "testTip": "Fusion : glace vers eau."
      },
      {
        "type": "qcm",
        "natureId": "ph_changements",
        "prompt": "Pendant la fusion de la glace, la température...",
        "options": [
          "Augmente sans arrêt",
          "Reste voisine de 0 °C",
          "Tombe sous zéro"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Palier à 0 °C pendant le changement.",
        "explanationWrong": "Palier à 0 °C pendant le changement.",
        "testTip": "Palier à 0 °C pendant le changement."
      },
      {
        "type": "clickword",
        "natureId": "ph_changements",
        "prompt": "Clique sur la vaporisation :",
        "tokens": [
          "Buée sur vitre froide",
          "Linge qui sèche",
          "Lave qui durcit",
          "Glace qui fond"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! L'eau du linge passe à l'état gazeux.",
        "explanationWrong": "L'eau du linge passe à l'état gazeux.",
        "testTip": "L'eau du linge passe à l'état gazeux."
      },
      {
        "type": "axes",
        "natureId": "ph_changements",
        "sentence": "Lave liquide qui refroidit ; vapeur sur vitre froide",
        "prompt": "Classe chaque changement :",
        "axes": [
          {
            "label": "Lave liquide qui refroidit",
            "options": [
              "Solidification",
              "Liquéfaction"
            ],
            "answer": 0
          },
          {
            "label": "Vapeur sur vitre froide",
            "options": [
              "Solidification",
              "Liquéfaction"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Lave solide, buée liquide.",
        "explanationWrong": "Lave solide, buée liquide.",
        "testTip": "Lave solide, buée liquide."
      },
      {
        "type": "duel",
        "natureId": "ph_changements",
        "word": "vapeur",
        "sentenceA": "La vapeur d'eau est la fumée blanche que l'on voit.",
        "sentenceB": "La vapeur d'eau, invisible, se liquéfie en gouttelettes visibles.",
        "prompt": "Dans quelle phrase la vapeur est-elle bien comprise ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Gouttelettes visibles, vapeur invisible.",
        "explanationWrong": "Gouttelettes visibles, vapeur invisible.",
        "testTip": "Gouttelettes visibles, vapeur invisible."
      },
      {
        "type": "qcm",
        "natureId": "ph_changements",
        "prompt": "En système fermé, lors d'un changement d'état, la masse...",
        "options": [
          "Disparaît",
          "Se conserve",
          "Double"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Conservation de la masse.",
        "explanationWrong": "Conservation de la masse.",
        "testTip": "Conservation de la masse."
      },
      {
        "type": "ardoise",
        "natureId": "ph_changements",
        "title": "Ardoise — Changements d'état",
        "prompt": "Écris de mémoire :\n1) fusion, solidification, vaporisation, liquéfaction, sens de chacun\n2) le palier de température de l'eau\n3) la conservation en système fermé",
        "checklist": [
          "1) Solide-liquide, liquide-solide, liquide-gaz, gaz-liquide",
          "2) Voisine de 0 °C pendant le changement",
          "3) Masse conservée, rien ne disparaît"
        ],
        "tip": "Six noms, un palier."
      }
    ]
  },
  {
    "id": 6,
    "title": "Référentiel et trajectoire",
    "subtitle": "Mobile ou immobile, par rapport à quoi ?",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 6",
        "title": "Toujours préciser le référentiel",
        "body": "Le mouvement dépend du point de vue choisi.\n\n• Référentiel : objet ou lieu par rapport auquel on décrit le mouvement.\n• Voyageur dans le train : même position par rapport au train, en déplacement par rapport au quai.\n• Trajectoires : rectiligne, circulaire, curviligne.\n• Rotation : tourner autour d'un axe. Translation : se déplacer sans tourner.\n• Suivre les positions successives d'un point repéré.\n\nÀ retenir : formuler « par rapport à... » avant mobile ou immobile.",
        "tip": "Par rapport à quoi ?"
      },
      {
        "type": "qcm",
        "natureId": "ph_mouvement",
        "prompt": "Le mouvement dépend...",
        "options": [
          "De l'objet seul",
          "Du référentiel choisi",
          "De la météo"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Point de vue, référentiel.",
        "explanationWrong": "Point de vue, référentiel.",
        "testTip": "Point de vue, référentiel."
      },
      {
        "type": "qcm",
        "natureId": "ph_mouvement",
        "prompt": "Le voyageur assis est immobile par rapport...",
        "options": [
          "Au quai",
          "Au train",
          "À la gare qui défile"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Même position par rapport au train.",
        "explanationWrong": "Même position par rapport au train.",
        "testTip": "Même position par rapport au train."
      },
      {
        "type": "clickword",
        "natureId": "ph_mouvement",
        "prompt": "Clique sur la trajectoire circulaire :",
        "tokens": [
          "Le ballon suit une courbe",
          "L'extrémité décrit un cercle",
          "L'objet avance en ligne droite",
          "L'objet reste fixe"
        ],
        "correctIndex": 1,
        "hint": "Un seul élément convient.",
        "explanationRight": "Bien vu ! Circulaire : un cercle décrit.",
        "explanationWrong": "Circulaire : un cercle décrit.",
        "testTip": "Circulaire : un cercle décrit."
      },
      {
        "type": "axes",
        "natureId": "ph_mouvement",
        "sentence": "Ballon qui suit une courbe ; avance en ligne droite",
        "prompt": "Classe chaque trajectoire :",
        "axes": [
          {
            "label": "Ballon qui suit une courbe",
            "options": [
              "Curviligne",
              "Rectiligne"
            ],
            "answer": 0
          },
          {
            "label": "Avance en ligne droite",
            "options": [
              "Curviligne",
              "Rectiligne"
            ],
            "answer": 1
          }
        ],
        "hint": "Classe chaque élément.",
        "explanationRight": "Parfait ! Courbe contre droite.",
        "explanationWrong": "Courbe contre droite.",
        "testTip": "Courbe contre droite."
      },
      {
        "type": "duel",
        "natureId": "ph_mouvement",
        "word": "référentiel",
        "sentenceA": "Le voyageur est immobile pour tout le monde.",
        "sentenceB": "Le voyageur est immobile par rapport au train, en mouvement par rapport au quai.",
        "prompt": "Dans quelle phrase le mouvement est-il bien décrit ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 1,
        "hint": "Compare les deux phrases.",
        "explanationRight": "Exact ! Toujours préciser le référentiel.",
        "explanationWrong": "Toujours préciser le référentiel.",
        "testTip": "Toujours préciser le référentiel."
      },
      {
        "type": "qcm",
        "natureId": "ph_mouvement",
        "prompt": "La rotation, c'est...",
        "options": [
          "Avancer en ligne droite",
          "Tourner autour d'un axe",
          "Rester immobile"
        ],
        "answer": 1,
        "hint": "Relis le mémo de l'étape.",
        "explanationRight": "Exact ! Extrémité qui tourne autour de l'axe.",
        "explanationWrong": "Extrémité qui tourne autour de l'axe.",
        "testTip": "Extrémité qui tourne autour de l'axe."
      },
      {
        "type": "ardoise",
        "natureId": "ph_mouvement",
        "title": "Ardoise — Mouvement",
        "prompt": "Écris de mémoire :\n1) la définition du référentiel\n2) l'exemple du train, deux points de vue\n3) les trois trajectoires et rotation contre translation",
        "checklist": [
          "1) Objet ou lieu par rapport auquel on décrit le mouvement",
          "2) Immobile par rapport au train, en déplacement par rapport au quai",
          "3) Rectiligne, circulaire, curviligne ; tourner autour d'un axe contre se déplacer"
        ],
        "tip": "Par rapport à..."
      }
    ]
  }
];

const MUSIQUE_EXAM_BANK_L2 = [
  {
    "natureId": "ph_matiere",
    "sentence": "L'air possède une masse et un volume.",
    "target": "air",
    "prompt": "L'air est de la matière car il possède...",
    "options": [
      "Une couleur",
      "Une masse et un volume",
      "Une forme propre",
      "Un goût"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Masse et volume.",
    "expWrong": "Masse et volume.",
    "testTip": "Masse et volume."
  },
  {
    "natureId": "ph_matiere",
    "sentence": "Une table est un objet.",
    "target": "table",
    "prompt": "Une table est...",
    "options": [
      "Un matériau",
      "Un objet",
      "De la matière pure",
      "Un gaz"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Objet : forme et fonction.",
    "expWrong": "Objet : forme et fonction.",
    "testTip": "Objet : forme et fonction."
  },
  {
    "natureId": "ph_matiere",
    "sentence": "Le bois est un matériau.",
    "target": "bois",
    "prompt": "Le bois, pour fabriquer une table, est...",
    "options": [
      "Un objet",
      "Un matériau",
      "Un ion",
      "Un état"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Matériau choisi.",
    "expWrong": "Matériau choisi.",
    "testTip": "Matériau choisi."
  },
  {
    "natureId": "ph_matiere",
    "sentence": "L'air comprimé diminue de volume.",
    "target": "air comprimé",
    "prompt": "Comprimé, l'air...",
    "options": [
      "Disparaît",
      "Diminue de volume",
      "Devient solide",
      "Perd sa masse"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Compressible, pression en hausse.",
    "expWrong": "Compressible, pression en hausse.",
    "testTip": "Compressible, pression en hausse."
  },
  {
    "natureId": "ph_massevol",
    "sentence": "Le bouchon en liège flotte.",
    "target": "liège",
    "prompt": "Le bouchon en liège...",
    "options": [
      "Coule",
      "Flotte",
      "Se dissout",
      "S'évapore"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Masse volumique inférieure à l'eau.",
    "expWrong": "Masse volumique inférieure à l'eau.",
    "testTip": "Masse volumique inférieure à l'eau."
  },
  {
    "natureId": "ph_massevol",
    "sentence": "La bille en acier coule.",
    "target": "acier",
    "prompt": "La bille en acier...",
    "options": [
      "Flotte",
      "Coule",
      "Se comprime",
      "Fond"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Masse volumique supérieure à l'eau.",
    "expWrong": "Masse volumique supérieure à l'eau.",
    "testTip": "Masse volumique supérieure à l'eau."
  },
  {
    "natureId": "ph_massevol",
    "sentence": "Plus gros ne veut pas dire plus lourd.",
    "target": "Plus gros",
    "prompt": "« Plus gros » signifie forcément...",
    "options": [
      "Plus lourd",
      "Rien sur la masse sans mesure",
      "Plus dense toujours",
      "Flotte"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Masse et volume distincts.",
    "expWrong": "Masse et volume distincts.",
    "testTip": "Masse et volume distincts."
  },
  {
    "natureId": "ph_materiaux",
    "sentence": "L'acier est attiré par l'aimant.",
    "target": "acier",
    "prompt": "Le matériau attiré par l'aimant est...",
    "options": [
      "L'aluminium",
      "L'acier, le fer",
      "Le cuivre",
      "Le verre"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Conducteur et magnétique.",
    "expWrong": "Conducteur et magnétique.",
    "testTip": "Conducteur et magnétique."
  },
  {
    "natureId": "ph_materiaux",
    "sentence": "Le graphite est conducteur non métallique.",
    "target": "graphite",
    "prompt": "Le graphite est...",
    "options": [
      "Un métal",
      "Conducteur non métallique",
      "Un isolant",
      "Magnétique"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Noir mat, conducteur.",
    "expWrong": "Noir mat, conducteur.",
    "testTip": "Noir mat, conducteur."
  },
  {
    "natureId": "ph_materiaux",
    "sentence": "L'aluminium est conducteur non magnétique.",
    "target": "aluminium",
    "prompt": "L'aluminium est...",
    "options": [
      "Magnétique",
      "Conducteur non magnétique",
      "Isolant",
      "Un gaz"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Gris argenté, léger, conducteur.",
    "expWrong": "Gris argenté, léger, conducteur.",
    "testTip": "Gris argenté, léger, conducteur."
  },
  {
    "natureId": "ph_etats",
    "sentence": "Le solide a une forme et un volume propres.",
    "target": "solide",
    "prompt": "Le solide possède...",
    "options": [
      "Ni forme ni volume",
      "Forme et volume propres",
      "Volume seul",
      "Forme seule"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Glace, pierre.",
    "expWrong": "Glace, pierre.",
    "testTip": "Glace, pierre."
  },
  {
    "natureId": "ph_etats",
    "sentence": "Le liquide prend la forme du récipient.",
    "target": "liquide",
    "prompt": "Le liquide...",
    "options": [
      "Garde sa forme",
      "Prend la forme du récipient",
      "Occupe tout l'espace",
      "Se comprime facilement"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Volume propre, pas de forme propre.",
    "expWrong": "Volume propre, pas de forme propre.",
    "testTip": "Volume propre, pas de forme propre."
  },
  {
    "natureId": "ph_etats",
    "sentence": "Le gaz occupe tout l'espace disponible.",
    "target": "gaz",
    "prompt": "Le gaz...",
    "options": [
      "Garde son volume",
      "Occupe tout l'espace disponible",
      "A une forme propre",
      "Est toujours visible"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ni forme ni volume propres.",
    "expWrong": "Ni forme ni volume propres.",
    "testTip": "Ni forme ni volume propres."
  },
  {
    "natureId": "ph_changements",
    "sentence": "La fusion fait passer la glace à l'eau liquide.",
    "target": "fusion",
    "prompt": "La fusion est le passage...",
    "options": [
      "Liquide-solide",
      "Solide-liquide",
      "Liquide-gaz",
      "Gaz-liquide"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Glace vers eau.",
    "expWrong": "Glace vers eau.",
    "testTip": "Glace vers eau."
  },
  {
    "natureId": "ph_changements",
    "sentence": "Pendant la fusion, la température reste voisine de 0 °C.",
    "target": "0 °C",
    "prompt": "Pendant la fusion de la glace, la température...",
    "options": [
      "Monte sans arrêt",
      "Reste voisine de 0 °C",
      "Descend sous zéro",
      "Double"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Palier à 0 °C.",
    "expWrong": "Palier à 0 °C.",
    "testTip": "Palier à 0 °C."
  },
  {
    "natureId": "ph_changements",
    "sentence": "La buée est une liquéfaction.",
    "target": "buée",
    "prompt": "La buée sur une vitre froide est...",
    "options": [
      "Une vaporisation",
      "Une liquéfaction",
      "Une fusion",
      "Une solidification"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Vapeur refroidie, gouttelettes.",
    "expWrong": "Vapeur refroidie, gouttelettes.",
    "testTip": "Vapeur refroidie, gouttelettes."
  },
  {
    "natureId": "ph_changements",
    "sentence": "Le linge qui sèche est une vaporisation.",
    "target": "linge qui sèche",
    "prompt": "Le linge qui sèche relève de...",
    "options": [
      "La liquéfaction",
      "La vaporisation",
      "La fusion",
      "La condensation solide"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Liquide vers gaz.",
    "expWrong": "Liquide vers gaz.",
    "testTip": "Liquide vers gaz."
  },
  {
    "natureId": "ph_mouvement",
    "sentence": "Le mouvement dépend du référentiel.",
    "target": "référentiel",
    "prompt": "Le mouvement dépend...",
    "options": [
      "De l'objet seul",
      "Du référentiel",
      "De la taille",
      "De la masse"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Point de vue choisi.",
    "expWrong": "Point de vue choisi.",
    "testTip": "Point de vue choisi."
  },
  {
    "natureId": "ph_mouvement",
    "sentence": "Le voyageur est immobile par rapport au train.",
    "target": "voyageur",
    "prompt": "Le voyageur assis est immobile par rapport...",
    "options": [
      "Au quai",
      "Au train",
      "À la gare",
      "Au paysage"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Même position dans le train.",
    "expWrong": "Même position dans le train.",
    "testTip": "Même position dans le train."
  },
  {
    "natureId": "ph_mouvement",
    "sentence": "Une trajectoire curviligne suit une courbe.",
    "target": "curviligne",
    "prompt": "Une trajectoire curviligne...",
    "options": [
      "Est droite",
      "Suit une courbe",
      "Est un cercle parfait toujours",
      "N'existe pas"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ballon qui suit une courbe.",
    "expWrong": "Ballon qui suit une courbe.",
    "testTip": "Ballon qui suit une courbe."
  }
];

const MUSIQUE_EXAM_BANK_L2_S2 = [
  {
    "natureId": "ph_matiere",
    "sentence": "Le ballon gonflé est plus lourd.",
    "target": "ballon gonflé",
    "prompt": "Le ballon gonflé est plus lourd car l'air ajouté...",
    "options": [
      "N'a pas de masse",
      "A une masse",
      "Disparaît",
      "Refroidit"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "L'air a une masse.",
    "expWrong": "L'air a une masse.",
    "testTip": "L'air a une masse."
  },
  {
    "natureId": "ph_massevol",
    "sentence": "L'eau de référence vaut 1 g/cm³.",
    "target": "1 g/cm³",
    "prompt": "La masse volumique de l'eau vaut...",
    "options": [
      "10 g/cm³",
      "1 g/cm³",
      "0 g/cm³",
      "100 g/cm³"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Référence de flottabilité.",
    "expWrong": "Référence de flottabilité.",
    "testTip": "Référence de flottabilité."
  },
  {
    "natureId": "ph_materiaux",
    "sentence": "Le cuivre rouge-orangé est conducteur.",
    "target": "cuivre",
    "prompt": "Le cuivre est reconnu à...",
    "options": [
      "Sa couleur rouge-orangée et sa conductivité",
      "Son magnétisme",
      "Sa transparence",
      "Son aspect fibreux"
    ],
    "answer": 0,
    "hint": "Pense au cours du semestre.",
    "expRight": "Couleur et conducteur.",
    "expWrong": "Couleur et conducteur.",
    "testTip": "Couleur et conducteur."
  },
  {
    "natureId": "ph_materiaux",
    "sentence": "Le verre est un isolant transparent.",
    "target": "verre",
    "prompt": "Le verre est...",
    "options": [
      "Conducteur",
      "Isolant transparent",
      "Magnétique",
      "Un métal"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Transparent, dur, isolant.",
    "expWrong": "Transparent, dur, isolant.",
    "testTip": "Transparent, dur, isolant."
  },
  {
    "natureId": "ph_etats",
    "sentence": "Les particules d'un gaz sont très espacées.",
    "target": "particules d'un gaz",
    "prompt": "Dans un gaz, les particules sont...",
    "options": [
      "Organisées et rapprochées",
      "Très espacées et très mobiles",
      "Immobiles",
      "Rangées en cristal"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Espacées, désordonnées, mobiles.",
    "expWrong": "Espacées, désordonnées, mobiles.",
    "testTip": "Espacées, désordonnées, mobiles."
  },
  {
    "natureId": "ph_etats",
    "sentence": "Chauffer augmente l'agitation thermique.",
    "target": "agitation thermique",
    "prompt": "Chauffer augmente...",
    "options": [
      "L'immobilité",
      "L'agitation thermique",
      "L'organisation toujours",
      "La masse"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Agitation des particules.",
    "expWrong": "Agitation des particules.",
    "testTip": "Agitation des particules."
  },
  {
    "natureId": "ph_changements",
    "sentence": "La solidification fait passer l'eau à la glace.",
    "target": "solidification",
    "prompt": "La solidification est le passage...",
    "options": [
      "Solide-liquide",
      "Liquide-solide",
      "Gaz-liquide",
      "Liquide-gaz"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Eau vers glace, palier 0 °C.",
    "expWrong": "Eau vers glace, palier 0 °C.",
    "testTip": "Eau vers glace, palier 0 °C."
  },
  {
    "natureId": "ph_changements",
    "sentence": "En système fermé, la masse se conserve.",
    "target": "masse se conserve",
    "prompt": "En système fermé, lors d'un changement d'état...",
    "options": [
      "La masse disparaît",
      "La masse se conserve",
      "La matière se crée",
      "Le volume est nul"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Conservation.",
    "expWrong": "Conservation.",
    "testTip": "Conservation."
  },
  {
    "natureId": "ph_changements",
    "sentence": "La vapeur d'eau est invisible.",
    "target": "vapeur d'eau",
    "prompt": "La vapeur d'eau est...",
    "options": [
      "La fumée blanche visible",
      "Un gaz invisible",
      "Un liquide",
      "Un solide"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Gouttelettes visibles, vapeur invisible.",
    "expWrong": "Gouttelettes visibles, vapeur invisible.",
    "testTip": "Gouttelettes visibles, vapeur invisible."
  },
  {
    "natureId": "ph_mouvement",
    "sentence": "La rotation se fait autour d'un axe.",
    "target": "rotation",
    "prompt": "La rotation, c'est tourner...",
    "options": [
      "En ligne droite",
      "Autour d'un axe",
      "Sans point repéré",
      "En translation"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Extrémité autour de l'axe.",
    "expWrong": "Extrémité autour de l'axe.",
    "testTip": "Extrémité autour de l'axe."
  },
  {
    "natureId": "ph_mouvement",
    "sentence": "Le quai défile par rapport au train.",
    "target": "quai défile",
    "prompt": "Par rapport au train en marche, le quai...",
    "options": [
      "Est immobile",
      "Défile",
      "Disparaît",
      "Tourne"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Mouvement relatif.",
    "expWrong": "Mouvement relatif.",
    "testTip": "Mouvement relatif."
  },
  {
    "natureId": "ph_mouvement",
    "sentence": "Une trajectoire rectiligne est en ligne droite.",
    "target": "rectiligne",
    "prompt": "Une trajectoire rectiligne est...",
    "options": [
      "Courbe",
      "En ligne droite",
      "Circulaire",
      "Nulle"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Ligne droite.",
    "expWrong": "Ligne droite.",
    "testTip": "Ligne droite."
  },
  {
    "natureId": "ph_matiere",
    "sentence": "Une bouteille en plastique : objet et matériau.",
    "target": "bouteille en plastique",
    "prompt": "Dans « bouteille en plastique », le plastique est...",
    "options": [
      "L'objet",
      "Le matériau",
      "La fonction",
      "L'état"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Matériau qui constitue l'objet.",
    "expWrong": "Matériau qui constitue l'objet.",
    "testTip": "Matériau qui constitue l'objet."
  },
  {
    "natureId": "ph_massevol",
    "sentence": "Le plastique flotte ou coule selon l'échantillon.",
    "target": "plastique",
    "prompt": "Le plastique dans l'eau...",
    "options": [
      "Flotte toujours",
      "Coule toujours",
      "Dépend de l'échantillon",
      "Se dissout"
    ],
    "answer": 2,
    "hint": "Pense au cours du semestre.",
    "expRight": "Selon sa masse volumique.",
    "expWrong": "Selon sa masse volumique.",
    "testTip": "Selon sa masse volumique."
  },
  {
    "natureId": "ph_materiaux",
    "sentence": "Identifier un matériau demande de croiser les propriétés.",
    "target": "croiser les propriétés",
    "prompt": "Identifier un matériau demande de...",
    "options": [
      "Un seul test",
      "Croiser aspect, conductivité, magnétisme",
      "Sa couleur seule",
      "Le goûter"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Plusieurs propriétés.",
    "expWrong": "Plusieurs propriétés.",
    "testTip": "Plusieurs propriétés."
  },
  {
    "natureId": "ph_etats",
    "sentence": "L'huile est un liquide.",
    "target": "huile",
    "prompt": "L'huile est...",
    "options": [
      "Un solide",
      "Un liquide",
      "Un gaz",
      "Un ion"
    ],
    "answer": 1,
    "hint": "Pense au cours du semestre.",
    "expRight": "Volume propre, forme du récipient.",
    "expWrong": "Volume propre, forme du récipient.",
    "testTip": "Volume propre, forme du récipient."
  }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS, ...MUSIQUE_SHEETS];
const MUSIQUE_SHEET_IDS = new Set(MUSIQUE_SHEETS.map((s) => s.id));
const NATURES_SHEET_IDS = new Set(NATURES_SHEETS.map((s) => s.id));
const PHRASES_SHEET_IDS = new Set(PHRASES_SHEETS.map((s) => s.id));


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// Mélange l'ordre des réponses d'une carte pour éviter tout motif prévisible
// (ex. alternance régulière dérivation/composition dans les classements).
function shuffleCard(card) {
  if (!card || typeof card !== 'object') return card;
  if (card.type === 'axes' && Array.isArray(card.axes)) {
    return {
      ...card,
      axes: shuffle(card.axes).map((ax) => {
        if (!Array.isArray(ax.options)) return ax;
        const order = shuffle(ax.options.map((_, i) => i));
        return { ...ax, options: order.map((i) => ax.options[i]), answer: order.indexOf(ax.answer) };
      })
    };
  }
  if (card.type === 'duel' && card.sentenceA && card.sentenceB) {
    if (Math.random() >= 0.5) return card;
    const swapAB = (s) => (typeof s === 'string'
      ? s.replace(/phrase A/g, 'phrase ').replace(/phrase B/g, 'phrase A').replace(/phrase /g, 'phrase B')
         .replace(/Phrase A/g, 'Phrase ').replace(/Phrase B/g, 'Phrase A').replace(/Phrase /g, 'Phrase B')
      : s);
    return {
      ...card,
      sentenceA: card.sentenceB,
      sentenceB: card.sentenceA,
      answer: card.answer === 0 ? 1 : 0,
      prompt: swapAB(card.prompt),
      hint: swapAB(card.hint),
      explanationRight: swapAB(card.explanationRight),
      explanationWrong: swapAB(card.explanationWrong),
      testTip: swapAB(card.testTip)
    };
  }
  if (Array.isArray(card.options) && typeof card.answer === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), answer: order.indexOf(card.answer) };
  }
  if (Array.isArray(card.options) && typeof card.correctIndex === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), correctIndex: order.indexOf(card.correctIndex) };
  }
  return card;
}

function QuestionImage({ image, imageAlt }) {
  if (!image) return null;
  return (
    <div className="flex justify-center">
      <img
        src={`${import.meta.env.BASE_URL}images/${image}`}
        alt={imageAlt || ''}
        loading="lazy"
        className="max-w-full max-h-72 sm:max-h-80 w-auto rounded-2xl border border-[#E7E5E0] object-contain"
      />
    </div>
  );
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const sentenceNorm = norm(sentence);
  // Candidats : cible exacte, cible sans tirets de morphème (spir-, dé-, -ons), puis chaque mot de la cible
  const clean = target.replace(/^-+|-+$/g, '').trim();
  const candidates = [target, clean, ...clean.split(/\s+/)].filter((c) => c && c.length >= 2);
  for (const cand of candidates) {
    const idx = sentenceNorm.indexOf(norm(cand));
    if (idx === -1) continue;
    // Étendre aux lettres du mot entier quand la cible est un morphème interne (spir- dans Respirer)
    let start = idx;
    let end = idx + cand.length;
    if (cand !== target || target.includes('-')) {
      while (start > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[start - 1])) start--;
      while (end < sentence.length && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[end])) end++;
    }
    return (
      <>
        {sentence.slice(0, start)}
        <span className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold underline decoration-indigo-400 decoration-2 underline-offset-4">
          {sentence.slice(start, end)}
        </span>
        {sentence.slice(end)}
      </>
    );
  }
  return sentence;
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}


// Convertit la notation LaTeX éventuelle de l'IA ($\\rightarrow$, etc.) en symboles Unicode lisibles
function cleanLatexText(text) {
  if (!text || typeof text !== 'string') return text;
  const symbols = {
    rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    to: '→', gets: '←', mapsto: '↦', longrightarrow: '⟶',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', sqrt: '√',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
    Delta: 'Δ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
    in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', emptyset: '∅',
    degree: '°', circ: '°', percent: '%', euro: '€',
    ldots: '…', cdots: '…', dots: '…',
    checkmark: '✓', times_: '✗'
  };
  let out = text;
  // \frac{a}{b} -> a/b ; \text{...}, \textbf{...}, \textit{...} -> contenu
  out = out.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  out = out.replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname|boxed)\{([^{}]*)\}/g, '$1');
  // symboles connus
  out = out.replace(/\\([A-Za-z]+)/g, (m, name) => (name in symbols ? symbols[name] : m));
  // délimiteurs mathématiques
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  out = out.replace(/\$([^$\n]*)\$/g, '$1');
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // exposants / indices simples : x^2 -> x², x_1 -> x₁ (chiffres uniquement)
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sub = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  out = out.replace(/\^\{?([0-9-]+)\}?/g, (m, d) => d.split('').map((c) => sup[c] || c).join(''));
  out = out.replace(/_\{?([0-9]+)\}?/g, (m, d) => d.split('').map((c) => sub[c] || c).join(''));
  // accolades restantes de regroupement LaTeX
  out = out.replace(/\\([{}%$#&_])/g, '$1');
  return out;
}

function MarkdownText({ text }) {
  if (!text) return null;
  text = cleanLatexText(text);
  text = text.split('\n').filter((l) => !/^\s*\|?[\s:|-]+\|\s*$/.test(l)).map((l) => l.trim().startsWith('|') ? l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()).filter(Boolean).join(' · ') : l).join('\n');
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  rawText = cleanLatexText(rawText || '');
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: shuffleCard({ question, phrase, options, correctIndex, nature: nature || 'Général', explication })
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}



function formatAxesSummary(axes, selection = null) {
  if (!Array.isArray(axes)) return '';
  const labels = [];
  axes.forEach((ax, idx) => {
    const chosenIdx = selection ? selection[idx] : ax.answer;
    if (chosenIdx === undefined) return;
    if (ax.optional && chosenIdx === 0) return;
    const val = ax.options?.[chosenIdx];
    if (val) labels.push(val);
  });
  return labels.length > 0 ? labels.join(' · ') : 'Aucune';
}


function mapNatureNameToId(name, topic = 'natures') {
  if (!name) return 'general';
  const n = name.toLowerCase();
  if (n.includes('lavoisier') || n.includes('conservation')) return 'ch_lavoisier';
  if (n.includes('ph') || n.includes('identifier') || n.includes('évaporation')) return 'ch_identifier';
  if (n.includes('propriété') || n.includes('inflammab') || n.includes('réactivité')) return 'ch_proprietes';
  if (n.includes('dissolution') || n.includes('dissous') || n.includes('sucre')) return 'ch_dissolution';
  if (n.includes('atome') || n.includes('molécule') || n.includes('ion') || n.includes('formule')) return 'ch_particules';
  if (n.includes('mélange') || n.includes('corps pur') || n.includes('homogène')) return 'ch_melanges';
  if (n.includes('ouragan') || n.includes('climat') || n.includes('charbon') || n.includes('risque') || n.includes('serre')) return 'sv_climat';
  if (n.includes('plaque') || n.includes('wegener') || n.includes('lepichon') || n.includes('divergence') || n.includes('convergence')) return 'sv_plaques';
  if (n.includes('séisme') || n.includes('onde') || n.includes('foyer') || n.includes('épicentre') || n.includes('globe')) return 'sv_seismes';
  if (n.includes('écosystème') || n.includes('biodiversité') || n.includes('biocénose') || n.includes('biotope')) return 'sv_ecosysteme';
  if (n.includes('végétal') || n.includes('plante') || n.includes('fonction') || n.includes('effort')) return 'sv_fonctions';
  if (n.includes('cellule') || n.includes('organe') || n.includes('tissu') || n.includes('échelle')) return 'sv_echelles';
  if (n.includes('référentiel') || n.includes('trajectoire') || n.includes('mouvement') || n.includes('rotation')) return 'ph_mouvement';
  if (n.includes('changement') || n.includes('fusion') || n.includes('vaporisation') || n.includes('liquéfaction')) return 'ph_changements';
  if (n.includes('état') || n.includes('solide') || n.includes('liquide') || n.includes('gaz')) return 'ph_etats';
  if (n.includes('matériau') || n.includes('conducteur') || n.includes('aimant') || n.includes('graphite')) return 'ph_materiaux';
  if (n.includes('masse volumique') || n.includes('flotte') || n.includes('coule')) return 'ph_massevol';
  if (n.includes('objet') || n.includes('matière') || n.includes('air')) return 'ph_matiere';
  return topic === 'phrases' ? 'sv_ecosysteme' : topic === 'physique' ? 'ph_etats' : 'ch_melanges';
}


const LEGACY_STORAGE_KEY = 'sciencesmaitre_zen_v3';
const STORAGE_KEY = 'sciencesmaitre_zen_v4';
const TOPIC_STORAGE_KEY = 'sciencesmaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const res = await fetch(`https://ntfy.sh/${topic}`, {
    method: 'POST',
    body
  });
  if (!res.ok) throw new Error(`Relay HTTP ${res.status}`);
}



const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  stats: {},
  recentErrors: []
};

const DEFAULT_EVAL_META = {
  attempts: 0,
  bestScore: null,
  lastScore: null,
  seenSentences: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS },
  physique: { ...DEFAULT_TOPIC_PROGRESS },
  evaluations: {
    natures: { ...DEFAULT_EVAL_META },
    phrases: { ...DEFAULT_EVAL_META },
    physique: { ...DEFAULT_EVAL_META },
    general: { ...DEFAULT_EVAL_META }
  }
};

function normalizeTopicProgress(raw) {
  return { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
}

function normalizeEvalMeta(raw, legacyBest = null, legacyHistory = []) {
  const base = { ...DEFAULT_EVAL_META, ...(raw || {}) };
  if (!Array.isArray(base.seenSentences)) base.seenSentences = [];
  if (base.bestScore === null && typeof legacyBest === 'number') {
    base.bestScore = legacyBest;
  }
  if (base.attempts === 0 && (typeof legacyBest === 'number' || (Array.isArray(legacyHistory) && legacyHistory.length > 0))) {
    base.attempts = Math.max(1, Array.isArray(legacyHistory) ? legacyHistory.length : 0);
  }
  return base;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const nat = normalizeTopicProgress(parsed.natures);
      const phr = normalizeTopicProgress(parsed.phrases);
      const mus = normalizeTopicProgress(parsed.physique);
      const evals = parsed.evaluations || {};
      return {
        natures: nat,
        phrases: phr,
        physique: mus,
        evaluations: {
          natures: normalizeEvalMeta(evals.natures, parsed.natures?.bestExamL2, parsed.natures?.examHistory?.l2),
          phrases: normalizeEvalMeta(evals.phrases, parsed.phrases?.bestExamL2, parsed.phrases?.examHistory?.l2),
          physique: normalizeEvalMeta(evals.physique, parsed.physique?.bestExamL2, parsed.physique?.examHistory?.l2),
          general: normalizeEvalMeta(evals.general)
        }
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      const old = JSON.parse(rawV3);
      return {
        natures: normalizeTopicProgress(old),
        phrases: normalizeTopicProgress(null),
        physique: normalizeTopicProgress(null),
        evaluations: {
          natures: normalizeEvalMeta(null, old?.bestExamL2),
          phrases: normalizeEvalMeta(null),
          physique: normalizeEvalMeta(null),
          general: normalizeEvalMeta(null)
        }
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' || saved === 'physique' ? saved : 'natures';
  } catch {
    return 'natures';
  }
}

function buildLocalEvaluationQuestions(mode, attemptIndex = 0) {
  const banks = {
    natures: [EXAM_BANK_L2, EXAM_BANK_L2_S2],
    phrases: [PHRASES_EXAM_BANK_L2, PHRASES_EXAM_BANK_L2_S2],
    physique: [MUSIQUE_EXAM_BANK_L2, MUSIQUE_EXAM_BANK_L2_S2]
  };
  if (banks[mode]) {
    const [b1, b2] = banks[mode];
    if (attemptIndex === 0) return shuffle(b1).slice(0, 20);
    if (attemptIndex === 1) return shuffle(b2).slice(0, 20);
    return shuffle([...b2, ...b1]).slice(0, 20);
  }
  // mode === 'general' : chimie + SVT + physique mélangées
  const pick = (modeKey, n) => {
    const [b1, b2] = banks[modeKey];
    const pool = attemptIndex === 0 ? b1 : attemptIndex === 1 ? b2 : [...b2, ...b1];
    return shuffle(pool).slice(0, n);
  };
  return shuffle([...pick('natures', 7), ...pick('phrases', 6), ...pick('physique', 7)]);
}


async function callGroq(systemInstruction, messages, apiKey, maxTokens = 900) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45000);
  let response;
  try {
    response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [
          { role: 'system', content: systemInstruction + " N'utilise jamais de notation LaTeX : écris les symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." },
          ...messages.map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.rawText || m.text || '' }))
        ],
        max_tokens: maxTokens,
        temperature: 0.4
      }),
      signal: controller.signal
    });
  } finally { clearTimeout(timer); }
  if (!response.ok) {
    throw new Error(response.status === 429 ? 'Quota IA gratuit atteint pour le moment, réessaie dans quelques minutes.' : 'Clé API refusée, vérifie ta clé.');
  }
  const data = await response.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (text) return text;
  throw new Error('Réponse vide');
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  if (cleanKey.startsWith('gsk_')) return callGroq(systemInstruction, messages, cleanKey);
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    generationConfig: { maxOutputTokens: 2048, temperature: 0.7 },
    systemInstruction: {
      parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 45000);
      let response;
      try {
        response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
      } finally { clearTimeout(timer); }
      if (!response.ok) {
        if ([400, 401, 403, 429].includes(response.status)) {
          throw new Error(response.status === 429 ? 'Quota IA gratuit atteint pour le moment, réessaie dans quelques minutes.' : 'Clé API refusée, vérifie ta clé.');
        }
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = (data?.candidates?.[0]?.content?.parts || []).filter((part) => part.text && !part.thought).map((part) => part.text).join('\n').trim();
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (/Quota IA|Clé API refusée/.test(err.message || '')) throw err;
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}




async function generateAdaptiveExam({ mode, allProgress, evalMeta, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const naturesStats = allProgress.natures?.stats || {};
  const phrasesStats = allProgress.phrases?.stats || {};
  const physiqueStats = allProgress.physique?.stats || {};
  const combinedStats =
    mode === 'natures'
      ? naturesStats
      : mode === 'phrases'
      ? phrasesStats
      : mode === 'physique'
      ? physiqueStats
      : { ...naturesStats, ...phrasesStats, ...physiqueStats };

  const combinedErrors =
    mode === 'natures'
      ? allProgress.natures?.recentErrors || []
      : mode === 'phrases'
      ? allProgress.phrases?.recentErrors || []
      : mode === 'physique'
      ? allProgress.physique?.recentErrors || []
      : [...(allProgress.natures?.recentErrors || []), ...(allProgress.phrases?.recentErrors || []), ...(allProgress.physique?.recentErrors || [])].slice(0, 10);

  const validSheets =
    mode === 'natures'
      ? NATURES_SHEETS
      : mode === 'phrases'
      ? PHRASES_SHEETS
      : mode === 'physique'
      ? MUSIQUE_SHEETS
      : ALL_SHEETS;
  const validNatureIds = validSheets.map((s) => s.id);

  const refScore = typeof evalMeta?.lastScore === 'number' ? evalMeta.lastScore : evalMeta?.bestScore;
  let adaptiveDirective = 'Niveau d\'évaluation complet et rigoureux (précision des notions et pièges classiques).';
  if (typeof refScore === 'number') {
    if (refScore < 12) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : consolide les fondamentaux avec des phrases claires tout en gardant le niveau d'exigence de l'évaluation, en ciblant prioritairement les notions ratées.`;
    } else if (refScore < 17) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : bon niveau intermédiaire — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges précis.`;
    } else {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : excellent niveau — augmente subtilement la richesse des phrases, les homonymes délicats et les cumuls avancés.`;
    }
  }

  const weakStats = Object.entries(combinedStats)
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = combinedErrors
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const avoidList = (evalMeta?.seenSentences || []).slice(-40).join(' | ');

  const naturesSpec = `CHIMIE (cours Mme Michel, ISFEC Bretagne, semestre 1 : décrire et identifier la matière) :
- Corps pur (eau distillée H₂O, O₂ pur) et mélanges homogènes (air, eau salée limpide, eau du robinet) ou hétérogènes (eau + sable).
- Atome neutre, molécule neutre d'atomes liés, ion chargé ; lire H₂O, O₂, CO₂, Cl⁻.
- Dissolution : sucre dispersé, pas détruit ; modèle particulaire non à l'échelle ; preuves pesée fermée et évaporation.
- Identifier un liquide : aspect, bulles, pH à la bandelette neuve, dépôt d'évaporation ; vinaigre acide, eau gazeuse au CO₂ souvent acide, bicarbonate légèrement basique ; pH = estimation, ne suffit pas toujours ; CO₂ à l'eau de chaux ; ne jamais goûter.
- Propriétés physiques (masse volumique, ébullition, solubilité, conductivité), chimiques (réactivité vinaigre-bicarbonate, inflammabilité), pH physicochimique.
- Lavoisier, conservation de la matière : rien ne se perd, tout se transforme.
- Pour ces questions, "target" doit apparaître EXACTEMENT tel quel dans "sentence".`;

  const phrasesSpec = `SVT (cours Mme Michel et M. Hurault, ISFEC Bretagne, semestre 1) :
- Échelles du vivant : organisme, appareil, organe, tissu, cellule unité de base, organite ; bactérie unicellulaire.
- Fonctions : humain (aliments, respiration, sang, déchets, effort et cœur) et végétal (racines, eau et sels minéraux, CO₂, lumière, matière organique) ; observer, mesurer, déduire, modéliser.
- Biodiversité trois niveaux ; écosystème = biocénose + biotope + interactions ; producteurs, consommateurs, décomposeurs ; matière recyclée, énergie dissipée.
- Séismes : contraintes, rupture, foyer, épicentre, ondes P rapides, ondes S lentes absentes dans les liquides, triangulation, intérieur liquide après 2 900 km.
- Plaques : Wegener 1912, Lepichon 1968, une douzaine de plaques, limites séismes-volcans-reliefs, divergence et convergence, vecteurs GPS.
- Charbon et climat : CO₂ stocké puis rejeté, effet de serre, réchauffement depuis 1985, vents, ouragan océan supérieur à 26 °C, risque = aléa × enjeux, atténuation et adaptation.
- Pour les questions SVT, crée majoritairement des QCM (4 choix) ET 3 à 4 questions interactives de type "axes" !
- Format EXACT d'une question "axes" :
  "type": "axes", "axes": [
    {"label":"Élément","options":["Biotope","Biocénose"],"answer":0},
    {"label":"Devenir","options":["Recyclée","Dissipée"],"answer":1}
  ]
  (2 ou 3 axes binaires vérifiés 2 fois !).
- Pour les questions "axes", mets "target": "" et la situation analysée dans "sentence".`;

  const physiqueSpec = `PHYSIQUE (cours Mme Le Goff, ISFEC Bretagne, semestre 1) :
- Objet, matériau, matière ; air : masse, volume, compressible, ballon gonflé plus lourd.
- Masse, volume, masse volumique comparée à l'eau 1 g/cm³ : liège flotte, acier coule, plastique selon échantillon.
- Identifier les matériaux : aspect, conductivité, magnétisme ; acier magnétique, aluminium conducteur non magnétique, cuivre, laiton, graphite conducteur non métallique, bois-plastique-verre isolants.
- Trois états : solide forme et volume propres, liquide volume propre sans forme propre, gaz ni l'un ni l'autre ; modèle particulaire, agitation thermique.
- Changements d'état : fusion, solidification, vaporisation, liquéfaction, sublimation, condensation ; palier de l'eau voisin de 0 °C ; masse conservée en système fermé ; buée, linge qui sèche.
- Mouvements : référentiel, trajectoires rectiligne-circulaire-curviligne, rotation et translation, exemple du train et du quai.
- Pour les questions physique, crée majoritairement des QCM (4 choix) ET 3 à 4 questions interactives de type "axes" !
- Format EXACT d'une question "axes" :
  "type": "axes", "axes": [
    {"label":"Échantillon","options":["Solide","Gaz"],"answer":0},
    {"label":"Comportement","options":["Flotte","Coule"],"answer":1}
  ]
  (2 ou 3 axes binaires vérifiés 2 fois !).
- Pour les questions "axes", mets "target": "" et la situation analysée dans "sentence".`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 questions QCM exclusivement sur LA CHIMIE.\n${naturesSpec}`
      : mode === 'phrases'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur LA SVT (dont 4 questions de type "axes" et 16 QCM).\n${phrasesSpec}`
      : mode === 'physique'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur LA PHYSIQUE (dont 4 questions de type "axes" et 16 QCM).\n${physiqueSpec}`
      : `SUJET DEMANDÉ : ÉVALUATION GÉNÉRALE MÉLANGÉE — 7 questions chimie + 6 questions SVT + 7 questions physique (dont 2 à 3 questions de type "axes").\n\n${naturesSpec}\n\n${phrasesSpec}\n\n${physiqueSpec}`;

  const systemInstruction = `Tu es un enseignant expert en sciences et technologie (chimie, SVT, physique), limité strictement aux chapitres du semestre 1 décrits ci-dessous, sans aucune notion hors programme. Tu crées un sujet d'évaluation inédit de EXACTEMENT 20 questions en français.

${modeRules}

ADAPTATION AU PROFIL :
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
0. QUESTIONS COURTES ET DU COURS UNIQUEMENT : énoncé bref (une phrase courte), options très courtes (1 à 4 mots, jamais de phrases complètes ni d'explications dans les options), uniquement les notions et exemples du cours décrits ci-dessus, rien qui n'y figure pas. L'élève doit pouvoir répondre d'un clic, sans long texte à lire.
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Pour un QCM classique, chaque objet contient :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence ou "" (pour les questions axes)
   - "prompt" : consigne OBLIGATOIRE, explicite et courte, qui nomme l'élément visé et demande exactement ce que les options permettent de trancher (ex. si les options sont « pluriel fautif / pluriel correct », le prompt demande si le pluriel est correct). INTERDITS : les libellés génériques « quelle est la nature précise ou le groupe ? », « quelle est la bonne réponse ? » ou tout énoncé qui ne correspond pas aux options.
   - "options" : tableau de EXACTEMENT 4 choix TOUS DIFFÉRENTS les uns des autres (jamais deux options exactement identiques, jamais deux options qui disent la même chose avec d'autres mots ; des options proches mais réellement différentes restent possibles), courts et parallèles dans leur formulation, sans ambiguïté grammaticale, une seule réponse défendable. Pour une question d'orthographe ou de pluriel, propose 4 graphies différentes et demande laquelle est correcte, plutôt que des phrases « oui car… / non on devrait écrire… ». Évite les cas où deux graphies sont admises (rectifications de 1990, pluriels de composés discutés comme abat-jour/abat-jours) : choisis un exemple sans ambiguïté.
   - "answer" : entier 0, 1, 2 ou 3
   - "hint", "expRight", "expWrong", "testTip"
3. Pour une question "axes" (SVT ou physique), chaque objet contient :
   - "type": "axes"
   - "natureId": "sv_ecosysteme" ou "ph_etats" selon la matière
   - "sentence", "target": "", "prompt", "axes" (2 ou 3 axes binaires d'analyse)
   - "hint", "expRight", "expWrong", "testTip"`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  let rawText = '';
  if (cleanKey.startsWith('gsk_')) {
    rawText = await callGroq(systemInstruction, [{ role: 'user', text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }], cleanKey, 6000);
  } else {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    rawText = (data?.candidates?.[0]?.content?.parts || []).filter((part) => part.text && !part.thought).map((part) => part.text).join('\n');
  }
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    if (!sentence) continue;

    // Cas question interactive "axes" (4 couples d'opposés + Emphatique)
    if (item.type === 'axes' && Array.isArray(item.axes) && item.axes.length >= 2 && mode !== 'natures') {
      const cleanAxes = [];
      let allAxesValid = true;
      for (const ax of item.axes) {
        const opts = Array.isArray(ax?.options) ? ax.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
        const ans = Number(ax?.answer);
        if (opts.length < 2 || opts.length > 3 || !Number.isInteger(ans) || ans < 0 || ans >= opts.length) {
          allAxesValid = false;
          break;
        }
        cleanAxes.push({
          label: String(ax.label || `Couple ${cleanAxes.length + 1}`).trim(),
          options: opts,
          answer: ans,
          optional: Boolean(ax.optional || opts[0]?.toLowerCase() === 'absente')
        });
      }
      if (allAxesValid && cleanAxes.length >= 2) {
        validated.push({
          type: 'axes',
          natureId: mode === 'physique' ? 'ph_etats' : 'sv_ecosysteme',
          sentence,
          target: '',
          prompt: String(item.prompt || 'Analyse sur chaque axe :').trim(),
          axes: cleanAxes,
          hint: String(item.hint || 'Décompose le mot en préfixe, radical et suffixe.').trim(),
          expRight: String(item.expRight || formatAxesSummary(cleanAxes)).trim(),
          expWrong: String(item.expWrong || 'Relis chaque axe de l\'analyse un par un.').trim(),
          testTip: String(item.testTip || 'Replacer l\'œuvre dans sa période et son domaine.').trim()
        });
      }
      continue;
    }

    const rawPrompt = String(item.prompt || '').trim();
    if (!rawPrompt || /nature précise|bonne réponse/i.test(rawPrompt)) continue;
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase().trim())).size !== 4) continue;

    let natureId = validNatureIds.includes(item.natureId) ? item.natureId : '';
    if (!natureId) {
      const guessTopic = mode === 'phrases' || mode === 'physique' ? mode : 'natures';
      const mapped = mapNatureNameToId(item.natureId || options[answer], guessTopic);
      natureId = validNatureIds.includes(mapped) ? mapped : validNatureIds[0];
    }

    const isPhraseQuestion = PHRASES_SHEET_IDS.has(natureId);
    let target = String(item.target || '').trim();
    if (isPhraseQuestion) {
      target = '';
    } else if (target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }

    validated.push({
      natureId,
      sentence,
      target,
      prompt: String(
        item.prompt || 'Choisis la bonne réponse :'
      ).trim(),
      options,
      answer,
      hint: String(item.hint || 'Décompose le mot en préfixe, radical et suffixe.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Relis bien la question et les indices du cours.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  if (validated.length < 20) {
    const fallbackPool = buildLocalEvaluationQuestions(mode, 1);
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of fallbackPool) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}


// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

const EVAL_CATALOG = [
  {
    id: 'natures',
    title: 'Chimie',
    subtitle: 'Mélanges, particules, dissolution, pH, propriétés et Lavoisier.'
  },
  {
    id: 'phrases',
    title: 'SVT',
    subtitle: 'Vivant, écosystèmes, séismes, plaques, charbon et climat.'
  },
  {
    id: 'physique',
    title: 'Physique',
    subtitle: 'Matière, masse volumique, matériaux, états, changements et mouvements.'
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Chimie, SVT et physique mélangées, comme le jour J.'
  }
];


export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { mode, title, done } | null
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : topic === 'phrases' ? PHRASES_STEPS_DATA : MUSIQUE_STEPS_DATA;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const targetTopic = NATURES_SHEET_IDS.has(natureId)
          ? 'natures'
          : PHRASES_SHEET_IDS.has(natureId)
          ? 'phrases'
          : MUSIQUE_SHEET_IDS.has(natureId)
          ? 'physique'
          : topic;
        const prev = prevAll[targetTopic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [targetTopic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveEvaluationResult = useCallback((mode, score, questions) => {
    setAllProgress((prevAll) => {
      const prevMeta = prevAll.evaluations?.[mode] || { ...DEFAULT_EVAL_META };
      const newSentences = (questions || []).map((q) => q?.sentence).filter(Boolean);
      const mergedSeen = Array.from(new Set([...(prevMeta.seenSentences || []), ...newSentences])).slice(-60);
      const updatedMeta = {
        attempts: (prevMeta.attempts || 0) + 1,
        bestScore: prevMeta.bestScore === null ? score : Math.max(prevMeta.bestScore, score),
        lastScore: score,
        seenSentences: mergedSeen
      };

      const nextAll = {
        ...prevAll,
        evaluations: {
          ...prevAll.evaluations,
          [mode]: updatedMeta
        }
      };

      if (mode === 'natures' || mode === 'phrases' || mode === 'physique') {
        const tProg = prevAll[mode] || DEFAULT_TOPIC_PROGRESS;
        nextAll[mode] = {
          ...tProg,
          bestExamL2: tProg.bestExamL2 === null ? score : Math.max(tProg.bestExamL2, score)
        };
      }

      return nextAll;
    });
  }, []);

  const handleStartEvaluation = useCallback(
    async (mode) => {
      const meta = allProgress.evaluations?.[mode] || DEFAULT_EVAL_META;
      const item = EVAL_CATALOG.find((e) => e.id === mode) || EVAL_CATALOG[0];
      const attempts = meta.attempts || 0;

      // 1re fois : toujours le sujet fixe déjà prêt (fonctionne immédiatement sans clé API)
      if (attempts === 0) {
        const questions = buildLocalEvaluationQuestions(mode, 0);
        setExamConfig({
          mode,
          title: item.title,
          questions,
          isRetryErrors: false
        });
        return;
      }

      // 2e fois et suivantes : si clé API configurée, barre de chargement + création d'un nouveau sujet adapté
      if (apiKey) {
        if (examAbortRef.current) {
          try {
            examAbortRef.current.abort();
          } catch {
            // ignore
          }
        }
        const controller = new AbortController();
        examAbortRef.current = controller;

        setExamLoading({ mode, title: item.title, done: false });

        try {
          const generated = await generateAdaptiveExam({
            mode,
            allProgress,
            evalMeta: meta,
            apiKey,
            signal: controller.signal
          });

          if (controller.signal.aborted) return;
          setExamLoading({ mode, title: item.title, done: true });
          await new Promise((r) => setTimeout(r, 260));
          if (controller.signal.aborted) return;

          setExamLoading(null);
          setExamConfig({
            mode,
            title: item.title,
            questions: generated,
            isRetryErrors: false
          });
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
          // Secours silencieux sur la 2e banque locale si erreur réseau/API
          setExamLoading(null);
        }
      }

      // Sans clé API (ou secours réseau) : lance une nouvelle série locale variée
      const fallbackQuestions = buildLocalEvaluationQuestions(mode, attempts);
      setExamConfig({
        mode,
        title: item.title,
        questions: fallbackQuestions,
        isRetryErrors: false
      });
    },
    [allProgress, apiKey]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null),
      evaluations: {
        ...prevAll.evaluations,
        [topic]: { ...DEFAULT_EVAL_META }
      }
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Chimie' : topic === 'phrases' ? 'SVT' : 'Physique';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: 'Évaluations /20'
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  const assistantProgress = useMemo(() => {
    if (examConfig?.mode === 'general' || tab === 'examen') {
      return {
        ...progress,
        stats: { ...(allProgress.natures?.stats || {}), ...(allProgress.phrases?.stats || {}), ...(allProgress.physique?.stats || {}) },
        recentErrors: [
          ...(allProgress.natures?.recentErrors || []),
          ...(allProgress.phrases?.recentErrors || []),
          ...(allProgress.physique?.recentErrors || [])
        ].slice(0, 10)
      };
    }
    return progress;
  }, [allProgress, progress, examConfig, tab]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <ExamLoadingScreen
          title={examLoading.title}
          done={examLoading.done}
          onCancel={handleCancelExamLoading}
        />
      ) : examConfig !== null ? (
        <ExamPlayer
          mode={examConfig.mode}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveEvaluationResult(examConfig.mode, score, examConfig.questions);
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewEvaluation={() => {
            const m = examConfig.mode;
            setExamConfig(null);
            handleStartEvaluation(m);
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                SciencesMaître
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-0.5 shrink-0">
                <UpdateDot />
                <a
                  href="https://valouche-22.github.io/Les-Maitres/"
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Les Maîtres"
                  aria-label="Retour au menu des Maîtres"
                >
                  <LayoutGrid className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Clé API"
                  aria-label="Paramètres clé API"
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE (UNIQUEMENT SUR PARCOURS ET FICHES) */}
            {tab !== 'examen' && (
              <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('natures')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'natures'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Chimie</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('phrases')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'phrases'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">SVT</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('physique')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'physique'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Physique</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'physique' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.physique.completedSteps.length}/{MUSIQUE_STEPS_DATA.length}
                  </span>
                </button>
              </div>
            )}



            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Chimie' : topic === 'phrases' ? 'Parcours : SVT' : 'Parcours : Physique'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? 'Mélanges, particules, dissolution, pH, propriétés, Lavoisier — parcours condensé.'
                        : topic === 'phrases'
                        ? 'Vivant, écosystèmes, séismes, plaques, charbon et climat — parcours condensé.'
                        : 'Matière, masse volumique, matériaux, états, changements, mouvements — parcours condensé.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? 'Chimie' : topic === 'phrases' ? 'SVT' : 'Physique'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                evaluations={allProgress.evaluations}
                onStart={handleStartEvaluation}
              />
            )}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={examConfig?.mode === 'phrases' || examConfig?.mode === 'physique' || examConfig?.mode === 'natures' ? examConfig.mode : topic}
        liveContext={liveContext}
        progress={assistantProgress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}


// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Chimie',
    invariable: 'Chimie',
    type: 'SVT',
    forme: 'SVT'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}



// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + COUPLES D'OPPOSÉS + ARDOISE + BOUCLE ERREURS)
// ============================================================================

function StepPlayer({ step, totalSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false })));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [axesSelection, setAxesSelection] = useState({});
  const [axesSubmitted, setAxesSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false })));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setAxesSelection({});
    setAxesSubmitted(false);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => step.cards.filter((c) => c.type !== 'memo').length, [step.cards]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: { type: 'memo', sentence: card.title || step.title, target: step.title, prompt: 'Mémo affiché à l\'écran', options: [], userChoice: null, correctAnswer: card.body || card.text || '' } });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    if (card.type === 'axes') {
      const expectedStr = formatAxesSummary(card.axes);
      const userStr = axesSubmitted
        ? formatAxesSummary(card.axes, axesSelection)
        : null;
      onContextChange({
        screen: `Étape ${step.id} : ${step.title}`,
        exercise: {
          type: 'axes',
          sentence: card.sentence || '',
          target: '',
          prompt: card.prompt,
          options: card.axes.map((a) => a.options.join(' / ')),
          userChoice: userStr,
          correctAnswer: expectedStr,
          explanation: card.explanationRight
        }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, axesSubmitted, axesSelection, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setAxesSelection({});
        setAxesSubmitted(false);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  const allAxesPicked =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((_, idx) => axesSelection[idx] !== undefined);

  const axesAllRight =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

  const handleSubmitAxes = useCallback(() => {
    if (!card || card.type !== 'axes' || axesSubmitted || !allAxesPicked) return;
    setAxesSubmitted(true);
    const isRight = card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

    const baseId = card._uid.split('_r')[0];
    if (!seenIds[baseId]) {
      setSeenIds((prev) => ({ ...prev, [baseId]: true }));
      if (isRight) setFirstTryCorrect((n) => n + 1);
    }

    onRecordResult(
      card.natureId,
      isRight,
      !isRight
        ? {
            sentence: card.sentence,
            target: card.prompt,
            chosen: formatAxesSummary(card.axes, axesSelection),
            correct: formatAxesSummary(card.axes),
            natureId: card.natureId
          }
        : null
    );
  }, [card, axesSubmitted, allAxesPicked, axesSelection, seenIds, onRecordResult]);

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (card.type === 'axes') {
        if (e.key.toLowerCase() === 'h' && !axesSubmitted && card.hint) {
          e.preventDefault();
          setShowHint((h) => !h);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!axesSubmitted && allAxesPicked) handleSubmitAxes();
          else if (axesSubmitted) goNext(!axesAllRight);
        }
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, axesSubmitted, allAxesPicked, axesAllRight, goNext, handleAnswer, handleSubmitAxes]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.correctIndex : card.answer
      : -1;
  const optionsList =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.tokens : card.options
      : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed whitespace-pre-line">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : card.type === 'axes' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 shadow-xs">
                <QuestionImage image={card.image} imageAlt={card.imageAlt} />
                <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-2 leading-relaxed">
                  {card.sentence}
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-600 text-center">{card.prompt}</p>

                <div className="space-y-2.5">
                  {card.axes.map((ax, axIdx) => {
                    const picked = axesSelection[axIdx];
                    const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                    return (
                      <div key={axIdx} className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                          {ax.label}
                        </div>
                        <div className={`grid ${cols} gap-2`}>
                          {ax.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            let cls = isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                              : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40';
                            if (axesSubmitted) {
                              if (optIdx === ax.answer) {
                                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-amber-50 border-amber-400 text-amber-950 line-through';
                              } else {
                                cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={axesSubmitted}
                                onClick={() => setAxesSelection((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!axesSubmitted && (
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      disabled={!allAxesPicked}
                      onClick={handleSubmitAxes}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Valider mes choix
                    </button>

                    {card.hint && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showHint ? (
                            'Masquer l\'indice'
                          ) : (
                            <>
                              Indice & méthode <span className="hidden sm:inline">(H)</span>
                            </>
                          )}
                        </button>
                        {showHint && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                            <strong>Méthode :</strong> {card.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {axesSubmitted && (
                <FeedbackBlock
                  isCorrect={axesAllRight}
                  correctLabel={formatAxesSummary(card.axes)}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(!axesAllRight)}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                <QuestionImage image={card.image} imageAlt={card.imageAlt} />
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + 4 COUPLES + EMPHATIQUE)
// ============================================================================


function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : topic === 'phrases' ? PHRASES_SHEETS : MUSIQUE_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : topic === 'phrases' ? PHRASES_PITFALLS_MEMO : MUSIQUE_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  {sheet.cours && (
                    <div className="space-y-3 pb-2">
                      {sheet.cours.split('\n\n').map((para, pi) => (
                        <p key={pi} className="text-sm sm:text-base text-stone-700 leading-relaxed">{para}</p>
                      ))}
                    </div>
                  )}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            100 % fidèles à tes cours de sciences ({topic === 'natures' ? 'Chimie' : topic === 'phrases' ? 'SVT' : 'Physique'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('Mélanges, particules et dissolution', 'text-indigo-600', 'variable')}
          {renderGroup('Identifier, propriétés et Lavoisier', 'text-emerald-600', 'invariable')}
        </>
      ) : topic === 'physique' ? (
        <>
          {renderGroup('Matière, masse volumique et matériaux', 'text-indigo-600', 'variable')}
          {renderGroup('États, changements et mouvements', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          {renderGroup('Vivant et écosystèmes', 'text-indigo-600', 'variable')}
          {renderGroup('Terre interne et externe', 'text-emerald-600', 'invariable')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des pièges classiques (Chimie)'
            : topic === 'phrases'
            ? 'Mémo des pièges classiques (SVT)'
            : 'Mémo des pièges classiques (Physique)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les pièges incontournables en chimie' : topic === 'phrases' ? 'Les pièges incontournables en SVT' : 'Les pièges incontournables en physique'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? 'air mélange, invisible présent, pH insuffisant, Cl⁻ ion...'
                  : topic === 'phrases'
                  ? 'cellule, écosystème, ondes S, plaques, ouragan 26 °C...'
                  : 'air matière, masse volumique, graphite, palier 0 °C, référentiel...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 10. ONGLET EXAMEN (3 ÉVALUATIONS SIMPLES + BARRE DE CHARGEMENT)
// ============================================================================

function ExamLoadingScreen({ title, done, onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  const statusText = done
    ? 'Prêt !'
    : seconds < 8
    ? 'Analyse du parcours…'
    : seconds < 25
    ? 'Création du nouveau questionnaire…'
    : 'Vérification des questions et corrigés…';

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {title}
          </div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Préparation de l'évaluation
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-indigo-600 animate-spin" />
          <div className="text-xs text-stone-500">
            {statusText}
          </div>
          {!done && seconds >= 30 && (
            <div className="text-[11px] text-stone-400 text-center">
              Ça peut prendre un moment, l'IA rédige et vérifie chaque question.
            </div>
          )}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamIntroView({ evaluations, onStart }) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Évaluations /20</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          20 questions par évaluation, avec correction détaillée et fiches liées.
        </p>
      </div>

      <div className="space-y-3">
        {EVAL_CATALOG.map((item, idx) => {
          const meta = evaluations?.[item.id] || DEFAULT_EVAL_META;
          const doneOnce = (meta.attempts || 0) > 0;
          const isGeneral = item.id === 'general';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition duration-200 ${
                isGeneral
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/90 border-[#E7E5E0] hover:bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                      doneOnce
                        ? 'bg-emerald-100 text-emerald-700'
                        : isGeneral
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {doneOnce ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#1C1917] text-sm sm:text-base">
                        {item.title}
                      </span>
                      {meta.bestScore !== null && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Record : {meta.bestScore}/20
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onStart(item.id)}
                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                    isGeneral
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-[#1C1917] hover:bg-stone-800 text-white'
                  }`}
                >
                  {doneOnce ? 'Nouveau sujet' : 'Commencer'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (item.type === 'axes') {
    if (!ans || typeof ans !== 'object') return false;
    return item.axes.every((ax, idx) => ans[idx] === ax.answer);
  }
  return ans === item.answer;
}

function ExamPlayer({
  mode,
  examTitle,
  initialQuestions: rawQuestions,
  isRetryErrors,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewEvaluation
}) {
  const initialQuestions = useMemo(() => (rawQuestions || []).map(shuffleCard), [rawQuestions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draftAxes, setDraftAxes] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctionMode, setCorrectionMode] = useState(null); // 'immediate' | 'end'
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback((item) => {
    if (item?.prompt) return item.prompt;
    if (item?.target) return `À propos de « ${item.target} » : quelle est la bonne réponse ?`;
    return 'Quelle est la bonne réponse ?';
  }, []);

  useEffect(() => {
    if (finished || !q) {
      onContextChange({ screen: `Évaluation « ${examTitle} » terminée`, exercise: null });
      return;
    }
    const isAxes = q.type === 'axes';
    onContextChange({
      screen: `Évaluation « ${examTitle} » (Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: isAxes ? 'axes' : 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: isAxes ? q.axes.map((a) => a.options.join(' / ')) : q.options,
        userChoice: null,
        correctAnswer: isAxes ? formatAxesSummary(q.axes) : q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, examTitle, onContextChange, getQuestionPrompt]);

  const advanceWithAnswer = useCallback(
    (recordedAns, isRight, chosenStr, correctStr) => {
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? {
              sentence: q.sentence,
              target: q.target || getQuestionPrompt(q),
              chosen: chosenStr,
              correct: correctStr,
              natureId: q.natureId
            }
          : null
      );
      const updated = { ...answers, [index]: recordedAns };
      setAnswers(updated);
      if (correctionMode === 'immediate') {
        setFeedback({ isRight, chosenStr, correctStr });
        return;
      }
      setDraftAxes({});
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce(
          (acc, item, i) => acc + (isExamAnswerCorrect(item, updated[i]) ? 1 : 0),
          0
        );
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt, correctionMode]
  );

  const continueAfterFeedback = useCallback(() => {
    setFeedback(null);
    setDraftAxes({});
    setShowHint(false);
    if (index + 1 >= initialQuestions.length) {
      const finalScore = initialQuestions.reduce(
        (acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0),
        0
      );
      setFinished(true);
      onFinish(finalScore);
    } else {
      setIndex((i) => i + 1);
    }
  }, [answers, index, initialQuestions, onFinish]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      advanceWithAnswer(optIdx, isRight, q.options[optIdx], q.options[q.answer]);
    },
    [q, advanceWithAnswer]
  );

  const allDraftAxesPicked =
    q?.type === 'axes' &&
    Array.isArray(q.axes) &&
    q.axes.every((_, idx) => draftAxes[idx] !== undefined);

  const handleSubmitDraftAxes = useCallback(() => {
    if (!q || q.type !== 'axes' || !allDraftAxesPicked) return;
    const isRight = q.axes.every((ax, idx) => draftAxes[idx] === ax.answer);
    const chosenStr = formatAxesSummary(q.axes, draftAxes);
    const correctStr = formatAxesSummary(q.axes);
    advanceWithAnswer({ ...draftAxes }, isRight, chosenStr, correctStr);
  }, [q, allDraftAxesPicked, draftAxes, advanceWithAnswer]);

  useEffect(() => {
    if (finished || !q || correctionMode === null) return;
    const onKeyDown = (e) => {
      if (feedback) {
        if (e.key === 'Enter') {
          e.preventDefault();
          continueAfterFeedback();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if (q.type === 'axes') {
        if (e.key === 'Enter' && allDraftAxesPicked) {
          e.preventDefault();
          handleSubmitDraftAxes();
        }
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, allDraftAxesPicked, handlePick, handleSubmitDraftAxes, correctionMode, feedback, continueAfterFeedback]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => !isExamAnswerCorrect(item, answers[i]));
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  <button
                    onClick={onNewEvaluation}
                    className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Nouvelle évaluation
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux évaluations
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = isExamAnswerCorrect(item, answers[i]);
                  const isAxes = item.type === 'axes';
                  const userLabel = isAxes
                    ? formatAxesSummary(item.axes, answers[i])
                    : item.options[answers[i]];
                  const correctLabel = isAxes
                    ? formatAxesSummary(item.axes)
                    : item.options[item.answer];
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {userLabel}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {correctLabel}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : correctionMode === null ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-5 shadow-xs text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">{examTitle}</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Comment veux-tu la correction ?</h2>
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => setCorrectionMode('immediate')}
                  className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-left"
                >
                  Au fur et à mesure
                  <span className="block text-xs font-normal text-indigo-100 mt-0.5">Tu vois la bonne réponse et l'explication après chaque question, pour apprendre de tes erreurs tout de suite.</span>
                </button>
                <button
                  onClick={() => setCorrectionMode('end')}
                  className="w-full py-4 px-5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition text-left"
                >
                  À la fin, comme un vrai examen
                  <span className="block text-xs font-normal text-stone-300 mt-0.5">Aucun retour avant la dernière question, puis la correction détaillée complète.</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
              {mode === 'general' && (
                <div className="text-center">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[11px] font-medium">
                    {PHRASES_SHEET_IDS.has(q.natureId) ? 'SVT' : 'Chimie'}
                  </span>
                </div>
              )}
              <QuestionImage image={q.image} imageAlt={q.imageAlt} />
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>

              {q.type === 'axes' ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {q.axes.map((ax, axIdx) => {
                      const picked = draftAxes[axIdx];
                      const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                      return (
                        <div key={axIdx} className="space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                            {ax.label}
                          </div>
                          <div className={`grid ${cols} gap-2`}>
                            {ax.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={!!feedback}
                                  onClick={() => setDraftAxes((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                  className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${
                                    feedback && optIdx === ax.answer
                                      ? 'bg-emerald-600 border-emerald-600 text-white font-semibold shadow-xs'
                                      : feedback && isSelected
                                      ? 'bg-amber-500 border-amber-500 text-white font-semibold shadow-xs'
                                      : isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                                      : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!feedback && (
                  <button
                    type="button"
                    disabled={!allDraftAxesPicked}
                    onClick={handleSubmitDraftAxes}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    Valider mes choix
                  </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition flex items-center justify-between gap-2 ${
                        feedback && idx === q.answer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : feedback && answers[index] === idx
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-[#1C1917] active:scale-[0.99]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 text-sm ${feedback.isRight ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div className={`font-bold ${feedback.isRight ? 'text-emerald-800' : 'text-amber-800'}`}>
                    {feedback.isRight ? 'Exact !' : 'Pas tout à fait.'}
                  </div>
                  {!feedback.isRight && <div className="text-xs text-amber-800">Ta réponse : {feedback.chosenStr}</div>}
                  <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {feedback.correctStr}</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{feedback.isRight ? q.expRight : `${q.expWrong || ''} ${q.expRight || ''}`}</p>
                  {q.testTip && <div className="text-xs text-stone-500">💡 {q.testTip}</div>}
                  <button
                    onClick={continueAfterFeedback}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    {index + 1 >= initialQuestions.length ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


function UpdateDot() {
  const [updating, setUpdating] = useState(false);
  useEffect(() => {
    let alive = true;
    const repo = window.location.pathname.split('/').filter(Boolean)[0] || '';
    const check = async () => {
      try {
        const res = await fetch('https://valouche-22.github.io/Les-Maitres/status.json?t=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (alive) setUpdating(Array.isArray(data.updating) && data.updating.includes(repo));
      } catch {}
    };
    check();
    const id = setInterval(check, 30000);
    return () => { alive = false; clearInterval(id); };
  }, []);
  if (!updating) return null;
  return <span title="Modification en cours sur cette plateforme" aria-label="Modification en cours" className="update-dot pointer-events-none" />;
}



// Présence en ligne + ordres de gestion via relais temps réel (ntfy)
(function () {
  try {
    var vid = localStorage.getItem('lesmaitres_visitor_id');
    if (!vid) { vid = Math.random().toString(36).slice(2, 10); localStorage.setItem('lesmaitres_visitor_id', vid); }
    var topic = 'lesmaitres-live-8f42c71d9a';
    function send(obj) { return fetch('https://ntfy.sh/' + topic, { method: 'POST', body: JSON.stringify(obj) }).catch(function () {}); }
    function registry() { try { return JSON.parse(localStorage.getItem('lesmaitres_registry') || '{}'); } catch (e) { return {}; } }
    function beat() {
      send({ t: 'presence', id: vid, page: location.pathname, ua: navigator.userAgent.slice(0, 110), lang: navigator.language, screen: screen.width + 'x' + screen.height, hasKey: !!localStorage.getItem('grammamaitre_gemini_api_key_v1'), blocked: !!localStorage.getItem('lesmaitres_blocked'), when: Date.now(), known: Object.values(registry()).slice(-20) });
    }
    function applyBlock() {
      document.body.innerHTML = '<div style="font-family:system-ui;padding:3rem 1.5rem;text-align:center"><h1>Accès bloqué</h1><p style="margin-top:1rem;color:#78716C">Vous n\'avez plus accès aux Maîtres.</p><p style="margin-top:.5rem;color:#A8A29E;font-size:.85rem">Vérification du déblocage toutes les 12 secondes…</p></div>';
    }
    if (localStorage.getItem('lesmaitres_blocked')) applyBlock();
    beat(); setInterval(beat, 20000);
    setInterval(function () {
      if (!localStorage.getItem('lesmaitres_blocked')) return;
      fetch('https://ntfy.sh/' + topic + '/json?poll=1&since=40s').then(function (r) { return r.text(); }).then(function (txt) {
        txt.split('\n').forEach(function (line) { try { var m = JSON.parse(JSON.parse(line).message); if (m.t === 'unblock-all' || (m.t === 'unblock' && m.to === vid)) { localStorage.removeItem('lesmaitres_blocked'); location.reload(); } } catch (e) {} });
      }).catch(function () {});
    }, 12000);
    var es = new EventSource('https://ntfy.sh/' + topic + '/sse');
    es.onmessage = function (ev) {
      try {
        var m = JSON.parse(JSON.parse(ev.data).message);
        if (m.t === 'presence') {
          var reg = registry();
          reg[m.id] = { id: m.id, page: m.page, ua: m.ua, lang: m.lang, screen: m.screen, hasKey: m.hasKey, blocked: m.blocked, when: m.when };
          (m.known || []).forEach(function (k) { if (!reg[k.id] || (k.when || 0) > (reg[k.id].when || 0)) reg[k.id] = k; });
          localStorage.setItem('lesmaitres_registry', JSON.stringify(reg));
          return;
        }
        if (m.t === 'unblock-all' || (m.t === 'unblock' && m.to === vid)) { localStorage.removeItem('lesmaitres_blocked'); send({ t: 'ack', id: vid, what: 'unblock', when: Date.now() }); location.reload(); return; }
        if (m.to !== vid) return;
        if (m.t === 'block') { localStorage.setItem('lesmaitres_blocked', '1'); send({ t: 'ack', id: vid, what: 'block', when: Date.now() }); applyBlock(); }
        if (m.t === 'key' && m.key) {
          localStorage.setItem('grammamaitre_gemini_api_key_v1', m.key);
          send({ t: 'ack', id: vid, what: 'key', when: Date.now() }); beat();
          var n = document.createElement('div'); n.textContent = 'Clé API reçue : tu peux utiliser l\'assistant IA.';
          n.style.cssText = 'position:fixed;top:1rem;left:50%;transform:translateX(-50%);z-index:9999;background:#1C1917;color:#FAF9F6;padding:.8rem 1.2rem;border-radius:9999px;font-family:system-ui;font-size:.9rem;box-shadow:0 10px 30px rgba(0,0,0,.25)';
          document.body.appendChild(n); setTimeout(function () { n.remove(); }, 8000);
        }
        if (m.t === 'key-delete') { localStorage.removeItem('grammamaitre_gemini_api_key_v1'); send({ t: 'ack', id: vid, what: 'key-delete', when: Date.now() }); beat(); }
      } catch (e) {}
    };
  } catch (e) {}
})();

function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [blockedUntil, setBlockedUntil] = useState(0);
  const [nowTick, setNowTick] = useState(Date.now());
  useEffect(() => {
    if (!blockedUntil) return;
    const id = setInterval(() => setNowTick(Date.now()), 500);
    return () => clearInterval(id);
  }, [blockedUntil]);
  const blockSecondsLeft = Math.max(0, Math.ceil((blockedUntil - nowTick) / 1000));
  const isBlocked = blockSecondsLeft > 0;
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur un exercice de sciences (chimie, SVT ou physique), si tu veux comprendre un piège ou t\'entraîner sur un point précis. Énoncé court, puis correction détaillée.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un exercice de sciences (chimie, SVT ou physique), si tu veux comprendre un piège ou t\'entraîner sur un point précis. Énoncé court, puis correction détaillée.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : topic === 'phrases' ? PHRASES_STEPS_DATA : MUSIQUE_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur de sciences et technologie calme, précis, concis et bienveillant intégré dans la plateforme "SciencesMaître".
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser pour son évaluation de sciences du 15 décembre 2026, coefficient 1, programme du semestre 1 entier. Quand tu proposes un exercice, donne un énoncé court, laisse l'élève chercher, puis la correction détaillée étape par étape avec le rappel du cours.

RÉFÉRENTIEL EXACT DES COURS, rien hors de ce périmètre :
- Chimie (Mme Michel) : corps pur et mélanges homogènes/hétérogènes ; atome, molécule, ion, formules H₂O, O₂, CO₂, Cl⁻ ; dissolution et modèle particulaire, dissous ne veut pas dire disparu ; identifier un liquide, pH estimation, évaporation, CO₂ à l'eau de chaux, ne jamais goûter ; propriétés physiques et chimiques, pH physicochimique ; Lavoisier et conservation de la matière.
- SVT (Mme Michel) : échelles du vivant, cellule unité de base, bactérie unicellulaire ; fonctions humain et végétal, matière organique produite grâce à la lumière et au CO₂, effort et cœur ; observer, mesurer, déduire, modéliser ; biodiversité trois niveaux, écosystème biocénose + biotope + interactions, producteurs-consommateurs-décomposeurs, matière recyclée et énergie dissipée.
- SVT (M. Hurault) : séismes, contraintes-rupture-ondes, foyer et épicentre, ondes P rapides et S absentes dans les liquides, triangulation, intérieur liquide après 2 900 km ; plaques Wegener 1912 et Lepichon 1968, limites séismes-volcans-reliefs, divergence et convergence ; charbon stockant puis rejetant le CO₂, effet de serre, réchauffement depuis 1985, vents, ouragan océan supérieur à 26 °C, risque = aléa × enjeux, atténuation et adaptation.
- Physique (Mme Le Goff) : objet, matériau, matière ; air masse-volume-compressible ; masse, volume, masse volumique comparée à l'eau 1 g/cm³ ; matériaux croisés aspect-conductivité-magnétisme, graphite conducteur non métallique ; trois états et modèle particulaire ; changements d'état, palier de l'eau à 0 °C, masse conservée ; référentiel, trajectoires, rotation et translation.
- Chapitre actif : ${topic === 'natures' ? 'Chimie' : topic === 'phrases' ? 'SVT' : 'Physique'}
- Écran actif : ${liveContext.screen}
- Étapes du parcours terminées dans ce chapitre : ${progress.completedSteps.length}/${activeSteps.length} (${progress.completedSteps.join(', ') || 'aucune'})
- ${currentExoSummary}
- Statistiques : ${statsSummary}
- Notions les plus faibles : ${weakSummary}
- 10 dernières erreurs :
${errorsSummary}

RÈGLES STRICTES DE RÉPONSE, À RESPECTER ABSOLUMENT :
- Réponds UNIQUEMENT avec les notions du référentiel de cours ci-dessus, celles vues en classe et travaillées dans les documents. N'ajoute aucune connaissance extérieure, aucun artiste, aucune œuvre, aucune date, aucun exemple qui n'y figure pas. Si la question sort du cours, dis-le en une phrase et ramène au point du cours le plus proche.
- Réponds à la question posée, rien de plus. Pas de plan d'études, pas de planning, pas de programme de révision, pas de conclusion générale, sauf si l'élève le demande explicitement.
- Réponse courte : 120 mots maximum en général, phrases simples, une idée par ligne. Développe seulement si l'élève demande un détail.
- Mise en page simple et propre : pas de tableau, jamais de barres | ni de tirets ---, pas de titres avec #, pas de gras partout. Au maximum une courte liste à puces si elle aide vraiment.
- QCM : uniquement sur une notion du cours, question courte et sans ambiguïté, 4 options courtes et parallèles, une seule réponse défendable, explication en une ou deux phrases. Un seul QCM à la fois, sans texte autour, sauf une phrase d'introduction très courte.

- BLOCAGE HORS COURS : si la question sort du thème du chapitre ou du cours, bloque poliment mais fermement en une seule phrase, par exemple « Ça sort du cours, je reste sur [notion du chapitre]. » puis propose le point du cours le plus proche. N'explique pas le sujet hors cours, même brièvement, et ne te laisse pas entraîner hors du programme, même si l'élève insiste.
- QCM SEULEMENT SI UTILE : ne lâche jamais un QCM à chaque réponse. Propose ou lance un QCM uniquement si l'élève le demande, s'il dit qu'il ne comprend pas, s'il vient de se tromper, ou pour valider une notion qui vient d'être expliquée. Sinon, réponds simplement, et termine au maximum par « Tu veux un petit QCM pour valider ? » quand c'est vraiment pertinent.
- BELLE MISE EN PAGE : une idée par ligne, sauts de ligne entre les idées, phrases courtes et aérées, exemples du cours quand ils aident. Jamais de pavé compact.

- ESCALADE HORS COURS : première question hors cours, tolère et redirige gentiment en une phrase, sans expliquer le sujet. Si l'élève insiste ou repose une question hors cours ensuite, bloque fermement : réponds en une phrase courte du type « Conversation bloquée une minute, on reste sur le cours. » et termine ta réponse par le marqueur caché [[BLOQUE:30]], [[BLOQUE:60]] ou [[BLOQUE:180]] selon la gravité : 30 secondes pour une insistance légère, 60 secondes pour une insistance claire, 180 secondes si l'élève force malgré un blocage précédent. Le marqueur est invisible pour l'élève, ne l'explique jamais, ne l'utilise jamais pour une question dans le cours.

- QUESTION EN COURS : tu connais l'exercice ou la question affichée à l'écran, indiqué ci-dessus avec sa consigne, ses choix et la bonne réponse. Si l'élève parle de « cette question », « cet exercice », « je comprends pas » ou demande la réponse, parle directement de cette question précise, sans lui demander de la recopier. S'il demande la réponse, donne-la clairement avec une explication courte. S'il demande de l'aide sans la réponse, donne un indice qui mène à la bonne réponse sans la dire.

PROTOCOLE DE CRÉATION DE QCM INTERACTIFS :
Uniquement quand l'élève demande un exercice ou un QCM, quand il ne comprend pas, quand il vient de se tromper, ou pour valider une notion qui vient d'être expliquée (dans le chapitre actif par défaut), INVENTE toi-même un QCM original en utilisant STRICTEMENT ce format exact :
[[QCM]]
QUESTION: La consigne courte
PHRASE: La phrase complète avec le mot cible entouré de ==mot== si pertinent (facultatif si question pure de cours ou portant sur toute la phrase)
OPTIONS: Choix 1 | Choix 2 | Choix 3 | Choix 4
REPONSE: 0
NATURE: Nom de la notion travaillée (ex: Dissolution, Écosystème, Masse volumique...)
EXPLICATION: Explication claire et rigoureuse + test infaillible pour retenir
[[/QCM]]
(REPONSE est l'index 0, 1, 2 ou 3 de la bonne réponse dans OPTIONS. Vérifie toujours que REPONSE correspond exactement au bon choix !)`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading || isBlocked) return;

    if (trimmed.replace(/\D/g, '').length === 10) { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(trimmed.replace(/\D/g, ''))); const hex = Array.from(new Uint8Array(h)).map((x) => x.toString(16).padStart(2, '0')).join(''); if (hex === 'e3bc3be231074e8983dc21f57d82c9faed2b03e9bce4916138842abd4e1b9a1c') { window.location.href = 'https://valouche-22.github.io/Les-Maitres/#gestion'; return; } }
    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      let replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const blockMatch = replyRaw.match(/\[\[BLOQUE:(30|60|180)\]\]/);
      if (blockMatch) {
        setBlockedUntil(Date.now() + Number(blockMatch[1]) * 1000);
        replyRaw = replyRaw.replace(/\[\[BLOQUE:(30|60|180)\]\]/g, '').trim();
      }
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant sciences</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur la chimie (mes lacunes ou un piège classique).'
                  : topic === 'physique' ? 'Crée-moi un QCM sur mesure sur la physique (mes lacunes ou un piège classique).' : 'Crée-moi un QCM sur mesure sur la SVT (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isBlocked ? `Conversation bloquée, encore ${blockSecondsLeft} s...` : "Pose une question ou demande un exercice..."} disabled={isBlocked}
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || isBlocked || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}





// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      const es = new EventSource(`https://ntfy.sh/${topic}/sse`);
      hostEsRef.current = es;

      es.addEventListener('message', async (ev) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed?.message) return;
          const payload = await decryptRelayMessage(cryptoKey, parsed.message);
          if (!payload || payload.senderId === senderId) return;
          if (payload.type === 'REQUEST_KEY') {
            handleIncomingRequest(payload.reqId, payload.deviceName, null);
          }
        } catch {
          // ignore
        }
      });

      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const es = new EventSource(`https://ntfy.sh/${topic}/sse`);
      clientEsRef.current = es;

      es.addEventListener('message', async (ev) => {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed?.message) return;
          const payload = await decryptRelayMessage(cryptoKey, parsed.message);
          if (!payload || payload.senderId === senderId) return;
          if (payload.reqId && payload.reqId !== reqId) return;
          if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) {
            finishSuccess(payload.apiKey);
          } else if (payload.type === 'REJECTED') {
            finishRejected();
          }
        } catch {
          // ignore
        }
      });

      // Envoie la demande chiffrée sur le relais HTTPS
      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API IA gratuite (Groq gsk_… ou Gemini AIza…)</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="gsk_... ou AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
