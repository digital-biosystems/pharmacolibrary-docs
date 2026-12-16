<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;rhThrombin&quot;}]"></div>

# rhThrombin

- **generic name:** rhThrombin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04923](https://go.drugbank.com/drugs/DB04923) · **PubChem:** none

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 21:27 | 1:11 | 0/0/0 | 0/0/0 | 0/0/0 | 1,744/198 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 13 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Visich_2006.pdf` | Visich JE et al., Bioavailability and relative tissue dis…, Journal of thrombosis and h… (2006) | popPK | 9 | [10.1111/j.1538-7836.2006.02097.x](https://doi.org/10.1111/j.1538-7836.2006.02097.x) | [16796709](https://pubmed.ncbi.nlm.nih.gov/16796709) | The study reports quantitative PK parameters (half-lives) for rhthrombin in non-human primates, but specific values for clearance or volume are not explicitly listed in the provided text. |

<sub>queue written 2026-12-13 21:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bass_2016 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of thrombomodulin's effect on cell migration, not a pharmacokinetic study of rhthrombin. |
| popPK | Boffa_1998 | irrelevant | 0 | 0 | The study focuses on the enzymatic properties and thermal stability of TAFI, not the pharmacokinetic disposition parameters of rhthrombin. |
| popPK | Boldrini-França_2019 | irrelevant | 0 | 0 | The study characterizes a snake venom thrombin-like enzyme (rCollinein-1) and does not report pharmacokinetic parameters for the drug rhthrombin. |
| popPK | Callas_1994 | irrelevant | 0 | 0 | The study investigates the in-vitro inhibitory effects of various thrombin inhibitors on fibrinolytic enzymes and does not report pharmacokinetic parameters for rhthrombin. |
| popPK | Croxtall_2009 | irrelevant | 0 | 0 | The paper is a clinical review of rhThrombin's efficacy and safety in surgical hemostasis and does not report any pharmacokinetic parameters. |
| popPK | Gibbs_2024 | irrelevant | 0 | 0 | The paper is a systematic review of bleeding prevention interventions (e.g., tranexamic acid) in orthopedic surgery and does not contain pharmacokinetic data for rhthrombin. |
| popPK | Hou_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of thrombin's role in cytokine expression in gingival fibroblasts and does not report pharmacokinetic parameters. |
| popPK | Hughes_2009 | irrelevant | 0 | 0 | The study evaluates hemostatic efficacy (time to hemostasis, clot strength) in a rabbit model, not pharmacokinetic disposition parameters (CL, V, t1/2) for rhthrombin. |
| popPK | Strukova_1979 | irrelevant | 0 | 0 | The study focuses on the physiological effects of beta-thrombin on blood coagulation and anticoagulation systems in rats, not on the pharmacokinetic disposition parameters (CL, V, etc.) of rhthrombin. |
| popPK | Visich_2006 | relevant | 9 | 4 | The study reports quantitative PK parameters (half-lives) for rhthrombin in non-human primates, but specific values for clearance or volume are not explicitly listed in the provided text. |
| popPK | Yeleswarapu_2025 | irrelevant | 0 | 0 | The study focuses on the physicochemical properties and cellular responses of hydrogel formulations using recombinant thrombin as a reagent, not on the pharmacokinetic disposition of the drug itself. |
| PGx | Yeleswarapu_2025 | not_relevant | 0 | 0 | The paper evaluates the physicochemical and biological properties of hydrogel formulations for extracellular vesicle delivery, not the pharmacokinetics or pharmacodynamics of recombinant thrombin in relation to genetic variants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brhthrombin%5D&amp;body=Drug%3A%20rhthrombin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rhthrombin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
