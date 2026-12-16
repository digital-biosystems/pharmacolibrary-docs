<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;PEG-uricase&quot;}]"></div>

# PEG-uricase

- **generic name:** PEG-uricase
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05321](https://go.drugbank.com/drugs/DB05321) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Pegloticase">Wikipedia</a></small></p>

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
| 2026-12-14 07:03 | 8:34 | 0/0/0 | 0/0/0 | 0/0/0 | 150,391/6,322 | einfracz / qwen3.8-27b | 8 | 3/5 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 19 matched, 44 returned
- **screened:** 5  ·  **relevant:** 3
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yue_2008.pdf` | Yue CS et al., Population pharmacokinetic and pharmaco…, Journal of clinical pharmac… (2008) | popPK | 10 | [10.1177/0091270008317589](https://doi.org/10.1177/0091270008317589) | [18420531](https://pubmed.ncbi.nlm.nih.gov/18420531) | The paper describes a population PK study of pegloticase (peg_uricase) in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| `Sundy_2007.pdf` | Sundy JS et al., Pharmacokinetics and pharmacodynamics o…, Arthritis and rheumatism (2007) | popPK | 8 | [10.1002/art.22403](https://doi.org/10.1002/art.22403) | [17328081](https://pubmed.ncbi.nlm.nih.gov/17328081) | The study reports quantitative PK parameters (half-life, AUC) for PEG-uricase in humans, though specific clearance (CL) and volume (V) values are not explicitly listed in the provided text. |
| `Talkington_2022.pdf` | Talkington AM et al., A PBPK model recapitulates early kineti…, Journal of controlled relea… (2022) | popPK | 8 | [10.1016/j.jconrel.2022.01.022](https://doi.org/10.1016/j.jconrel.2022.01.022) | [35066099](https://pubmed.ncbi.nlm.nih.gov/35066099) | The paper describes a PBPK model for peg_uricase in humans and mice, but the specific numeric parameter values are not present in the provided evidence text. |

<sub>queue written 2026-12-14 07:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdellatif_2014 | irrelevant | 0 | 0 | The paper is a clinical review of gout management in CKD and does not report any quantitative pharmacokinetic parameters for peg_uricase. |
| popPK | Assadi_2013 | irrelevant | 0 | 0 | The paper is a clinical review of gout management in pediatric renal transplant recipients and does not report any pharmacokinetic parameters for peg_uricase. |
| popPK | Bleyer_2015 | irrelevant | 2 | 0 | The study describes pegloticase (a different drug) rather than peg_uricase, and no quantitative PK parameters (CL, V, etc.) are provided in the text. |
| popPK | Botson_2022 | irrelevant | 4 | 2 | The study reports observed Cmax and Cmin values for pegloticase but does not provide derived quantitative disposition parameters (CL, V, Q, ka) or a population PK model for the subject drug in this paper. |
| popPK | Botson_2023 | irrelevant | 2 | 0 | The study is a clinical efficacy trial for pegloticase that mentions PK data collection (Cmin/Cmax) but does not report quantitative disposition parameters (CL, V, t1/2) in the provided text. |
| popPK | Burnham_1994 | irrelevant | 0 | 0 | The paper is a general review of polymer delivery systems that mentions PEG-uricase only as an example of a conjugate under investigation, without providing any quantitative pharmacokinetic parameters. |
| popPK | Cho_2023 | irrelevant | 0 | 0 | The study focuses on a novel albumin-conjugated urate oxidase (PAT101) and uses pegloticase only as a comparator, not as the subject drug for PK parameter extraction. |
| popPK | Chua_1988 | irrelevant | 2 | 0 | The paper is a case report describing clinical efficacy (urate levels) and qualitative activity persistence, but it does not report quantitative pharmacokinetic parameters (CL, V, ka) or a compartmental model for peg_uricase. |
| popPK | Dubost_2011 | irrelevant | 0 | 0 | The paper is a clinical review of gout treatments that mentions pegloticase (peg_uricase) only as a therapeutic option under investigation, without reporting any pharmacokinetic parameters or quantitative disposition data. |
| popPK | Farquhar_2021 | irrelevant | 0 | 0 | This is a literature review focused on efficacy and safety, not a pharmacokinetic study reporting quantitative disposition parameters for peg_uricase. |
| popPK | Li_2023 | relevant | 8 | 4 | The study reports PK parameters (half-life, AUC) for pegloticase in mice, but the values are derived from PET/CT imaging data and figures rather than standard compartmental modeling, and specific numeric AUC values are partially truncated or referenced in figures. |
| popPK | Lipsky_2014 | irrelevant | 4 | 2 | The study focuses on immunogenicity and reports only descriptive peak/trough concentrations and a cited half-life, without providing a compartmental or population PK model with estimated parameters (CL, V, Q). |
| popPK | McGill_2011 | irrelevant | 0 | 0 | The paper is a review of the epidemiology and treatment of gout and does not report any quantitative pharmacokinetic parameters for peg_uricase. |
| popPK | McSweeney_2018 | irrelevant | 2 | 0 | The paper describes a mechanistic mPBPK model for anti-PEG antibody-mediated clearance and does not report standard quantitative disposition parameters (CL, V, t1/2) for peg_uricase (pegloticase) as the primary subject. |
| popPK | Ozer_2022 | irrelevant | 2 | 0 | The study reports PK parameters for a novel uricase-POEGMA conjugate in mice, not for the specific drug peg_uricase (pegloticase), and no numeric values for peg_uricase are provided. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review on nanoparticle pharmacokinetic modeling and does not report specific quantitative PK parameters for peg_uricase. |
| popPK | Quintana_2023 | irrelevant | 2 | 0 | The paper is a review article discussing gout treatments and does not provide original quantitative pharmacokinetic parameter values for pegloticase. |
| popPK | Reinders_2010 | irrelevant | 0 | 0 | The paper is a clinical review of pegloticase (peg_uricase) focusing on efficacy and safety (serum urate levels, adverse events) rather than reporting quantitative pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Richette_2013 | irrelevant | 0 | 0 | The paper is a review of drug discovery strategies for gout and does not report original quantitative pharmacokinetic parameters for peg_uricase. |
| popPK | Richette_2014 | irrelevant | 1 | 0 | This is a review article that discusses pegloticase qualitatively (mentioning antibody effects on clearance) but does not report original quantitative pharmacokinetic parameter values. |
| popPK | Savoca_1984 | irrelevant | 0 | 0 | The study focuses on immunological tolerance and antibody responses to uricase/PEG-uricase in mice, not pharmacokinetic disposition parameters. |
| popPK | Schlesinger_2020 | irrelevant | 0 | 0 | The paper is a clinical review focusing on efficacy and safety outcomes (serum urate, tophi, pain) rather than reporting quantitative pharmacokinetic parameters (CL, V, t1/2) for pegloticase. |
| popPK | Shannon_2012 | irrelevant | 2 | 0 | This is a narrative review of pegloticase that summarizes efficacy and safety but does not report specific quantitative pharmacokinetic parameter values (CL, V, t1/2) in the provided text. |
| popPK | Siebel_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PEGylated Asparaginase (PEG-ASNase), not peg_uricase. |
| popPK | Stamp_2011 | irrelevant | 0 | 0 | The paper is a clinical review of gout management in the elderly and does not report any quantitative pharmacokinetic parameters for peg_uricase. |
| popPK | Sundy_2008 | irrelevant | 2 | 0 | The study mentions pharmacokinetic assessment and half-life but provides no quantitative PK parameter values (CL, V, etc.) in the evidence. |
| popPK | Talkington_2022 | relevant | 8 | 0 | The paper describes a PBPK model for peg_uricase in humans and mice, but the specific numeric parameter values are not present in the provided evidence text. |
| popPK | Tsuji_1985 | irrelevant | 0 | 0 | The study focuses on the immunological properties (antigenicity) of PEG-modified uricase, not on pharmacokinetic parameters. |
| popPK | Veronese_2008 | irrelevant | 0 | 0 | The paper is a general review of PEGylation chemistry and does not report specific quantitative pharmacokinetic parameters for peg_uricase. |
| popPK | Yang_2012 | irrelevant | 0 | 0 | The paper is a review discussing the development and future directions of uricase therapies without reporting original quantitative pharmacokinetic parameter values for peg_uricase. |
| popPK | Yue_2008 | relevant | 10 | 0 | The paper describes a population PK study of pegloticase (peg_uricase) in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Zhang_2012 | irrelevant | 0 | 0 | The study investigates a canine uricase variant (mPEG-UHC), not the specific drug peg_uricase (Pegloticase), which is only mentioned as a comparator. |
| popPK | Zhang_2020 | irrelevant | 2 | 0 | The study is a 26-week toxicity study focusing on immunogenicity and NOAELs, and while it mentions blood clearance, no quantitative PK parameters (CL, V, t1/2) are provided in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpeg_uricase%5D&amp;body=Drug%3A%20peg_uricase%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_peg_uricase%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
