import { NextRequest, NextResponse } from "next/server";
import { getAiTeacherMessages, addAiTeacherMessage, db } from "@/lib/db";

export async function GET() {
  const messages = getAiTeacherMessages(db.currentUser.id);
  return NextResponse.json({ success: true, messages });
}

export async function POST(request: NextRequest) {
  try {
    const { message, action } = await request.json();
    const userId = db.currentUser.id;

    // Save user message
    if (message) {
      addAiTeacherMessage(userId, {
        role: "user",
        content: message
      });
    }

    // Generate intelligent AI Teacher response based on context & inquiry
    let replyContent = "";
    let citations: { title: string; source: string; excerpt: string }[] = [];
    let suggestedActions: { label: string; action: string }[] = [];

    const lower = (message || action || "").toLowerCase();

    if (action === "diagnose_integrals" || lower.includes("integral") || lower.includes("calculus")) {
      replyContent = `### Diagnostic Report: Definite Integrals & King's Rule

Your latest submission on **Non-trivial Definite Integral with Parameter Symmetry** demonstrated mastery of:
1. **Property Recognition:** Successfully recognized $f(a+b-x)$ symmetry to pair terms into $\\sin^2(x) + \\cos^2(x) = 1$.
2. **Algebraic Substitution:** Converted trigonometric ratios into $\\tan(x)$ by dividing through $\\cos^2(x)$.

**Diagnostic Insight:**
- In high-pressure timed exams like JEE Advanced, students frequently stumble on the definite integral limit transformation. You handled $\\tan(\\pi/2) \\to \\infty$ without missing a beat.
- **Recommended Next Step:** Practice integrals where parameter differentiation under the integral sign (Leibniz Rule) is required instead of King's Rule.`;

      citations = [
        {
          title: "Advanced Integral Calculus & Symmetries",
          source: "IIT JEE Advanced Mathematics Repository",
          excerpt: "Symmetric pairing transforms complex integrand denominators into standard algebraic squares."
        }
      ];

      suggestedActions = [
        { label: "Give me a Leibniz Rule problem", action: "gen_leibniz" },
        { label: "Review Rotational Dynamics next", action: "gen_rotational_dynamics" }
      ];
    } else if (action === "gen_rotational_dynamics" || lower.includes("rotation") || lower.includes("mechanics") || lower.includes("cylinder")) {
      replyContent = `### Adaptive Practice Problem: Rotational Dynamics

**Problem Statement:**
A uniform thin spherical shell of mass $M$ and radius $R$ is placed with zero initial spin on a horizontal plane having a coefficient of kinetic friction $\\mu_k$. At $t = 0$, it is given an initial horizontal velocity $v_0$.

**Your Tasks:**
1. Determine the time $t^*$ at which pure rolling begins.
2. Calculate the total mechanical energy dissipated into heat by friction until pure rolling commences.
3. Compare the kinetic energy loss ratio with that of a solid sphere.

*Hint: Relate impulse to linear momentum change and frictional torque about the center of mass to angular momentum change.*`;

      citations = [
        {
          title: "Mechanics & Rigid Body Dynamics",
          source: "I.E. Irodov - Fundamental Problems in Physics",
          excerpt: "Slipping continues until the kinematic condition v_cm(t) = R * omega(t) is satisfied."
        }
      ];

      suggestedActions = [
        { label: "Show step-by-step hint for impulse", action: "hint_rotation" },
        { label: "Check my conceptual approach", action: "check_concept" }
      ];
    } else if (lower.includes("polity") || lower.includes("morality") || lower.includes("upsc") || lower.includes("constitution")) {
      replyContent = `### Conceptual Deep-Dive: Constitutional Morality in Indian Jurisprudence

**Core Concept:**
Dr. B.R. Ambedkar explicitly cited historian George Grote when introducing the Draft Constitution on November 4, 1948. He explained:
> *"Constitutional morality is not a natural sentiment. It has to be cultivated. We must realize that our people have yet to learn it."*

**Judicial Landmark Matrix:**
1. **Navtej Singh Johar (2018):** Decriminalization of Section 377; CJI Dipak Misra affirmed that *popular morality* cannot supersede *constitutional morality*.
2. **Indian Young Lawyers Association (Sabarimala, 2018):** Held that religious freedom under Article 25 is subject to public order, morality, and health, where morality is strictly construed as **Constitutional Morality**.
3. **Joseph Shine (2018):** Rejection of patriarchal norms in criminal adultery statute.`;

      citations = [
        {
          title: "Constituent Assembly Debates (CAD Vol. VII)",
          source: "Parliamentary Archives of India",
          excerpt: "Ambedkar's caution against unbridled hero-worship and majoritarian erosion of constitutional values."
        }
      ];

      suggestedActions = [
        { label: "Draft a 250-word Mains practice answer", action: "mains_draft" },
        { label: "Generate critical counter-arguments", action: "counter_args" }
      ];
    } else {
      replyContent = `### AI Teacher Response

I reviewed your query: **"${message}"**.

In competitive examinations like **${db.currentUser.examCategory}**, precision in intermediate working and clear boundary conditions distinguish top percentiles.

Here is a structured academic breakdown:
1. **Core Law/Principle:** Ensure that your governing equation is explicitly stated before manipulating variables.
2. **Constraint Verification:** Check whether the problem implies continuous domains, non-zero friction, or conservation laws.
3. **Synthesis:** Keep your units and limits consistent throughout.

Would you like me to tailor a targeted question or evaluate your notes on this topic?`;

      citations = [
        {
          title: "Think-Off Comprehensive Academic Framework",
          source: "National Exam Analysis Group",
          excerpt: "Step-wise score attribution accounts for 60% of rubric weights in subjective evaluations."
        }
      ];

      suggestedActions = [
        { label: "Generate targeted practice problem", action: "gen_rotational_dynamics" },
        { label: "Ask a follow-up doubt", action: "ask_doubt" }
      ];
    }

    const assistantMsg = addAiTeacherMessage(userId, {
      role: "assistant",
      content: replyContent,
      citations,
      suggestedActions
    });

    return NextResponse.json({ success: true, message: assistantMsg });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
