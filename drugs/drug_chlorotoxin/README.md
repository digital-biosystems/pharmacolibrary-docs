<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Chlorotoxin&quot;}]"></div>

# Chlorotoxin

- **generic name:** Chlorotoxin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15210](https://go.drugbank.com/drugs/DB15210) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Chlorotoxin">Wikipedia</a></small></p>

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
| 2026-12-13 01:23 | 6:41 | 0/0/0 | 0/0/0 | 0/0/0 | 161,526/5,081 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 93 matched, 41 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zang_2014.pdf` | Zang M et al., Determination of BmKCT-13, a chlorotoxi…, Journal of chromatography.… (2014) | popPK | 5 | [10.1016/j.jchromb.2013.12.023](https://doi.org/10.1016/j.jchromb.2013.12.023) | [24413021](https://pubmed.ncbi.nlm.nih.gov/24413021) | The study focuses on BmKCT-13 (a chlorotoxin-like analog) using chlorotoxin only as an internal standard, and no quantitative PK parameter values for chlorotoxin itself are reported in the evidence. |
| `So_2014.pdf` | So EC et al., High effectiveness of triptolide, an ac…, European journal of pharmac… (2014) | pd | 4 | [10.1016/j.ejphar.2014.05.059](https://doi.org/10.1016/j.ejphar.2014.05.059) | [24927992](https://www.ncbi.nlm.nih.gov/pubmed/24927992) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 01:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Dalton_2003 | irrelevant | 0 | 0 | The paper is an electrophysiological study characterizing ion channels in astrocytes using chlorotoxin as a pharmacological tool, not a pharmacokinetic study of chlorotoxin disposition. |
| popPK | Ezzaki_2025 | irrelevant | 0 | 0 | The paper is a review on chitosan nanoparticles where chlorotoxin is mentioned only as a surface ligand for targeting, not as the subject drug for pharmacokinetic analysis. |
| popPK | Fang_2010 | irrelevant | 0 | 0 | Chlorotoxin is used as a targeting ligand on nanoparticles, not studied for its own pharmacokinetic disposition. |
| popPK | Finogenova_2026 | irrelevant | 0 | 0 | The paper is a review of radiolabeled nanoparticles and does not report pharmacokinetic parameters for chlorotoxin. |
| popPK | Gómez-Perales_2021 | irrelevant | 0 | 0 | no_text gate: only 59 chars of text extracted (&lt; 400) |
| popPK | Huang_2011 | irrelevant | 1 | 0 | The study focuses on the imaging efficacy of a chlorotoxin-modified MRI contrast agent, not the pharmacokinetic parameters (CL, V, etc.) of chlorotoxin itself. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | This is a review paper focusing on peptide-mediated nanotheranostics, and chlorotoxin is only mentioned as a general example of a clinically explored peptide agent without providing original quantitative pharmacokinetic parameters or data. |
| popPK | Lin_2022 | irrelevant | 0 | 0 | The study focuses on the electrophysiological effects of deltamethrin on sodium channels, using chlorotoxin only as a control agent to rule out chloride current involvement, and reports no pharmacokinetic parameters. |
| popPK | Martin_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on oncolytic virus-mediated gene expression using chlorotoxin as a targeting peptide fusion partner, containing no pharmacokinetic data for chlorotoxin itself. |
| popPK | Nureye_2025 | irrelevant | 0 | 0 | This is a review of medicinal plants for hypertension and contains no information regarding chlorotoxin or its pharmacokinetics. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiation mitigators and does not mention chlorotoxin or report any pharmacokinetic parameters. |
| popPK | Patil_2019 | irrelevant | 1 | 1 | The subject drug is tozuleristide (a chlorotoxin-ICG conjugate), not chlorotoxin itself, and no quantitative disposition parameters (CL, V, Q, ka) are reported in the evidence, only a terminal half-life estimate for the conjugate. |
| popPK | Stephen_2014 | irrelevant | 0 | 0 | Chlorotoxin is used only as a targeting ligand for nanoparticle delivery of O6-benzylguanine, not as the subject drug for PK analysis. |
| popPK | Stephen_2019 | irrelevant | 2 | 0 | Chlorotoxin is used as a targeting ligand on a nanoparticle contrast agent for MRI visualization of convection-enhanced delivery, not as the subject drug for PK parameter estimation; the reported volume of distribution is for the nanoparticles, not chlorotoxin alone. |
| popPK | Sun_2010 | irrelevant | 0 | 0 | The study focuses on the synthesis and imaging properties of nanoparticles conjugated with chlorotoxin, not on the pharmacokinetic parameters of chlorotoxin itself. |
| popPK | Wang_2016 | irrelevant | 1 | 0 | The study is a biodistribution/qualitative comparison of MCoTI-II where chlorotoxin is only a comparator, and no quantitative pharmacokinetic parameter values are provided. |
| popPK | Weibel_2020 | irrelevant | 0 | 0 | The paper is a network meta-analysis of antiemetics for postoperative nausea and vomiting and does not contain any pharmacokinetic data for chlorotoxin. |
| popPK | Yamada_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of BLZ-100 (tozuleristide), a chlorotoxin-conjugated fluorescent imaging agent, rather than chlorotoxin itself. |
| popPK | Yaseen_2026 | irrelevant | 0 | 0 | The paper is a review of peptide therapeutics that mentions chlorotoxin only as a natural source example, without reporting any quantitative pharmacokinetic parameters. |
| popPK | Zang_2014 | irrelevant | 5 | 0 | The study focuses on BmKCT-13 (a chlorotoxin-like analog) using chlorotoxin only as an internal standard, and no quantitative PK parameter values for chlorotoxin itself are reported in the evidence. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchlorotoxin%5D&amp;body=Drug%3A%20chlorotoxin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chlorotoxin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
