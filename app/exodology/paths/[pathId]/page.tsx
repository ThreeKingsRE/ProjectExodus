'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Compass, Map, Target, BookOpen, Droplet, Zap, Wheat,
  ChevronRight, ChevronDown, Award, CheckCircle2, Lock, ArrowLeft, ArrowRight,
  Users, Globe, Shield, Layers, GitBranch, Scale, Clock, Play, Brain,
  Gamepad2, FileText, AlertTriangle, Lightbulb, Eye, Settings, Heart,
  Building, Sprout, Home, Network, BarChart3, Puzzle, GraduationCap
} from 'lucide-react'
import { getMergedModuleLessons } from '@/lib/exodology/lessons'
import { getPathStudyHoursLabel } from '@/lib/exodology/courses'
import type { CertPathId } from '@/lib/exodology/requirements'
import { getCourseByPath, CREDIT_NOTE } from '@/data/exodology-courses'
import Link from 'next/link'
import ModuleWorkspace from '@/components/exodology/ModuleWorkspace'
import ExodologyBackdrop from '@/components/exodology/ExodologyBackdrop'
import { isExodologyDemo } from '@/lib/exodology/demo'
import { notFound, useParams } from 'next/navigation'


// ============================================================================
// COMPREHENSIVE EXODOLOGY CURRICULUM DATA
// ============================================================================

interface Lesson {
  id: string
  title: string
  duration: string
  type: 'instruction' | 'interactive' | 'reflection' | 'game' | 'assessment'
  description: string
  learningObjectives?: string[]
  keyTerms?: { term: string; definition: string }[]
  available: boolean
}

interface Module {
  id: string
  week: number
  title: string
  subtitle: string
  description: string
  icon: any
  lessons: Lesson[]
  assessment?: {
    type: 'quiz' | 'challenge' | 'project'
    title: string
    description: string
  }
}

interface ExodologyPath {
  id: string
  title: string
  subtitle: string
  description: string
  level: string
  duration: string
  heroEmoji: string
  color: string
  gradient: string
  overview: string
  philosophy: string
  whatYoullLearn: string[]
  modules: Module[]
  certification: {
    name: string
    description: string
    requirements: string[]
  }
  capstone?: {
    title: string
    description: string
    deliverables: string[]
  }
}

// ============================================================================
// FOUNDATIONS OF EXODOLOGY - Complete Curriculum
// ============================================================================

const foundationsPath: ExodologyPath = {
  id: 'foundations',
  title: 'FOUNDATIONS OF EXODOLOGY',
  subtitle: 'Exodological Literacy',
  description: 'Understanding exit as a social, ethical, and systems level phenomenon, especially where sustainability efforts reach structural limits.',
  level: 'Beginner',
  duration: '6 weeks',
  heroEmoji: '🧭',
  color: 'amber',
  gradient: 'from-amber-500 to-orange-600',
  overview: 'This foundational path builds your conceptual fluency in Exodology, the study of ethical exits from systems that no longer serve people or the planet. You will learn to distinguish between exit, reform, and collapse; understand why systems fail; and develop the ethical frameworks needed to guide responsible transitions. Through case studies in food, water, energy and housing, you will learn to read a system well enough to know when to fix it, when to leave it and what to build instead.',
  philosophy: 'Before you can design exits, you must understand why people leave, what they leave behind, and what ethical responsibilities departure entails.',
  whatYoullLearn: [
    'Define Exodology and distinguish it from sustainability and collapse studies',
    'Analyze systems using dependency and failure frameworks',
    'Evaluate the ethics of exit across different contexts',
    'Apply Exodology concepts to food, water, and energy systems',
    'Recognize psychological and cultural barriers to system departure',
    'Determine when exit is and is not the appropriate response'
  ],
  modules: [
    {
      id: 'f-m1',
      week: 1,
      title: 'Introduction to Exodology',
      subtitle: 'Defining the Discipline',
      description: 'Establish foundational understanding of Exodology as a distinct field of study and practice.',
      icon: Compass,
      lessons: [
        {
          id: 'f-m1-l1',
          title: 'What is Exodology?',
          duration: '20 min',
          type: 'instruction',
          description: 'Define Exodology, its origins, and its relationship to sustainability, resilience, and systems thinking.',
          learningObjectives: [
            'Define Exodology in precise terms',
            'Explain how Exodology differs from related fields',
            'Identify the three pillars of Exodology practice'
          ],
          keyTerms: [
            { term: 'Exodology', definition: 'The study and practice of designing ethical exits from systems that no longer serve people or the planet.' },
            { term: 'System Exit', definition: 'A deliberate, planned departure from a dependent relationship with a system.' },
            { term: 'Exit Capability', definition: 'The structural capacity of individuals or communities to leave a system when needed.' }
          ],
          available: true
        },
        {
          id: 'f-m1-l2',
          title: 'The Exodology Trinity',
          duration: '15 min',
          type: 'instruction',
          description: 'Understand the three interconnected pillars: Literacy, Application, and Stewardship.',
          learningObjectives: [
            'Describe the three pillars of Exodology',
            'Explain how the pillars build upon each other',
            'Recognize the certification pathway'
          ],
          available: true
        },
        {
          id: 'f-m1-l3',
          title: 'Key Terms Flashcards',
          duration: '10 min',
          type: 'game',
          description: 'Master foundational Exodology vocabulary through interactive flashcard exercises.',
          available: true
        },
        {
          id: 'f-m1-l4',
          title: 'Why Exodology Now?',
          duration: '18 min',
          type: 'instruction',
          description: 'Examine the historical and contemporary contexts that make Exodology a necessary discipline.',
          learningObjectives: [
            'Identify systemic pressures driving interest in exit strategies',
            'Analyze historical examples of mass system departures',
            'Connect current events to Exodology principles'
          ],
          available: true
        },
        {
          id: 'f-m1-l5',
          title: 'Reflection: Your Relationship with Systems',
          duration: '12 min',
          type: 'reflection',
          description: 'Reflect on systems you depend on and your current exit capabilities.',
          available: true
        }
      ],
      assessment: {
        type: 'quiz',
        title: 'Module 1 Knowledge Check',
        description: 'Test your understanding of Exodology fundamentals.'
      }
    },
    {
      id: 'f-m2',
      week: 1,
      title: 'Exit vs Reform vs Collapse',
      subtitle: 'Understanding the Spectrum',
      description: 'Learn to distinguish between different responses to failing systems and when each is appropriate.',
      icon: GitBranch,
      lessons: [
        {
          id: 'f-m2-l1',
          title: 'The Response Spectrum',
          duration: '22 min',
          type: 'instruction',
          description: 'Map the full range of responses to system dysfunction: optimization, reform, exit, and collapse.',
          learningObjectives: [
            'Define each response type on the spectrum',
            'Identify indicators for each response type',
            'Analyze real world examples of each'
          ],
          keyTerms: [
            { term: 'System Reform', definition: 'Efforts to improve a system while remaining within its fundamental structure.' },
            { term: 'System Collapse', definition: 'Unplanned, chaotic disintegration of a system without managed transition.' },
            { term: 'Strategic Exit', definition: 'Deliberate, planned departure that preserves value and relationships.' }
          ],
          available: true
        },
        {
          id: 'f-m2-l2',
          title: 'When Reform Reaches Its Limits',
          duration: '20 min',
          type: 'instruction',
          description: 'Recognize the structural indicators that suggest reform is no longer viable.',
          learningObjectives: [
            'Identify signs of reform exhaustion',
            'Distinguish between tactical and structural limits',
            'Apply the reform-limit framework to case studies'
          ],
          available: true
        },
        {
          id: 'f-m2-l3',
          title: 'Matching Game: Response Types',
          duration: '10 min',
          type: 'game',
          description: 'Match scenarios to appropriate response types (reform, exit, or managed transition).',
          available: true
        },
        {
          id: 'f-m2-l4',
          title: 'Collapse: What Exodology Seeks to Prevent',
          duration: '18 min',
          type: 'instruction',
          description: 'Understand the characteristics of collapse and why managed exits are preferable.',
          learningObjectives: [
            'Define system collapse and its consequences',
            'Contrast collapse with managed transition',
            'Explain how Exodology prevents collapse'
          ],
          available: true
        },
        {
          id: 'f-m2-l5',
          title: 'Scenario Analysis: Exit or Reform?',
          duration: '15 min',
          type: 'interactive',
          description: 'Analyze real world scenarios and determine the appropriate response type.',
          available: true
        }
      ],
      assessment: {
        type: 'challenge',
        title: 'Response Spectrum Analysis',
        description: 'Analyze a provided case study and justify your recommended response.'
      }
    },
    {
      id: 'f-m3',
      week: 2,
      title: 'Why People Leave Systems',
      subtitle: 'Understanding Exit Motivations',
      description: 'Explore the diverse reasons individuals and communities choose to exit established systems.',
      icon: Users,
      lessons: [
        {
          id: 'f-m3-l1',
          title: 'Push and Pull Factors',
          duration: '20 min',
          type: 'instruction',
          description: 'Understand the forces that push people out of systems and pull them toward alternatives.',
          learningObjectives: [
            'Categorize exit motivations as push or pull factors',
            'Analyze the interplay between different motivation types',
            'Apply the push-pull framework to historical examples'
          ],
          keyTerms: [
            { term: 'Push Factors', definition: 'Conditions within a system that drive people to seek exit.' },
            { term: 'Pull Factors', definition: 'Attractions of alternatives that draw people away from current systems.' },
            { term: 'Exit Threshold', definition: 'The point at which push factors overcome inertia and barriers to exit.' }
          ],
          available: true
        },
        {
          id: 'f-m3-l2',
          title: 'Economic Exit Drivers',
          duration: '18 min',
          type: 'instruction',
          description: 'Examine how economic factors motivate system departure.',
          available: true
        },
        {
          id: 'f-m3-l3',
          title: 'Social and Cultural Exit Drivers',
          duration: '18 min',
          type: 'instruction',
          description: 'Explore social, cultural, and identity based motivations for exit.',
          available: true
        },
        {
          id: 'f-m3-l4',
          title: 'Environmental Exit Drivers',
          duration: '15 min',
          type: 'instruction',
          description: 'Understand environmental degradation as an exit catalyst.',
          available: true
        },
        {
          id: 'f-m3-l5',
          title: 'Drag and Drop: Mapping Exit Motivations',
          duration: '12 min',
          type: 'game',
          description: 'Categorize various exit motivations into their proper frameworks.',
          available: true
        }
      ],
      assessment: {
        type: 'quiz',
        title: 'Exit Motivation Assessment',
        description: 'Demonstrate understanding of why people leave systems.'
      }
    },
    {
      id: 'f-m4',
      week: 2,
      title: 'Historical and Modern Exoduses',
      subtitle: 'Learning from the Past',
      description: 'Study historical examples of mass system departures and extract applicable lessons.',
      icon: BookOpen,
      lessons: [
        {
          id: 'f-m4-l1',
          title: 'The Great Migration and Economic Systems',
          duration: '22 min',
          type: 'instruction',
          description: 'Analyze the Great Migration as an example of economic system exit.',
          available: true
        },
        {
          id: 'f-m4-l2',
          title: 'Agricultural Transitions Throughout History',
          duration: '20 min',
          type: 'instruction',
          description: 'Examine how societies have transitioned between agricultural systems.',
          available: true
        },
        {
          id: 'f-m4-l3',
          title: 'Energy Transitions: From Wood to Coal to Oil',
          duration: '20 min',
          type: 'instruction',
          description: 'Study historical energy system transitions as Exodology case studies.',
          available: true
        },
        {
          id: 'f-m4-l4',
          title: 'Modern Exit Movements',
          duration: '18 min',
          type: 'instruction',
          description: 'Survey contemporary examples of system exit across food, energy, and governance.',
          available: true
        },
        {
          id: 'f-m4-l5',
          title: 'Timeline Challenge: Historical Exits',
          duration: '12 min',
          type: 'game',
          description: 'Place historical exits in chronological order and identify patterns.',
          available: true
        }
      ],
      assessment: {
        type: 'quiz',
        title: 'Historical Patterns Assessment',
        description: 'Identify patterns across historical system exits.'
      }
    },
    {
      id: 'f-m5',
      week: 3,
      title: 'Food System Failures',
      subtitle: 'Case Study: Agriculture',
      description: 'Apply Exodology frameworks to understand industrial food system vulnerabilities.',
      icon: Wheat,
      lessons: [
        {
          id: 'f-m5-l1',
          title: 'Industrial Agriculture Dependencies',
          duration: '22 min',
          type: 'instruction',
          description: 'Map the dependencies embedded in industrial food systems.',
          learningObjectives: [
            'Identify key dependencies in industrial agriculture',
            'Analyze supply chain vulnerabilities',
            'Evaluate system resilience gaps'
          ],
          available: true
        },
        {
          id: 'f-m5-l2',
          title: 'Food System Failure Modes',
          duration: '20 min',
          type: 'instruction',
          description: 'Understand how and why industrial food systems fail communities.',
          available: true
        },
        {
          id: 'f-m5-l3',
          title: 'Food Sovereignty Movements',
          duration: '18 min',
          type: 'instruction',
          description: 'Examine successful examples of food system exit and alternatives.',
          available: true
        },
        {
          id: 'f-m5-l4',
          title: 'Interactive: Food System Mapping',
          duration: '15 min',
          type: 'interactive',
          description: 'Map your own food dependencies and identify potential exit points.',
          available: true
        }
      ],
      assessment: {
        type: 'challenge',
        title: 'Food System Analysis',
        description: 'Analyze a real community\'s food system dependencies.'
      }
    },
    {
      id: 'f-m6',
      week: 3,
      title: 'Water System Failures',
      subtitle: 'Case Study: Water Access',
      description: 'Apply Exodology frameworks to water systems and water justice.',
      icon: Droplet,
      lessons: [
        {
          id: 'f-m6-l1',
          title: 'Water System Dependencies',
          duration: '20 min',
          type: 'instruction',
          description: 'Map dependencies in centralized water infrastructure.',
          available: true
        },
        {
          id: 'f-m6-l2',
          title: 'When Water Systems Fail',
          duration: '20 min',
          type: 'instruction',
          description: 'Case studies: Flint, Cape Town, and other water crises.',
          available: true
        },
        {
          id: 'f-m6-l3',
          title: 'Water Commons and Exit Alternatives',
          duration: '18 min',
          type: 'instruction',
          description: 'Explore community controlled water systems as exit destinations.',
          available: true
        },
        {
          id: 'f-m6-l4',
          title: 'Matching Game: Water Failure Modes',
          duration: '10 min',
          type: 'game',
          description: 'Match water system failures to their underlying causes.',
          available: true
        }
      ],
      assessment: {
        type: 'quiz',
        title: 'Water Systems Knowledge Check',
        description: 'Test understanding of water system Exodology.'
      }
    },
    {
      id: 'f-m7',
      week: 4,
      title: 'Energy System Failures',
      subtitle: 'Case Study: Power and Grid',
      description: 'Apply Exodology to centralized energy systems and transition strategies.',
      icon: Zap,
      lessons: [
        {
          id: 'f-m7-l1',
          title: 'Grid Dependencies and Vulnerabilities',
          duration: '22 min',
          type: 'instruction',
          description: 'Understand the dependencies embedded in centralized power grids.',
          available: true
        },
        {
          id: 'f-m7-l2',
          title: 'Energy System Failure Patterns',
          duration: '18 min',
          type: 'instruction',
          description: 'Analyze how energy systems fail and who bears the consequences.',
          available: true
        },
        {
          id: 'f-m7-l3',
          title: 'Microgrids and Energy Independence',
          duration: '20 min',
          type: 'instruction',
          description: 'Explore decentralized alternatives as exit destinations.',
          available: true
        },
        {
          id: 'f-m7-l4',
          title: 'Scenario Builder: Energy Exit Planning',
          duration: '15 min',
          type: 'interactive',
          description: 'Design an energy exit strategy for a hypothetical community.',
          available: true
        }
      ],
      assessment: {
        type: 'challenge',
        title: 'Energy Transition Design',
        description: 'Propose an energy exit strategy for a given scenario.'
      }
    },
    {
      id: 'f-m8',
      week: 4,
      title: 'Ethics of Exit',
      subtitle: 'Responsibility and Departure',
      description: 'Develop ethical frameworks for responsible system departure.',
      icon: Scale,
      lessons: [
        {
          id: 'f-m8-l1',
          title: 'The Moral Landscape of Exit',
          duration: '22 min',
          type: 'instruction',
          description: 'Explore the ethical dimensions of choosing to leave versus staying to reform.',
          learningObjectives: [
            'Articulate key ethical considerations in exit decisions',
            'Apply ethical frameworks to exit scenarios',
            'Balance individual and collective responsibilities'
          ],
          keyTerms: [
            { term: 'Exit Ethics', definition: 'The moral principles governing responsible system departure.' },
            { term: 'Transition Responsibility', definition: 'Obligations to those affected by one\'s exit from a system.' },
            { term: 'Residual Duty', definition: 'Continuing obligations to those who remain in systems we leave.' }
          ],
          available: true
        },
        {
          id: 'f-m8-l2',
          title: 'Responsibilities to Those Who Stay',
          duration: '18 min',
          type: 'instruction',
          description: 'Consider ethical obligations to those who cannot or choose not to exit.',
          available: true
        },
        {
          id: 'f-m8-l3',
          title: 'When Exit is Harmful',
          duration: '18 min',
          type: 'instruction',
          description: 'Recognize when exit can cause more harm than good.',
          available: true
        },
        {
          id: 'f-m8-l4',
          title: 'Ethical Dilemma Scenarios',
          duration: '15 min',
          type: 'interactive',
          description: 'Navigate complex ethical scenarios involving system exit.',
          available: true
        },
        {
          id: 'f-m8-l5',
          title: 'Reflection: Your Exit Ethics',
          duration: '12 min',
          type: 'reflection',
          description: 'Develop your personal ethical framework for exit decisions.',
          available: true
        }
      ],
      assessment: {
        type: 'quiz',
        title: 'Ethics Assessment',
        description: 'Demonstrate ethical reasoning in exit scenarios.'
      }
    },
    {
      id: 'f-m9',
      week: 5,
      title: 'Barriers to Exit',
      subtitle: 'Psychological and Cultural Lock in',
      description: 'Understand the psychological, social, and cultural factors that prevent system departure.',
      icon: Lock,
      lessons: [
        {
          id: 'f-m9-l1',
          title: 'Psychological Lock in',
          duration: '20 min',
          type: 'instruction',
          description: 'Explore cognitive biases and psychological patterns that prevent exit.',
          available: true
        },
        {
          id: 'f-m9-l2',
          title: 'Social and Cultural Barriers',
          duration: '18 min',
          type: 'instruction',
          description: 'Understand how social ties and cultural norms inhibit system departure.',
          available: true
        },
        {
          id: 'f-m9-l3',
          title: 'Economic Lock in Mechanisms',
          duration: '18 min',
          type: 'instruction',
          description: 'Analyze how economic dependencies create exit barriers.',
          available: true
        },
        {
          id: 'f-m9-l4',
          title: 'Barrier Assessment Tool',
          duration: '15 min',
          type: 'interactive',
          description: 'Assess your own barriers to exit across different systems.',
          available: true
        }
      ],
      assessment: {
        type: 'quiz',
        title: 'Barrier Recognition Assessment',
        description: 'Identify and categorize barriers to exit.'
      }
    },
    {
      id: 'f-m10',
      week: 5,
      title: 'When Not to Exit',
      subtitle: 'Strategic Patience',
      description: 'Learn to recognize when reform is still viable and exit would be premature or harmful.',
      icon: AlertTriangle,
      lessons: [
        {
          id: 'f-m10-l1',
          title: 'Premature Exit',
          duration: '18 min',
          type: 'instruction',
          description: 'Recognize conditions where exit is premature and reform remains viable.',
          available: true
        },
        {
          id: 'f-m10-l2',
          title: 'Harmful Exit Patterns',
          duration: '18 min',
          type: 'instruction',
          description: 'Identify exit patterns that cause more harm than good.',
          available: true
        },
        {
          id: 'f-m10-l3',
          title: 'The Stay and Fight Option',
          duration: '15 min',
          type: 'instruction',
          description: 'Understand when staying to reform is the ethical choice.',
          available: true
        },
        {
          id: 'f-m10-l4',
          title: 'Decision Framework: Exit or Stay?',
          duration: '15 min',
          type: 'interactive',
          description: 'Apply a structured decision framework to complex scenarios.',
          available: true
        }
      ],
      assessment: {
        type: 'challenge',
        title: 'Exit Decision Analysis',
        description: 'Apply the full decision framework to a comprehensive case study.'
      }
    },
    {
      id: 'f-m11',
      week: 6,
      title: 'Foundations Synthesis',
      subtitle: 'Integration and Assessment',
      description: 'Integrate all foundational concepts and demonstrate mastery.',
      icon: GraduationCap,
      lessons: [
        {
          id: 'f-m11-l1',
          title: 'Concept Integration Review',
          duration: '25 min',
          type: 'instruction',
          description: 'Review and connect all foundational Exodology concepts.',
          available: true
        },
        {
          id: 'f-m11-l2',
          title: 'Comprehensive Flashcard Challenge',
          duration: '15 min',
          type: 'game',
          description: 'Master all key terms from the Foundations path.',
          available: true
        },
        {
          id: 'f-m11-l3',
          title: 'Final Case Study Analysis',
          duration: '30 min',
          type: 'interactive',
          description: 'Apply all frameworks to a comprehensive real world case.',
          available: true
        },
        {
          id: 'f-m11-l4',
          title: 'Reflection: Your Exodology Journey',
          duration: '15 min',
          type: 'reflection',
          description: 'Reflect on your learning and prepare for Applied Exodology.',
          available: true
        }
      ],
      assessment: {
        type: 'quiz',
        title: 'Foundations Final Assessment',
        description: 'Comprehensive assessment of all Foundations concepts.'
      }
    }
  ],
  certification: {
    name: 'Exodological Literacy',
    description: 'A Projxodus certificate of completion for EXO 101. Not college credit or a professional license.',
    requirements: [
      'Complete every lesson in all 11 modules, including the reflections',
      'Pass every module assessment (70% or higher)'
    ]
  }
}

// ============================================================================
// APPLIED EXODOLOGY - Complete Curriculum
// ============================================================================

const appliedPath: ExodologyPath = {
  id: 'applied',
  title: 'APPLIED EXODOLOGY',
  subtitle: 'Exodological Application',
  description: 'Designing and evaluating exit capable systems, with emphasis on decentralized food, water, and energy solutions.',
  level: 'Intermediate',
  duration: '8 weeks',
  heroEmoji: '🗺️',
  color: 'teal',
  gradient: 'from-teal-500 to-cyan-600',
  overview: 'Building on your foundational literacy, this intermediate path teaches you to design, evaluate, and support exit capable systems. You will learn practical skills for mapping dependencies, designing decentralized alternatives in food, water, and energy, and managing the complex realities of partial exits and hybrid systems. You will also work out what your designs cost and who pays for them, with real plans such as the Riverknoll Renewal housing proposal as worked examples. By the end, you should be able to give a community a careful first plan, and know where you still need expert help.',
  philosophy: 'Understanding is necessary but not sufficient. Exodology must be practiced: designing the alternative, finding the money and the people to build it, and supporting communities through the change.',
  whatYoullLearn: [
    'Map system dependencies and identify exit leverage points',
    'Design decentralized food production and distribution systems',
    'Develop water autonomy strategies for communities',
    'Plan energy microgrids and off grid solutions',
    'Navigate partial exits and hybrid system arrangements',
    'Measure and improve system autonomy and resilience'
  ],
  modules: [
    {
      id: 'a-m1',
      week: 1,
      title: 'Mapping Dependencies',
      subtitle: 'System Analysis for Exit',
      description: 'Learn practical methods for mapping and analyzing system dependencies.',
      icon: Network,
      lessons: [
        {
          id: 'a-m1-l1',
          title: 'Dependency Mapping Fundamentals',
          duration: '25 min',
          type: 'instruction',
          description: 'Learn the core methodology for mapping system dependencies.',
          learningObjectives: [
            'Create comprehensive dependency maps',
            'Identify critical nodes and single points of failure',
            'Analyze dependency chains and cascading risks'
          ],
          keyTerms: [
            { term: 'Dependency Map', definition: 'A visual representation of how a system relies on external inputs, services, and resources.' },
            { term: 'Critical Node', definition: 'A point in a dependency chain whose failure would cause system breakdown.' },
            { term: 'Exit Leverage Point', definition: 'A dependency that can be addressed to increase exit capability.' }
          ],
          available: true
        },
        {
          id: 'a-m1-l2',
          title: 'Identifying Lock in Mechanisms',
          duration: '20 min',
          type: 'instruction',
          description: 'Recognize structural features that create dependency lock in.',
          available: true
        },
        {
          id: 'a-m1-l3',
          title: 'Interactive: Build Your First Dependency Map',
          duration: '25 min',
          type: 'interactive',
          description: 'Create a dependency map for a real system you use.',
          available: true
        },
        {
          id: 'a-m1-l4',
          title: 'Prioritizing Exit Targets',
          duration: '20 min',
          type: 'instruction',
          description: 'Learn to prioritize which dependencies to address first.',
          available: true
        },
        {
          id: 'a-m1-l5',
          title: 'Drag and Drop: Dependency Classification',
          duration: '12 min',
          type: 'game',
          description: 'Classify dependencies by type, criticality, and addressability.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Dependency Mapping Project',
        description: 'Create a comprehensive dependency map for a system of your choice.'
      }
    },
    {
      id: 'a-m2',
      week: 1,
      title: 'Decentralized Food Systems',
      subtitle: 'Designing Food Autonomy',
      description: 'Design food production and distribution systems that enable community autonomy.',
      icon: Wheat,
      lessons: [
        {
          id: 'a-m2-l1',
          title: 'Principles of Food System Decentralization',
          duration: '22 min',
          type: 'instruction',
          description: 'Understand core principles for designing decentralized food systems.',
          available: true
        },
        {
          id: 'a-m2-l2',
          title: 'Local Production Strategies',
          duration: '25 min',
          type: 'instruction',
          description: 'Explore methods for increasing local food production capacity.',
          available: true
        },
        {
          id: 'a-m2-l3',
          title: 'Distribution and Access Design',
          duration: '20 min',
          type: 'instruction',
          description: 'Design distribution systems that ensure equitable access.',
          available: true
        },
        {
          id: 'a-m2-l4',
          title: 'Case Studies: Successful Food Networks',
          duration: '18 min',
          type: 'instruction',
          description: 'Learn from existing decentralized food initiatives.',
          available: true
        },
        {
          id: 'a-m2-l5',
          title: 'Design Challenge: Community Food System',
          duration: '30 min',
          type: 'interactive',
          description: 'Design a decentralized food system for a hypothetical community.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Food System Design',
        description: 'Design a complete decentralized food system proposal.'
      }
    },
    {
      id: 'a-m3',
      week: 2,
      title: 'Water Autonomy',
      subtitle: 'Designing Water Independence',
      description: 'Develop water autonomy strategies for individuals and communities.',
      icon: Droplet,
      lessons: [
        {
          id: 'a-m3-l1',
          title: 'Water Autonomy Principles',
          duration: '22 min',
          type: 'instruction',
          description: 'Understand principles for achieving water independence.',
          available: true
        },
        {
          id: 'a-m3-l2',
          title: 'Rainwater Harvesting Systems',
          duration: '25 min',
          type: 'instruction',
          description: 'Design effective rainwater collection and storage systems.',
          available: true
        },
        {
          id: 'a-m3-l3',
          title: 'Greywater and Blackwater Management',
          duration: '22 min',
          type: 'instruction',
          description: 'Implement water recycling and treatment systems.',
          available: true
        },
        {
          id: 'a-m3-l4',
          title: 'Commons Based Water Governance',
          duration: '20 min',
          type: 'instruction',
          description: 'Design governance structures for shared water resources.',
          available: true
        },
        {
          id: 'a-m3-l5',
          title: 'Water System Calculator',
          duration: '20 min',
          type: 'interactive',
          description: 'Calculate water needs and design appropriate systems.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Water Autonomy Plan',
        description: 'Develop a water autonomy plan for a given scenario.'
      }
    },
    {
      id: 'a-m4',
      week: 3,
      title: 'Energy Microgrids',
      subtitle: 'Designing Energy Independence',
      description: 'Design decentralized energy systems and microgrids for community resilience.',
      icon: Zap,
      lessons: [
        {
          id: 'a-m4-l1',
          title: 'Microgrid Fundamentals',
          duration: '25 min',
          type: 'instruction',
          description: 'Understand the architecture and components of microgrids.',
          keyTerms: [
            { term: 'Microgrid', definition: 'A local energy grid that can operate independently or in conjunction with the main grid.' },
            { term: 'Islanding', definition: 'The ability of a microgrid to disconnect from the main grid and operate autonomously.' },
            { term: 'Load Balancing', definition: 'Managing energy supply and demand within a local system.' }
          ],
          available: true
        },
        {
          id: 'a-m4-l2',
          title: 'Renewable Generation Options',
          duration: '22 min',
          type: 'instruction',
          description: 'Evaluate solar, wind, hydro, and other renewable options for local generation.',
          available: true
        },
        {
          id: 'a-m4-l3',
          title: 'Storage and Distribution',
          duration: '22 min',
          type: 'instruction',
          description: 'Design energy storage and distribution for resilient microgrids.',
          available: true
        },
        {
          id: 'a-m4-l4',
          title: 'Microgrid Economics and Governance',
          duration: '20 min',
          type: 'instruction',
          description: 'Develop economic models and governance for community energy.',
          available: true
        },
        {
          id: 'a-m4-l5',
          title: 'Microgrid Design Tool',
          duration: '25 min',
          type: 'interactive',
          description: 'Use an interactive tool to design a basic microgrid.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Microgrid Design Project',
        description: 'Design a complete microgrid for a community scenario.'
      }
    },
    {
      id: 'a-m5',
      week: 4,
      title: 'Hybrid Systems',
      subtitle: 'Managing Partial Exits',
      description: 'Navigate the complexities of partial exits and hybrid system arrangements.',
      icon: Layers,
      lessons: [
        {
          id: 'a-m5-l1',
          title: 'The Reality of Partial Exit',
          duration: '22 min',
          type: 'instruction',
          description: 'Understand why full exit is often impractical and how to manage partial transitions.',
          available: true
        },
        {
          id: 'a-m5-l2',
          title: 'Designing Hybrid Arrangements',
          duration: '20 min',
          type: 'instruction',
          description: 'Create effective hybrid systems that combine independent and connected elements.',
          available: true
        },
        {
          id: 'a-m5-l3',
          title: 'Managing Dual Dependencies',
          duration: '18 min',
          type: 'instruction',
          description: 'Navigate the complexities of operating in two systems simultaneously.',
          available: true
        },
        {
          id: 'a-m5-l4',
          title: 'Transition Pathways',
          duration: '20 min',
          type: 'instruction',
          description: 'Design gradual transition pathways from hybrid to full autonomy.',
          available: true
        },
        {
          id: 'a-m5-l5',
          title: 'Hybrid System Simulator',
          duration: '20 min',
          type: 'interactive',
          description: 'Simulate different hybrid system configurations and their outcomes.',
          available: true
        }
      ],
      assessment: {
        type: 'challenge',
        title: 'Hybrid System Design',
        description: 'Design an optimal hybrid system for a complex scenario.'
      }
    },
    {
      id: 'a-m6',
      week: 5,
      title: 'Failure Modes',
      subtitle: 'Anticipating and Preventing Failure',
      description: 'Learn to anticipate, prevent, and recover from exit system failures.',
      icon: AlertTriangle,
      lessons: [
        {
          id: 'a-m6-l1',
          title: 'Common Exit System Failures',
          duration: '22 min',
          type: 'instruction',
          description: 'Study common failure patterns in exit oriented systems.',
          available: true
        },
        {
          id: 'a-m6-l2',
          title: 'Designing for Resilience',
          duration: '22 min',
          type: 'instruction',
          description: 'Build systems that can withstand and recover from failures.',
          available: true
        },
        {
          id: 'a-m6-l3',
          title: 'Reentry Planning',
          duration: '18 min',
          type: 'instruction',
          description: 'Plan for the possibility of needing to reenter the original system.',
          available: true
        },
        {
          id: 'a-m6-l4',
          title: 'Failure Scenario Analysis',
          duration: '20 min',
          type: 'interactive',
          description: 'Analyze potential failure scenarios and design mitigations.',
          available: true
        }
      ],
      assessment: {
        type: 'challenge',
        title: 'Resilience Assessment',
        description: 'Assess and improve the resilience of a system design.'
      }
    },
    {
      id: 'a-m7',
      week: 6,
      title: 'Measuring Autonomy',
      subtitle: 'Quantifying Independence',
      description: 'Develop metrics and methods for measuring system autonomy and resilience.',
      icon: BarChart3,
      lessons: [
        {
          id: 'a-m7-l1',
          title: 'Autonomy Metrics Framework',
          duration: '22 min',
          type: 'instruction',
          description: 'Learn standardized metrics for measuring system independence.',
          keyTerms: [
            { term: 'Autonomy Index', definition: 'A composite measure of a system\'s ability to function independently.' },
            { term: 'Resilience Score', definition: 'A measure of a system\'s ability to maintain function under stress.' },
            { term: 'Dependency Ratio', definition: 'The proportion of system function that relies on external inputs.' }
          ],
          available: true
        },
        {
          id: 'a-m7-l2',
          title: 'Resilience Assessment Methods',
          duration: '20 min',
          type: 'instruction',
          description: 'Apply methods for assessing system resilience.',
          available: true
        },
        {
          id: 'a-m7-l3',
          title: 'Tracking Progress Over Time',
          duration: '18 min',
          type: 'instruction',
          description: 'Monitor and report on autonomy progress.',
          available: true
        },
        {
          id: 'a-m7-l4',
          title: 'Autonomy Calculator',
          duration: '20 min',
          type: 'interactive',
          description: 'Calculate autonomy metrics for a system.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Autonomy Assessment Report',
        description: 'Produce a comprehensive autonomy assessment for a system.'
      }
    },
    {
      id: 'a-m8',
      week: 7,
      title: 'Community Scale Application',
      subtitle: 'Advising Real Projects',
      description: 'Apply all skills to community scale exit projects.',
      icon: Users,
      lessons: [
        {
          id: 'a-m8-l1',
          title: 'Community Assessment',
          duration: '25 min',
          type: 'instruction',
          description: 'Learn to assess community readiness and capacity for exit projects.',
          available: true
        },
        {
          id: 'a-m8-l2',
          title: 'Stakeholder Engagement',
          duration: '22 min',
          type: 'instruction',
          description: 'Engage diverse stakeholders in exit planning.',
          available: true
        },
        {
          id: 'a-m8-l3',
          title: 'Implementation Planning',
          duration: '22 min',
          type: 'instruction',
          description: 'Create actionable implementation plans for communities.',
          available: true
        },
        {
          id: 'a-m8-l4',
          title: 'Advisory Role Play',
          duration: '25 min',
          type: 'interactive',
          description: 'Practice advising a community through a simulated consultation.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Community Advisory Plan',
        description: 'Develop a complete advisory plan for a community project.'
      }
    },
    {
      id: 'a-m9',
      week: 8,
      title: 'Applied Synthesis',
      subtitle: 'Integration and Assessment',
      description: 'Integrate all applied skills and demonstrate practical competence.',
      icon: GraduationCap,
      lessons: [
        {
          id: 'a-m9-l1',
          title: 'Skills Integration Review',
          duration: '25 min',
          type: 'instruction',
          description: 'Review and connect all applied Exodology skills.',
          available: true
        },
        {
          id: 'a-m9-l2',
          title: 'Comprehensive Design Challenge',
          duration: '40 min',
          type: 'interactive',
          description: 'Design a complete multisystem exit plan for a community.',
          available: true
        },
        {
          id: 'a-m9-l3',
          title: 'Peer Review Exercise',
          duration: '25 min',
          type: 'interactive',
          description: 'Review and provide feedback on peer designs.',
          available: true
        },
        {
          id: 'a-m9-l4',
          title: 'Reflection: Your Applied Practice',
          duration: '15 min',
          type: 'reflection',
          description: 'Reflect on your development as an applied Exodologist.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Applied Exodology Portfolio',
        description: 'Submit a portfolio demonstrating applied Exodology competence.'
      }
    }
  ],
  certification: {
    name: 'Exodological Application',
    description: 'A Projxodus certificate of completion for EXO 201. Not college credit or a professional license.',
    requirements: [
      'Complete every lesson in all 9 modules',
      'Pass every module assessment (70% or higher)',
      'Design exercises are self-checked; there is no project submission yet'
    ]
  }
}

// ============================================================================
// STRATEGIC EXODOLOGY - Complete Curriculum
// ============================================================================

const strategicPath: ExodologyPath = {
  id: 'strategic',
  title: 'STRATEGIC EXODOLOGY',
  subtitle: 'Exodological Stewardship',
  description: 'Guiding large scale, ethical transitions and policy aware exits without causing instability or harm.',
  level: 'Advanced',
  duration: '10 weeks',
  heroEmoji: '🎯',
  color: 'purple',
  gradient: 'from-purple-500 to-indigo-600',
  overview: 'This advanced path prepares you to guide large scale, ethical transitions at the regional, national, and sector levels. You will learn to work with policy and the people who hold power, earn their trust through careful stewardship, address equity and justice concerns, manage risks and backlash, and design exit compatible institutions. The path culminates in a capstone project where you design a complete Exodology transition plan.',
  philosophy: 'Strategic Exodology is about stewardship, guiding transitions that protect the vulnerable, maintain stability, and create lasting alternatives.',
  whatYoullLearn: [
    'Apply Exodology at regional and national scales',
    'Navigate policy and governance considerations',
    'Address equity, justice, and access in transitions',
    'Manage risks, backlash, and unintended consequences',
    'Design exit compatible institutions and governance',
    'Guide mass transitions without causing collapse'
  ],
  modules: [
    {
      id: 's-m1',
      week: 1,
      title: 'Exodology at Scale',
      subtitle: 'Regional and National Transitions',
      description: 'Apply Exodology principles to large scale system transitions.',
      icon: Globe,
      lessons: [
        {
          id: 's-m1-l1',
          title: 'Scaling Exodology',
          duration: '25 min',
          type: 'instruction',
          description: 'Understand how Exodology principles apply differently at larger scales.',
          learningObjectives: [
            'Identify scale-specific considerations in Exodology',
            'Analyze regional and national exit scenarios',
            'Apply scalar frameworks to complex transitions'
          ],
          available: true
        },
        {
          id: 's-m1-l2',
          title: 'Regional Transition Dynamics',
          duration: '22 min',
          type: 'instruction',
          description: 'Understand the unique dynamics of regional scale transitions.',
          available: true
        },
        {
          id: 's-m1-l3',
          title: 'National Scale Considerations',
          duration: '25 min',
          type: 'instruction',
          description: 'Navigate the complexities of national level system transitions.',
          available: true
        },
        {
          id: 's-m1-l4',
          title: 'Case Study: National Energy Transitions',
          duration: '22 min',
          type: 'instruction',
          description: 'Analyze successful and failed national energy transitions.',
          available: true
        },
        {
          id: 's-m1-l5',
          title: 'Scale Assessment Tool',
          duration: '20 min',
          type: 'interactive',
          description: 'Determine appropriate scale for different exit strategies.',
          available: true
        }
      ],
      assessment: {
        type: 'challenge',
        title: 'Scale Analysis',
        description: 'Analyze the scale implications for a given transition scenario.'
      }
    },
    {
      id: 's-m2',
      week: 2,
      title: 'Policy and Governance',
      subtitle: 'Working Within and Beyond Systems',
      description: 'Navigate policy considerations and governance structures in large scale transitions.',
      icon: Building,
      lessons: [
        {
          id: 's-m2-l1',
          title: 'Policy Landscapes for Exit',
          duration: '25 min',
          type: 'instruction',
          description: 'Understand how policy environments enable or constrain exit.',
          available: true
        },
        {
          id: 's-m2-l2',
          title: 'Working With Existing Governance',
          duration: '22 min',
          type: 'instruction',
          description: 'Navigate existing governance structures during transitions.',
          available: true
        },
        {
          id: 's-m2-l3',
          title: 'Exit Compatible Policy Design',
          duration: '22 min',
          type: 'instruction',
          description: 'Design policies that enable rather than prevent exit.',
          available: true
        },
        {
          id: 's-m2-l4',
          title: 'Regulatory Navigation',
          duration: '20 min',
          type: 'instruction',
          description: 'Work within regulatory frameworks while pursuing exit.',
          available: true
        },
        {
          id: 's-m2-l5',
          title: 'Policy Analysis Simulation',
          duration: '25 min',
          type: 'interactive',
          description: 'Analyze policy implications for a transition scenario.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Policy Brief',
        description: 'Write a policy brief for an exit enabling policy proposal.'
      }
    },
    {
      id: 's-m3',
      week: 3,
      title: 'Equity and Justice',
      subtitle: 'Fair Transitions',
      description: 'Ensure equity, justice, and access in large scale transitions.',
      icon: Scale,
      lessons: [
        {
          id: 's-m3-l1',
          title: 'Justice Frameworks for Exit',
          duration: '25 min',
          type: 'instruction',
          description: 'Apply justice frameworks to Exodology practice.',
          keyTerms: [
            { term: 'Just Transition', definition: 'A transition that protects the rights and wellbeing of all affected parties.' },
            { term: 'Exit Equity', definition: 'Equal access to exit opportunities across different groups.' },
            { term: 'Transition Burden', definition: 'The costs and difficulties experienced by those undergoing transition.' }
          ],
          available: true
        },
        {
          id: 's-m3-l2',
          title: 'Who Bears Transition Costs?',
          duration: '22 min',
          type: 'instruction',
          description: 'Analyze and address the distribution of transition burdens.',
          available: true
        },
        {
          id: 's-m3-l3',
          title: 'Access and Inclusion',
          duration: '22 min',
          type: 'instruction',
          description: 'Ensure exit alternatives are accessible to all.',
          available: true
        },
        {
          id: 's-m3-l4',
          title: 'Protecting Vulnerable Populations',
          duration: '20 min',
          type: 'instruction',
          description: 'Design protections for those most vulnerable during transitions.',
          available: true
        },
        {
          id: 's-m3-l5',
          title: 'Equity Assessment Tool',
          duration: '20 min',
          type: 'interactive',
          description: 'Assess the equity implications of a transition plan.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Equity Impact Assessment',
        description: 'Complete an equity impact assessment for a transition scenario.'
      }
    },
    {
      id: 's-m4',
      week: 4,
      title: 'Risk and Backlash',
      subtitle: 'Managing Resistance',
      description: 'Anticipate and manage risks, backlash, and unintended consequences.',
      icon: AlertTriangle,
      lessons: [
        {
          id: 's-m4-l1',
          title: 'Risk Typology for Transitions',
          duration: '25 min',
          type: 'instruction',
          description: 'Understand the types of risks inherent in large scale transitions.',
          available: true
        },
        {
          id: 's-m4-l2',
          title: 'Sources of Backlash',
          duration: '22 min',
          type: 'instruction',
          description: 'Identify who resists transitions and why.',
          available: true
        },
        {
          id: 's-m4-l3',
          title: 'Mitigating Unintended Consequences',
          duration: '22 min',
          type: 'instruction',
          description: 'Anticipate and address unintended effects of transitions.',
          available: true
        },
        {
          id: 's-m4-l4',
          title: 'Communication and Stakeholder Management',
          duration: '20 min',
          type: 'instruction',
          description: 'Communicate effectively to reduce resistance.',
          available: true
        },
        {
          id: 's-m4-l5',
          title: 'Risk Scenario Planning',
          duration: '25 min',
          type: 'interactive',
          description: 'Develop risk mitigation strategies for complex scenarios.',
          available: true
        }
      ],
      assessment: {
        type: 'challenge',
        title: 'Risk Management Plan',
        description: 'Develop a comprehensive risk management plan.'
      }
    },
    {
      id: 's-m5',
      week: 5,
      title: 'Mass Transitions',
      subtitle: 'Scaling Without Collapse',
      description: 'Guide mass transitions while maintaining stability and continuity.',
      icon: Users,
      lessons: [
        {
          id: 's-m5-l1',
          title: 'Mass Transition Dynamics',
          duration: '25 min',
          type: 'instruction',
          description: 'Understand the unique challenges of mass system departures.',
          available: true
        },
        {
          id: 's-m5-l2',
          title: 'Maintaining Stability During Transition',
          duration: '22 min',
          type: 'instruction',
          description: 'Strategies for preventing destabilization.',
          available: true
        },
        {
          id: 's-m5-l3',
          title: 'Coordination at Scale',
          duration: '22 min',
          type: 'instruction',
          description: 'Coordinate multiple actors and initiatives.',
          available: true
        },
        {
          id: 's-m5-l4',
          title: 'Infrastructure Continuity',
          duration: '20 min',
          type: 'instruction',
          description: 'Maintain essential infrastructure during transitions.',
          available: true
        },
        {
          id: 's-m5-l5',
          title: 'Mass Transition Simulation',
          duration: '30 min',
          type: 'interactive',
          description: 'Simulate coordinating a mass transition scenario.',
          available: true
        }
      ],
      assessment: {
        type: 'challenge',
        title: 'Mass Transition Plan',
        description: 'Design a coordination plan for a mass transition.'
      }
    },
    {
      id: 's-m6',
      week: 6,
      title: 'Exit Compatible Institutions',
      subtitle: 'Designing for Departure',
      description: 'Design institutions and governance structures that enable rather than prevent exit.',
      icon: Building,
      lessons: [
        {
          id: 's-m6-l1',
          title: 'Institutional Lock in Analysis',
          duration: '22 min',
          type: 'instruction',
          description: 'Analyze how institutions create dependency and lock in.',
          available: true
        },
        {
          id: 's-m6-l2',
          title: 'Exit Enabling Governance',
          duration: '25 min',
          type: 'instruction',
          description: 'Design governance that supports rather than prevents transition.',
          available: true
        },
        {
          id: 's-m6-l3',
          title: 'Transition Ready Organizations',
          duration: '22 min',
          type: 'instruction',
          description: 'Build organizations that can evolve and transition.',
          available: true
        },
        {
          id: 's-m6-l4',
          title: 'Institutional Design Workshop',
          duration: '30 min',
          type: 'interactive',
          description: 'Design an exit compatible institutional structure.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Institutional Design',
        description: 'Design an exit compatible institution for a given context.'
      }
    },
    {
      id: 's-m7',
      week: 7,
      title: 'Long term Stewardship',
      subtitle: 'Sustaining Transitions',
      description: 'Ensure long term success and sustainability of transitions.',
      icon: Heart,
      lessons: [
        {
          id: 's-m7-l1',
          title: 'Stewardship Principles',
          duration: '22 min',
          type: 'instruction',
          description: 'Understand the principles of long term transition stewardship.',
          available: true
        },
        {
          id: 's-m7-l2',
          title: 'Generational Transitions',
          duration: '20 min',
          type: 'instruction',
          description: 'Plan for transitions that span generations.',
          available: true
        },
        {
          id: 's-m7-l3',
          title: 'Measuring Long term Success',
          duration: '20 min',
          type: 'instruction',
          description: 'Define and measure success over extended timeframes.',
          available: true
        },
        {
          id: 's-m7-l4',
          title: 'Adaptive Management',
          duration: '22 min',
          type: 'instruction',
          description: 'Adapt transition strategies as conditions change.',
          available: true
        },
        {
          id: 's-m7-l5',
          title: 'Stewardship Planning',
          duration: '25 min',
          type: 'interactive',
          description: 'Develop a long term stewardship plan.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Stewardship Framework',
        description: 'Develop a comprehensive stewardship framework.'
      }
    },
    {
      id: 's-m8',
      week: 8,
      title: 'Strategic Integration',
      subtitle: 'Connecting All Elements',
      description: 'Integrate all strategic elements into coherent transition leadership.',
      icon: Puzzle,
      lessons: [
        {
          id: 's-m8-l1',
          title: 'Strategic Framework Integration',
          duration: '25 min',
          type: 'instruction',
          description: 'Connect all strategic Exodology elements.',
          available: true
        },
        {
          id: 's-m8-l2',
          title: 'Leadership in Transitions',
          duration: '22 min',
          type: 'instruction',
          description: 'Develop leadership skills for transition guidance.',
          available: true
        },
        {
          id: 's-m8-l3',
          title: 'Strategic Communication',
          duration: '20 min',
          type: 'instruction',
          description: 'Communicate strategically throughout transitions.',
          available: true
        },
        {
          id: 's-m8-l4',
          title: 'Integration Challenge',
          duration: '30 min',
          type: 'interactive',
          description: 'Apply all strategic elements to a complex scenario.',
          available: true
        }
      ],
      assessment: {
        type: 'challenge',
        title: 'Strategic Integration Assessment',
        description: 'Demonstrate integrated strategic thinking.'
      }
    },
    {
      id: 's-m9',
      week: 9,
      title: 'Capstone Preparation',
      subtitle: 'Planning Your Transition Design',
      description: 'Prepare for the capstone project by selecting and scoping your transition plan.',
      icon: Target,
      lessons: [
        {
          id: 's-m9-l1',
          title: 'Selecting Your Capstone Focus',
          duration: '20 min',
          type: 'instruction',
          description: 'Choose a community, region, or sector for your transition plan.',
          available: true
        },
        {
          id: 's-m9-l2',
          title: 'Research and Context Development',
          duration: '30 min',
          type: 'interactive',
          description: 'Research your chosen context in depth.',
          available: true
        },
        {
          id: 's-m9-l3',
          title: 'Scoping Your Plan',
          duration: '25 min',
          type: 'instruction',
          description: 'Define the scope and boundaries of your transition plan.',
          available: true
        },
        {
          id: 's-m9-l4',
          title: 'Capstone Proposal Development',
          duration: '30 min',
          type: 'interactive',
          description: 'Develop your capstone proposal for feedback.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Capstone Proposal',
        description: 'Submit your capstone proposal for review and feedback.'
      }
    },
    {
      id: 's-m10',
      week: 10,
      title: 'Capstone Project',
      subtitle: 'Complete Transition Plan',
      description: 'Design a complete Exodology transition plan for a community, region, or sector.',
      icon: Award,
      lessons: [
        {
          id: 's-m10-l1',
          title: 'Capstone Work Session 1',
          duration: '60 min',
          type: 'interactive',
          description: 'Develop dependency analysis and exit strategy.',
          available: true
        },
        {
          id: 's-m10-l2',
          title: 'Capstone Work Session 2',
          duration: '60 min',
          type: 'interactive',
          description: 'Design governance and implementation plan.',
          available: true
        },
        {
          id: 's-m10-l3',
          title: 'Capstone Work Session 3',
          duration: '60 min',
          type: 'interactive',
          description: 'Complete equity analysis and risk mitigation.',
          available: true
        },
        {
          id: 's-m10-l4',
          title: 'Final Presentation Preparation',
          duration: '30 min',
          type: 'interactive',
          description: 'Prepare your capstone for presentation.',
          available: true
        }
      ],
      assessment: {
        type: 'project',
        title: 'Capstone Submission',
        description: 'Submit your complete Exodology transition plan.'
      }
    }
  ],
  certification: {
    name: 'Exodological Stewardship',
    description: 'A Projxodus certificate of completion for EXO 301. Not college credit or a professional license.',
    requirements: [
      'Complete every lesson in all 10 modules',
      'Pass every module assessment (70% or higher)',
      'The capstone is self-checked; there is no submission or review yet'
    ]
  },
  capstone: {
    title: 'Complete Exodology Transition Plan',
    description: 'Design a transition plan for a community, region, or sector that uses what you learned across the Strategic course.',
    deliverables: [
      'Comprehensive dependency analysis of current systems',
      'Detailed exit strategy with phased implementation',
      'Alternative system designs (food, water, energy)',
      'Governance and institutional framework',
      'Equity impact assessment and mitigation plan',
      'Risk analysis and management strategy',
      'Long term stewardship plan',
      'Executive summary and presentation'
    ]
  }
}

// ============================================================================
// PATH LOOKUP
const masteryPath: ExodologyPath = {
  id: 'mastery',
  title: 'EXODOLOGY MASTERY',
  subtitle: 'Exodology Research and Capstone',
  description: 'Lead a real project with the people it serves, test what you believe with evidence, and present it in public.',
  level: 'Master',
  duration: '15 weeks',
  heroEmoji: '🎓',
  color: 'blue',
  gradient: 'from-blue-500 to-indigo-600',
  overview: 'EXO 401 is the capstone. In a team of three to five, with a coach who meets you every week, you lead a real project on Projxodus with the people it serves. Residents and neighbors join as design partners, not as subjects. You turn what you care about into questions evidence can answer, listen in the field with consent and care, change your plan when the evidence says so, design together with residents, write a stewardship proposal, and present the work in public with them at the end.',
  philosophy: 'Mastery is not knowing every answer. It is being honest about what you believe, testing it with the people it affects, and building with them in the open.',
  whatYoullLearn: [
    'Choose a real, wanted project and set up a team that works',
    'Turn beliefs into research questions and test the riskiest ones first',
    'Interview and survey people ethically, with informed consent',
    'Tell evidence from claims and cite sources anyone can check',
    'Run design sessions where residents make real choices',
    'Write a stewardship proposal and present it in public with residents'
  ],
  modules: [
    { id: 'm-m1', week: 1, title: 'Pick the Project', subtitle: 'Team, Coach and Weekly Rhythm', description: 'How the capstone runs, choosing a project worth a semester, and writing your team contract.', icon: Users, lessons: [] },
    { id: 'm-m2', week: 2, title: 'Learning Plan', subtitle: 'Research, Not Advocacy', description: 'List the beliefs your project rests on and plan how to test the riskiest ones with residents.', icon: Lightbulb, lessons: [] },
    { id: 'm-m3', week: 3, title: 'Listening in the Field', subtitle: 'Interviews, Surveys and Ethics', description: 'Structured conversations with residents and partners, kept in a contact sheet and a tally.', icon: Heart, lessons: [] },
    { id: 'm-m4', week: 5, title: 'Working with Evidence', subtitle: 'Sources, Claims and Weekly Updates', description: 'Find good sources, cite them so anyone can check, and report honestly to your coach every week.', icon: FileText, lessons: [] },
    { id: 'm-m5', week: 7, title: 'Midpoint Report', subtitle: 'What Held Up and What Changed', description: 'A table of which beliefs held up and which did not, and how the plan changed because of it.', icon: BarChart3, lessons: [] },
    { id: 'm-m6', week: 9, title: 'Design with Residents', subtitle: 'Design Sessions', description: 'At least two design sessions where residents shape the plan, with the loop closed after each one.', icon: Puzzle, lessons: [] },
    { id: 'm-m7', week: 11, title: 'Stewardship Proposal', subtitle: 'Need, People, Design, Budget, Governance, Risks', description: 'Build the proposal piece by piece over several weeks and check it against the rubric.', icon: Shield, lessons: [] },
    { id: 'm-m8', week: 14, title: 'Community Showcase', subtitle: 'Present, Write and Publish', description: 'Present in public with residents, write the final paper, publish a portfolio and your own Exodology Model.', icon: Award, lessons: [] }
  ],
  certification: {
    name: 'Master Exodologist',
    description: 'A Projxodus certificate. Not college credit or a professional license.',
    requirements: [
      'Hold the EXO 101, EXO 201 and EXO 301 certificates',
      'Complete every lesson in all 8 modules',
      'Capstone review by people is not set up yet, so for now the capstone is self checked'
    ]
  },
  capstone: {
    title: 'A Real Initiative, Built with the People It Serves',
    description: 'Your team leaves with a live Projxodus initiative others can join, a public portfolio, and each member\'s own written model of Exodology.',
    deliverables: [
      'Team contract and learning plan',
      'Weekly written updates to your coach',
      'Contact sheet and tally from field listening',
      'Midpoint report',
      'Notes from at least two design sessions with residents',
      'Stewardship proposal',
      'Community showcase presentation',
      'Final paper, portfolio and your Exodology Model'
    ]
  }
}

// ============================================================================

const pathsData: Record<string, ExodologyPath> = {
  'foundations': foundationsPath,
  'applied': appliedPath,
  'strategic': strategicPath,
  'mastery': masteryPath
}

// ============================================================================
// PAGE COMPONENT
// ============================================================================

// Static class names per path color: Tailwind only generates classes it can read in full
const PATH_STYLES: Record<string, { text: string; icon: string; soft: string; border: string; line: string; glow: string; title: string; Icon: typeof Compass }> = {
  amber: { text: 'text-amber-600', icon: 'text-amber-500', soft: 'bg-amber-500/10', border: 'border-amber-500/40', line: 'bg-amber-500/30', glow: 'bg-amber-500/15', title: 'from-amber-300 to-orange-400', Icon: Compass },
  teal: { text: 'text-teal-600', icon: 'text-teal-500', soft: 'bg-teal-500/10', border: 'border-teal-500/40', line: 'bg-teal-500/30', glow: 'bg-teal-500/15', title: 'from-teal-300 to-cyan-400', Icon: Map },
  purple: { text: 'text-purple-600', icon: 'text-purple-500', soft: 'bg-purple-500/10', border: 'border-purple-500/40', line: 'bg-purple-500/30', glow: 'bg-purple-500/15', title: 'from-purple-300 to-indigo-400', Icon: Target },
  blue: { text: 'text-blue-600', icon: 'text-blue-500', soft: 'bg-blue-500/10', border: 'border-blue-500/40', line: 'bg-blue-500/30', glow: 'bg-blue-500/15', title: 'from-blue-300 to-indigo-400', Icon: GraduationCap },
}

// Type for progress data
type LessonProgressData = {
  lessonId: string
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'
}

export default function ExodologyPathPage() {
  const params = useParams()
  const pathId = params.pathId as string
  // Applied and Strategic use the merged outline (lib/exodology/mergedOutline.ts):
  // each module lists its existing and new lessons in order, and interactive
  // tools still in development are shown but not openable.
  const basePath = pathsData[pathId]
  const path = basePath && {
    ...basePath,
    modules: basePath.modules.map((m) => {
      const merged = getMergedModuleLessons(m.id)
      if (!merged) return m
      return {
        ...m,
        lessons: merged.map((l) => ({ ...(m.lessons.find((x) => x.id === l.id && x.title === l.title) ?? {}), ...l })) as unknown as typeof m.lessons,
      }
    }),
  }
  const course = getCourseByPath(pathId)
  const studyHours = basePath ? getPathStudyHoursLabel(pathId as CertPathId) : ''
  const { data: session } = useSession()
  // The look-only preview (preview deployments only) opens the lessons without an account
  const [demo, setDemo] = useState(false)
  useEffect(() => setDemo(isExodologyDemo()), [])
  const seated = Boolean(session) || demo
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set())
  // A link like ?module=f-m3&tab=discussion (from My Exodology) opens that module at that tab
  const [linkedModule, setLinkedModule] = useState<{ id: string; tab?: 'notebook' | 'discussion' | 'practice' } | null>(null)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const id = params.get('module')
    if (!id || !/^[a-z]-m\d+$/.test(id)) return
    const tab = params.get('tab')
    setLinkedModule({ id, tab: tab === 'notebook' || tab === 'discussion' || tab === 'practice' ? tab : undefined })
    setExpandedModules((prev) => new Set(prev).add(id))
    const timer = window.setTimeout(() => {
      document.getElementById(`module-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 350)
    return () => window.clearTimeout(timer)
  }, [])
  const [userProgress, setUserProgress] = useState<LessonProgressData[]>([])
  const [progressLoading, setProgressLoading] = useState(false)

  // Fetch user progress
  useEffect(() => {
    async function fetchProgress() {
      if (!session?.user) return
      setProgressLoading(true)
      try {
        const res = await fetch(`/api/exodology/progress?pathId=${pathId}`)
        if (res.ok) {
          const data = await res.json()
          setUserProgress(data.progress || [])
        }
      } catch (error) {
        console.error('Error fetching progress:', error)
      } finally {
        setProgressLoading(false)
      }
    }
    fetchProgress()
  }, [session, pathId])

  if (!path) {
    notFound()
  }

  // Helper to check if a lesson is completed
  const isLessonCompleted = (lessonId: string) => {
    return userProgress.some((p: LessonProgressData) => p.lessonId === lessonId && p.status === 'COMPLETED')
  }

  // Helper to check if a lesson is in progress
  const isLessonInProgress = (lessonId: string) => {
    return userProgress.some((p: LessonProgressData) => p.lessonId === lessonId && p.status === 'IN_PROGRESS')
  }

  // Get first incomplete lesson for "Continue Learning"
  const getNextLesson = () => {
    for (const courseModule of path.modules) {
      for (const lesson of courseModule.lessons) {
        if (!isLessonCompleted(lesson.id)) {
          return lesson.id
        }
      }
    }
    return path.modules[0]?.lessons[0]?.id || 'f-m1-l1'
  }

  // Calculate completion stats
  const completedCount = userProgress.filter((p: LessonProgressData) => p.status === 'COMPLETED').length
  const hasProgress = completedCount > 0

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => {
      const next = new Set(prev)
      if (next.has(moduleId)) {
        next.delete(moduleId)
      } else {
        next.add(moduleId)
      }
      return next
    })
  }

  const accent = PATH_STYLES[path.color] ?? PATH_STYLES.amber
  const totalLessons = path.modules.reduce((acc, m) => acc + m.lessons.length, 0)
  const totalModules = path.modules.length

  // Group modules by week
  const modulesByWeek = path.modules.reduce((acc, courseModule) => {
    if (!acc[courseModule.week]) acc[courseModule.week] = []
    acc[courseModule.week].push(courseModule)
    return acc
  }, {} as Record<number, Module[]>)

  const getLessonIcon = (type: Lesson['type']) => {
    switch (type) {
      case 'instruction': return BookOpen
      case 'interactive': return Play
      case 'reflection': return Lightbulb
      case 'game': return Gamepad2
      case 'assessment': return FileText
      default: return BookOpen
    }
  }

  const getLessonColor = (type: Lesson['type']) => {
    switch (type) {
      case 'instruction': return 'text-blue-500'
      case 'interactive': return 'text-purple-500'
      case 'reflection': return 'text-amber-500'
      case 'game': return 'text-green-500'
      case 'assessment': return 'text-red-500'
      default: return 'text-gray-500'
    }
  }

  // Calculate module completion
  const getModuleProgress = (courseModule: Module) => {
    const completedInModule = courseModule.lessons.filter(lesson => isLessonCompleted(lesson.id)).length
    return {
      completed: completedInModule,
      total: courseModule.lessons.length,
      percentage: courseModule.lessons.length > 0 ? (completedInModule / courseModule.lessons.length) * 100 : 0
    }
  }

  // Progress Ring Component
  const ProgressRing = ({ progress, size = 40, strokeWidth = 3 }: { progress: number; size?: number; strokeWidth?: number }) => {
    const radius = (size - strokeWidth) / 2
    const circumference = radius * 2 * Math.PI
    const offset = circumference - (progress / 100) * circumference

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            className="text-[var(--muted)]"
            strokeWidth={strokeWidth}
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          <circle
            className={progress === 100 ? 'text-green-500' : accent.icon}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          {progress === 100 ? (
            <CheckCircle2 className="w-4 h-4 text-green-500" />
          ) : (
            <span className="text-[10px] font-bold text-[var(--foreground)]">
              {Math.round(progress)}%
            </span>
          )}
        </div>
      </div>
    )
  }

  const moduleIndex = (id: string) => path.modules.findIndex((m) => m.id === id)
  const checkPassed = (moduleId: string) => isLessonCompleted(`${moduleId}-assessment`)
  const nextLessonId = hasProgress ? getNextLesson() : (path.modules[0]?.lessons[0]?.id || 'f-m1-l1')
  const nextLessonModule = path.modules.find((m) => m.lessons.some((l) => l.id === nextLessonId))
  const nextLessonTitle = nextLessonModule?.lessons.find((l) => l.id === nextLessonId)?.title
  const coursePct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0
  const openModule = (id: string) => {
    setExpandedModules((prev) => new Set(prev).add(id))
    window.setTimeout(() => document.getElementById(`module-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }
  const glass = 'rounded-2xl border border-[var(--border)] bg-[var(--card)]/85'
  const toc = (
  <ol className="max-h-[60vh] overflow-y-auto border-t border-[var(--border)] py-1 lg:max-h-[calc(100vh-12rem)]">
    {path.modules.map((m, i) => {
      const p = getModuleProgress(m)
      const isNext = nextLessonModule?.id === m.id
      const done = p.total > 0 && p.completed === p.total && (!m.assessment || checkPassed(m.id))
      return (
        <li key={m.id}>
          <button
            type="button"
            onClick={() => openModule(m.id)}
            className={`no-min-size flex w-full items-center gap-2.5 px-4 py-2 text-left transition-colors hover:bg-[var(--muted)]/50 ${isNext ? 'bg-[var(--muted)]/40' : ''}`}
          >
            {done
              ? <CheckCircle2 className="h-4 w-4 flex-none text-teal-500" aria-label="Done" />
              : <span className={`flex h-4 w-4 flex-none items-center justify-center rounded-full border text-[9px] font-semibold tabular-nums ${isNext ? `${accent.border} ${accent.text}` : 'border-[var(--border)] text-[var(--muted-foreground)]'}`}>{i + 1}</span>}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-medium text-[var(--foreground)]">{m.title}</span>
              <span className="block text-[11px] text-[var(--muted-foreground)]">Week {m.week}{seated && p.total ? ` · ${p.completed}/${p.total}` : ''}</span>
            </span>
          </button>
        </li>
      )
    })}
  </ol>
  )
  const LESSON_KIND: Record<string, string> = {
    instruction: 'Reading', interactive: 'Interactive', reflection: 'Reflection', game: 'Game', assessment: 'Check', tool: 'Tool, in development',
  }

  return (
    <div className="exo-classroom min-h-screen">
      <ExodologyBackdrop />
      <div className="relative" style={{ background: 'linear-gradient(180deg, transparent 0, color-mix(in srgb, var(--background) 84%, transparent) 18rem)' }}>
      <div className="container mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 sm:pt-10 lg:px-8">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
          <Link href="/exodology" className="no-min-size text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Exodology</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/exodology/dashboard" className="no-min-size text-[var(--muted-foreground)] hover:text-[var(--foreground)]">My Exodology</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-[var(--foreground)]" aria-current="page">{course?.code ?? path.title}</span>
        </nav>
        {demo && !session && (
          <p className="mb-5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-[var(--foreground)]">
            Preview without an account. Signed in, this page shows your progress and saves your work.
          </p>
        )}

        {/* Course banner, like a campus course's home page */}
        <header className={`${glass} overflow-hidden`}>
          <div className={`relative h-24 bg-gradient-to-br ${path.gradient} sm:h-32`}>
            <svg className="absolute inset-0 h-full w-full opacity-35" viewBox="0 0 320 100" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
              <g fill="none" stroke="white" strokeWidth="0.9">
                <rect x="158" y="0" width="162" height="100" />
                <path d="M258 0V100M258 62H320M296 62V100M296 85H258" />
                <path d="M158 100A100 100 0 0 1 258 0A62 62 0 0 1 320 62A38 38 0 0 1 282 100" />
              </g>
            </svg>
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1 text-xs font-semibold tracking-[0.12em] text-white sm:left-6">
              <accent.Icon className="h-3.5 w-3.5" /> {course ? `${course.code} · ` : ''}{path.level}
            </span>
          </div>
          <div className="p-5 sm:p-6">
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">{path.title}</h1>
            <p className={`mt-1 text-sm font-medium sm:text-base ${accent.text}`}>{path.subtitle}</p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">{path.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { icon: Clock, label: path.duration },
                { icon: Clock, label: pathId === 'mastery' ? `${studyHours} of lessons` : studyHours },
                { icon: BookOpen, label: `${totalModules} modules` },
                { icon: Target, label: `${totalLessons} lessons` },
                { icon: Award, label: pathId === 'mastery' ? 'Builds toward Master Exodologist' : 'Certificate of completion' },
              ].map(({ icon: ChipIcon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)]/50 px-3 py-1 text-xs font-medium text-[var(--foreground)]">
                  <ChipIcon className={`h-3.5 w-3.5 ${accent.icon}`} /> {label}
                </span>
              ))}
            </div>

            {/* Your place in the course */}
            {seated && (
              <div className="mt-5 flex flex-col gap-4 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex items-baseline justify-between gap-3 text-xs text-[var(--muted-foreground)]">
                    <span>{hasProgress ? 'Up next' : 'Start with'}: <span className="font-medium text-[var(--foreground)]">{nextLessonTitle ?? 'the first lesson'}</span></span>
                    <span className="flex-none tabular-nums">{completedCount}/{totalLessons} · {coursePct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--muted)]">
                    <div className={`h-full rounded-full bg-gradient-to-r ${path.gradient}`} style={{ width: `${coursePct}%` }} />
                  </div>
                </div>
                <Link
                  href={`/exodology/paths/${pathId}/lessons/${nextLessonId}`}
                  className="no-min-size inline-flex h-10 flex-none items-center justify-center gap-2 rounded-lg bg-[var(--foreground)] px-5 text-sm font-semibold text-[var(--background)] transition-opacity hover:opacity-90"
                >
                  <Play className="h-4 w-4" /> {hasProgress ? 'Continue' : 'Begin'}
                </Link>
              </div>
            )}
          </div>

          {/* The course's own nav bar */}
          <nav aria-label="Course sections" className="flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border-t border-[var(--border)] px-2 py-1.5 sm:px-4">
            {[
              { href: '#content', label: 'Content' },
              { href: '#overview', label: 'Overview' },
              { href: '#outcomes', label: 'Outcomes' },
              { href: '#certificate', label: pathId === 'mastery' ? 'Credential' : 'Certificate' },
              ...(path.capstone ? [{ href: '#capstone', label: 'Capstone' }] : []),
            ].map((item) => (
              <a key={item.href} href={item.href} className="no-min-size flex-none rounded-md px-3 py-1.5 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)]/60 hover:text-[var(--foreground)]">
                {item.label}
              </a>
            ))}
            <Link href="/exodology/dashboard" className="no-min-size ml-auto flex-none rounded-md px-3 py-1.5 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)]/60 hover:text-[var(--foreground)]">
              My Exodology
            </Link>
          </nav>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
          {/* Table of contents: every module, with your progress, like a course's Content list */}
          <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            {/* Phones: folded away, one tap to open */}
            <details className={`${glass} group lg:hidden`}>
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold text-[var(--foreground)] [&::-webkit-details-marker]:hidden">
                <Layers className="h-4 w-4 text-[var(--muted-foreground)]" />
                Jump to a module
                <span className="ml-auto text-xs font-normal text-[var(--muted-foreground)]">{totalModules}</span>
                <ChevronDown className="h-4 w-4 text-[var(--muted-foreground)] transition-transform group-open:rotate-180" />
              </summary>
              {toc}
            </details>
            {/* Wide screens: always there beside the content */}
            <div className={`${glass} hidden lg:block`}>
              <p className="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[var(--foreground)]">
                <Layers className="h-4 w-4 text-[var(--muted-foreground)]" /> Modules
                <span className="ml-auto text-xs font-normal text-[var(--muted-foreground)]">{totalModules}</span>
              </p>
              {toc}
            </div>
          </aside>

          <div className="min-w-0 space-y-10">
            {/* Content: the modules by week */}
            <section id="content" className="scroll-mt-24">
              <h2 className="mb-4 text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">Content</h2>
              <div className="space-y-7">
                {Object.entries(modulesByWeek).map(([week, modules]) => (
                  <div key={week}>
                    <div className="mb-2.5 flex items-center gap-3">
                      <h3 className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${accent.text}`}>Week {week}</h3>
                      <div className={`h-px flex-1 ${accent.line}`} />
                    </div>
                    <div className="space-y-3">
                      {modules.map((courseModule) => {
                        const Icon = courseModule.icon
                        const isExpanded = expandedModules.has(courseModule.id)
                        const moduleProgress = getModuleProgress(courseModule)
                        const idx = moduleIndex(courseModule.id)
                        const prevModule = path.modules[idx - 1]
                        const nextModule = path.modules[idx + 1]
                        const passed = courseModule.assessment ? checkPassed(courseModule.id) : false
                        const allDone = moduleProgress.total > 0 && moduleProgress.completed === moduleProgress.total && (!courseModule.assessment || passed)
                        return (
                          <div key={courseModule.id} id={`module-${courseModule.id}`} className={`scroll-mt-24 overflow-hidden ${glass} ${isExpanded ? accent.border : ''}`}>
                            {/* Module header */}
                            <button
                              type="button"
                              onClick={() => toggleModule(courseModule.id)}
                              aria-expanded={isExpanded}
                              className="flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-[var(--muted)]/30 sm:gap-4 sm:p-5"
                            >
                              <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${allDone ? 'from-teal-500 to-emerald-600' : path.gradient}`}>
                                {allDone ? <CheckCircle2 className="h-5 w-5 text-white" /> : <Icon className="h-5 w-5 text-white" />}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                                  Module {idx + 1} · {courseModule.lessons.length} lessons{courseModule.assessment ? (passed ? ' · Check passed' : ' · Module check') : ''}
                                </p>
                                <h4 className="text-base font-semibold leading-snug text-[var(--foreground)]">{courseModule.title}</h4>
                                <p className="truncate text-sm text-[var(--muted-foreground)]">{courseModule.subtitle}</p>
                                {seated && moduleProgress.total > 0 && (
                                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--muted)] sm:hidden">
                                    <div className={`h-full rounded-full bg-gradient-to-r ${path.gradient}`} style={{ width: `${moduleProgress.percentage}%` }} />
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-shrink-0 items-center gap-3">
                                {seated && <span className="hidden sm:block"><ProgressRing progress={moduleProgress.percentage} /></span>}
                                <ChevronDown className={`h-5 w-5 text-[var(--muted-foreground)] transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                              </div>
                            </button>

                            {/* Module content */}
                            {isExpanded && (
                              <div className="border-t border-[var(--border)] bg-[var(--muted)]/15 p-4 sm:p-5">
                                <p className="mb-4 text-sm leading-relaxed text-[var(--muted-foreground)]">{courseModule.description}</p>

                                {/* Lessons */}
                                <ol className="divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
                                  {courseModule.lessons.map((lesson, i) => {
                                    const isLocked = !seated || !lesson.available
                                    const completed = isLessonCompleted(lesson.id)
                                    const inProgress = isLessonInProgress(lesson.id)
                                    const LessonIcon = getLessonIcon(lesson.type)
                                    const row = (
                                      <div className={`flex items-center gap-3 px-3 py-3 sm:px-4 ${isLocked ? 'opacity-55' : 'transition-colors hover:bg-[var(--muted)]/40'}`}>
                                        <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full ${completed ? 'bg-teal-500 text-white' : inProgress ? `border-2 ${accent.border} ${accent.text}` : 'border border-[var(--border)] text-[var(--muted-foreground)]'}`}>
                                          {isLocked ? <Lock className="h-3.5 w-3.5" /> : completed ? <CheckCircle2 className="h-4 w-4" /> : <LessonIcon className={`h-4 w-4 ${inProgress ? '' : getLessonColor(lesson.type)}`} />}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                          <span className="block text-sm font-medium leading-snug text-[var(--foreground)]">
                                            <span className="mr-1.5 text-xs tabular-nums text-[var(--muted-foreground)]">{i + 1}.</span>{lesson.title}
                                          </span>
                                          <span className="block truncate text-xs text-[var(--muted-foreground)]">
                                            {LESSON_KIND[lesson.type as string] ?? lesson.type} · {lesson.duration}{completed ? ' · Done' : inProgress ? ' · In progress' : ''}
                                          </span>
                                        </span>
                                        {!isLocked && <ChevronRight className="h-4 w-4 flex-none text-[var(--muted-foreground)]" />}
                                      </div>
                                    )
                                    return (
                                      <li key={lesson.id}>
                                        {isLocked ? row : <Link href={`/exodology/paths/${pathId}/lessons/${lesson.id}`} className="no-min-size block">{row}</Link>}
                                      </li>
                                    )
                                  })}
                                </ol>

                                {/* Module check */}
                                {courseModule.assessment && seated && (
                                  <Link href={`/exodology/paths/${pathId}/assessments/${courseModule.id}`} className="no-min-size mt-3 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-3 transition-colors hover:bg-[var(--muted)]/40 sm:px-4">
                                    <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full ${passed ? 'bg-teal-500 text-white' : `border ${accent.border} ${accent.text}`}`}>
                                      {passed ? <CheckCircle2 className="h-4 w-4" /> : <Award className="h-4 w-4" />}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                      <span className="block text-sm font-medium text-[var(--foreground)]">{courseModule.assessment.title}</span>
                                      <span className="block text-xs text-[var(--muted-foreground)]">{passed ? 'Passed · counts toward your certificate' : 'Module check · pass at 70% · counts toward your certificate'}</span>
                                    </span>
                                    <ChevronRight className="h-4 w-4 flex-none text-[var(--muted-foreground)]" />
                                  </Link>
                                )}

                                {/* Notebook, discussion and practice */}
                                <ModuleWorkspace
                                  pathId={pathId}
                                  moduleId={courseModule.id}
                                  moduleTitle={courseModule.title}
                                  quizHref={courseModule.assessment && seated ? `/exodology/paths/${pathId}/assessments/${courseModule.id}` : undefined}
                                  initialTab={linkedModule?.id === courseModule.id ? linkedModule.tab : undefined}
                                />

                                {/* Previous and next module */}
                                <div className="mt-4 flex items-center justify-between gap-2 text-sm">
                                  {prevModule ? (
                                    <button type="button" onClick={() => openModule(prevModule.id)} className="no-min-size inline-flex min-w-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-[var(--muted-foreground)] hover:bg-[var(--muted)]/50 hover:text-[var(--foreground)]">
                                      <ArrowLeft className="h-4 w-4 flex-none" /> <span className="truncate">{prevModule.title}</span>
                                    </button>
                                  ) : <span />}
                                  {nextModule && (
                                    <button type="button" onClick={() => openModule(nextModule.id)} className="no-min-size inline-flex min-w-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-right font-medium text-[var(--foreground)] hover:bg-[var(--muted)]/50">
                                      <span className="truncate">{nextModule.title}</span> <ArrowRight className="h-4 w-4 flex-none" />
                                    </button>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Capstone */}
            {path.capstone && (
              <section id="capstone" className={`scroll-mt-24 ${glass} p-5 sm:p-6`}>
                <p className={`mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${accent.text}`}>Capstone</p>
                <h2 className="mb-2 text-xl font-semibold text-[var(--foreground)]">{path.capstone.title}</h2>
                <p className="mb-4 text-sm leading-relaxed text-[var(--muted-foreground)]">{path.capstone.description}</p>
                <ul className="space-y-2">
                  {path.capstone.deliverables.map((deliverable, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[var(--foreground)]/90">
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 flex-shrink-0 ${accent.icon}`} /> {deliverable}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Overview */}
            <section id="overview" className="scroll-mt-24">
              <h2 className="mb-3 text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">Overview</h2>
              <p className="mb-4 leading-relaxed text-[var(--muted-foreground)]">{path.overview}</p>
              <blockquote className={`rounded-2xl border-l-4 ${accent.border} ${accent.soft} p-5`}>
                <p className="font-body-serif italic leading-relaxed text-[var(--foreground)]">{path.philosophy}</p>
              </blockquote>
              {course && (
                <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ['Course', `${course.code}: ${course.title}`],
                    ['Level', `${course.level} (${course.pillar})`],
                    ['Prerequisite', course.prerequisite],
                    ['Study time', pathId === 'mastery' ? `${studyHours} of lessons over ${path.duration}, plus weekly team fieldwork` : `${studyHours} over ${path.duration}`],
                    ['Assessment', pathId === 'mastery' ? 'Weekly updates, a midpoint report, a stewardship proposal and a public showcase' : 'A knowledge check for every module (pass at 70%)'],
                    ['Certificate', course.credential],
                  ].map(([label, value]) => (
                    <div key={label} className={`${glass} p-4`}>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">{label}</dt>
                      <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="mt-3 text-xs text-[var(--muted-foreground)]">{CREDIT_NOTE}</p>
            </section>

            {/* Outcomes */}
            <section id="outcomes" className="scroll-mt-24">
              <h2 className="mb-1 text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">Outcomes</h2>
              <p className="mb-4 text-sm text-[var(--muted-foreground)]">By the end of {course ? course.code : 'this course'}, you will be able to:</p>
              <ul className={`${glass} divide-y divide-[var(--border)]`}>
                {(course?.outcomes ?? path.whatYoullLearn).map((item, i) => (
                  <li key={i} className="flex items-start gap-3 px-4 py-3 text-sm text-[var(--foreground)]/90">
                    <CheckCircle2 className={`mt-0.5 h-4 w-4 flex-shrink-0 ${accent.icon}`} /> {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Certificate, and where this course sits among the four */}
            <section id="certificate" className="scroll-mt-24 grid gap-4 md:grid-cols-2">
              <div className={`${glass} p-5`}>
                <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-[var(--foreground)]">
                  <Award className={`h-5 w-5 ${accent.icon}`} /> {pathId === 'mastery' ? 'Credential' : 'Certificate'}
                </h2>
                <p className="mb-1 text-sm font-semibold text-[var(--foreground)]">{path.certification.name}</p>
                <p className="mb-3 text-sm text-[var(--muted-foreground)]">{path.certification.description}</p>
                <ul className="space-y-1.5">
                  {path.certification.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[var(--muted-foreground)]">
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 flex-shrink-0 ${accent.icon}`} /> {req}
                    </li>
                  ))}
                </ul>
                <Link href="/exodology/certifications" className="no-min-size mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--foreground)] hover:underline">
                  Your certificates <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className={`${glass} p-5`}>
                <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-[var(--foreground)]">
                  <GitBranch className="h-5 w-5 text-[var(--muted-foreground)]" /> The four courses
                </h2>
                <ol className="space-y-1">
                  {[
                    { id: 'foundations', code: 'EXO 101', name: 'Foundations', Icon: Compass, ink: 'text-amber-500' },
                    { id: 'applied', code: 'EXO 201', name: 'Applied', Icon: Map, ink: 'text-teal-500' },
                    { id: 'strategic', code: 'EXO 301', name: 'Strategic', Icon: Target, ink: 'text-purple-500' },
                    { id: 'mastery', code: 'EXO 401', name: 'Mastery', Icon: GraduationCap, ink: 'text-blue-500' },
                  ].map((c) => (
                    <li key={c.id}>
                      <Link href={`/exodology/paths/${c.id}`} aria-current={c.id === pathId ? 'page' : undefined} className={`no-min-size flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${c.id === pathId ? 'bg-[var(--muted)]/60' : 'hover:bg-[var(--muted)]/40'}`}>
                        <c.Icon className={`h-4 w-4 ${c.ink}`} />
                        <span className="text-sm text-[var(--foreground)]"><span className="tabular-nums text-[var(--muted-foreground)]">{c.code}</span> {c.name}</span>
                        {c.id === pathId && <span className="ml-auto text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">You are here</span>}
                      </Link>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-xs text-[var(--muted-foreground)]">The three course certificates earn Master Exodologist, and EXO 401 is its capstone.</p>
              </div>
            </section>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}
