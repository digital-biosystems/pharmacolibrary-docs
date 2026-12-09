<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G04B&quot;,&quot;href&quot;:&quot;atc/G04B.md&quot;},{&quot;label&quot;:&quot;oxybutynin&quot;}]"></div>

# oxybutynin

- **generic name:** oxybutynin
- **ATC codes:** `G04BD04`
- **DrugBank:** [DB01062](https://go.drugbank.com/drugs/DB01062) · **PubChem:** [CID 4634](https://pubchem.ncbi.nlm.nih.gov/compound/4634)
- **molar mass:** 357.4864 g/mol (C22H31NO3) — DrugBank
- **groups:** approved, investigational

## About

Oxybutynin is an anticholinergic medication used to treat overactive bladder, urinary incontinence, and neurogenic bladder. It is given by mouth or applied to the skin via patches and gels. It is widely used and available as a generic medication in the United States and the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1060922](https://www.wikidata.org/wiki/Q1060922), [Wikipedia](https://en.wikipedia.org/wiki/Oxybutynin?oldid=1380640559) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rabbit" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Donabella_2015_reference](drugs/drug_oxybutynin/Oxybutynin_Donabella2015_reference.md) | — | 1-compartment (no model) | 0 | Donabella P et al., Development of supported liquid-phase m…, Bioanalysis (2015) | [10.4155/bio.15.7](https://doi.org/10.4155/bio.15.7) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span> | [Li_2019_Kv](drugs/drug_oxybutynin/pd_Li_2019_Kv.md) | Kv current ← oxybutynin · direct sigmoid Emax (Hill) effect | — | Li H et al., The anticholinergic drug oxybutynin inh…, Clinical and experimental p… (2019) | [10.1111/1440-1681.13138](https://doi.org/10.1111/1440-1681.13138) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=oxybutynin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder, `ORM1` binder | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP2C8` inhibitor, `CYP2D6` inhibitor, `CYP3A4` inhibitor/substrate, `CYP3A5` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `CYP3A5` substrate | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CHRM1 (target), CHRM2 (target), CHRM3 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 04:37 | 0:00 | 0/1/0 | 1/0/0 | 0/0/0 | 2,586/28 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 15 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `OlivaresMorales_2015_PAGE.pdf` | Andrés Olivares-Morales et al., A reduced physiologically-based pharmac…, PAGE (2015) | popPK | 8 |  |  | The paper reports quantitative PK parameters (AUC, Cmax, CLpo) for oxybutynin derived from a PBPK model, which is relevant, but the primary disposition parameters (CL, V) used for the model are cited from external literature rather than explicitly listed in the evidence. |

<sub>queue written 2026-12-07 21:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alberts_1995 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of receptor subtypes and does not report quantitative pharmacokinetic parameters for oxybutynin. |
| popPK | Alimpertis_2023_PAGE | irrelevant | 0 | 0 | The paper is a methodology review introducing a new absorption concept and does not report specific quantitative PK parameters (CL, V, ka) for oxybutynin, mentioning it only as an example of complex absorption without providing numeric values. |
| popPK | Choppin_1998 | irrelevant | 0 | 0 | The study is a pharmacological characterization of muscarinic receptors using oxybutynin as a tool compound to measure pKB values, not a pharmacokinetic study. |
| popPK | Choppin_2001 | irrelevant | 0 | 0 | The study is a pharmacological receptor characterization (pKB values) in isolated dog tissue, not a pharmacokinetic study, and oxybutynin is used only as a tool compound/antagonist. |
| popPK | Gup_1989 | irrelevant | 0 | 0 | This is an in-vitro receptor binding and contractility study, not a pharmacokinetic study, and oxybutynin is used only as an antagonist probe. |
| popPK | Gupta_1999 | irrelevant | 1 | 0 | The study focuses on dose-efficacy and dose-side effect pharmacodynamic modeling rather than quantitative pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Jönsson_2005 | irrelevant | 2 | 0 | The paper uses oxybutynin only as an illustrative example to demonstrate dosing strategy optimization methods, relying on previously published PK/PD models, and does not report original quantitative PK parameters or values for oxybutynin. |
| popPK | Kitta_2023 | irrelevant | 0 | 0 | The study investigates fesoterodine (subject drug) with oxybutynin serving only as an active comparator, and no PK parameters for oxybutynin are reported. |
| popPK | Kretschmar_2021 | relevant | 10 | 2 | The paper describes a population PK model for oxybutynin in humans, but the abstract only reports qualitative model structure and bioavailability percentages, lacking the specific numeric parameter estimates (CL, V, Q, etc.) likely located in the full text or tables not provided in the evidence. |
| popPK | Li_2004 | irrelevant | 5 | 0 | The paper describes a population PK model methodology for oxybutynin, but the provided evidence contains no quantitative disposition parameter values (e.g., CL, V) or results tables. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The study is a mechanistic electrophysiology paper investigating the effect of oxybutynin on potassium channels in rabbit smooth muscle cells, not a pharmacokinetic study. |
| popPK | Matsuo_2000 | irrelevant | 0 | 0 | The study focuses on the receptor binding affinity and pharmacodynamic effects (catalepsy) of oxybutynin in mice, reporting no quantitative pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Mizushima_2007 | relevant | 8 | 4 | Study reports PK/PD for oxybutynin in rats, but specific quantitative disposition parameters (CL, V, ka) are in Table 1/Figs not fully detailed in text, only half-life mentions and unbound fractions are present. |
| popPK | Ogungbenro_2010 | irrelevant | 0 | 0 | This is a methodological paper describing sample size calculations for pharmacodynamic models; it does not report original quantitative pharmacokinetic parameters for oxybutynin. |
| popPK | OlivaresMorales_2015_PAGE | relevant | 8 | 4 | The paper reports quantitative PK parameters (AUC, Cmax, CLpo) for oxybutynin derived from a PBPK model, which is relevant, but the primary disposition parameters (CL, V) used for the model are cited from external literature rather than explicitly listed in the evidence. |
| popPK | OlivaresMorales_2016_PAGE | relevant | 5 | 0 | The paper reports a population-PK model for oxybutynin, but no numeric parameter values are present in the text, only qualitative results. |
| popPK | OlivaresMorales_2018_PAGE | irrelevant | 2 | 1 | The study is a PBPK simulation for DDI mechanisms using oxybutynin as a case example, not a primary study reporting quantitative disposition parameters like CL, V, or Ka derived from data. |
| popPK | Thor_2008 | irrelevant | 0 | 0 | The study is a mechanistic receptor pharmacology investigation involving mutant M3 receptors in yeast and does not report pharmacokinetic parameters for oxybutynin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boxybutynin%5D&amp;body=Drug%3A%20oxybutynin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_oxybutynin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 09:39 UTC</sub>
