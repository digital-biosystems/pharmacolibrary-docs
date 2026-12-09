<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C01D&quot;,&quot;href&quot;:&quot;atc/C01D.md&quot;},{&quot;label&quot;:&quot;isosorbide mononitrate&quot;}]"></div>

# isosorbide mononitrate

- **generic name:** isosorbide mononitrate
- **ATC codes:** `C01DA14`
- **DrugBank:** [DB01020](https://go.drugbank.com/drugs/DB01020) · **PubChem:** [CID 27661](https://pubchem.ncbi.nlm.nih.gov/compound/27661)
- **molar mass:** 191.1388 g/mol (C6H9NO6) — DrugBank
- **groups:** approved, investigational

## About

Isosorbide mononitrate is a vasodilator medication used to treat heart-related chest pain, heart failure, and esophageal spasms. It is administered orally in tablet or capsule forms, with good absorption from the gut. It is available as a generic medication and is widely prescribed.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q423401](https://www.wikidata.org/wiki/Q423401), [Wikipedia](https://en.wikipedia.org/wiki/Isosorbide_mononitrate?oldid=1356471938) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=isosorbide_mononitrate).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `GSTM1` substrate, `XDH` substrate | DrugBank actor |
| metabolism | small intestine | `XDH` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ADH5 (substrate), GUCY1A2 (activator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 10:24 | 0:01 | 0/0/0 | 0/0/0 | 0/0/0 | 1,396/147 | einfracz / qwen3.8-27b | 0 | 0/5 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 27 matched, 26 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Karlsson_1993_PAGE.pdf` | Mats O. Karlsson et al., Population Analysis Of A Slow-Release N…, PAGE (1993) | popPK | 9 |  |  | The paper is a population PK study of isosorbide mononitrate, but only relative changes (e.g., 25% higher volume) are mentioned in the abstract without specific numeric parameter values. |
| `Johnson_1981.pdf` | Johnson KI et al., Relationship between the pharmacodynami…, Arzneimittel-Forschung (1981) | pd | 5 |  | [7196234](https://www.ncbi.nlm.nih.gov/pubmed/7196234) | metadata signals extractable PD data (concentration-effect) |

<sub>queue written 2026-12-08 10:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bennett_1984 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasorelaxation in rabbit aortic rings and does not report pharmacokinetic disposition parameters for isosorbide mononitrate. |
| popPK | Boettcher_2022 | irrelevant | 0 | 0 | The study is a pharmacodynamic (hemodynamic) interaction trial for vericiguat and isosorbide mononitrate, reporting blood pressure and heart rate changes rather than quantitative pharmacokinetic parameters (CL, V, ka, etc.) for isosorbide mononitrate. |
| PD | Boettcher_2022 | not_relevant | 2 | 1 | The study reports only qualitative hemodynamic changes (mean differences in BP/HR) and explicitly states no consistent dose-dependent PD effects were noted, without providing numeric PD parameters or concentration-effect curves. |
| popPK | Cabré_2026 | irrelevant | 0 | 0 | The paper is a narrative review of cardiovascular pharmacotherapy and does not report quantitative pharmacokinetic parameters for isosorbide mononitrate. |
| PD | Cabré_2026 | not_relevant | 0 | 0 | The paper is a narrative review of cardiovascular pharmacotherapy and does not report any specific pharmacodynamic or exposure-response data for isosorbide mononitrate. |
| popPK | Frampton_1992 | irrelevant | 0 | 0 | The paper is a review of nicorandil, and isosorbide mononitrate is only mentioned as a comparator for adverse events without any pharmacokinetic data. |
| PD | Frampton_1992 | not_relevant | 0 | 0 | The text is a review of nicorandil and only qualitatively compares its efficacy and side effects to isosorbide mononitrate without providing any numeric PD parameters or exposure-response data for isosorbide mononitrate. |
| PGx | Frampton_1992 | not_relevant | 0 | 0 | The paper is a review of nicorandil's pharmacology and efficacy, with no mention of pharmacogenomics or genetic variants affecting isosorbide mononitrate PK/PD. |
| popPK | Greenberg_1991 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of vascular relaxation and cGMP elevation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Johnson_1981 | irrelevant | 0 | 0 | no_text gate: only 143 chars of text extracted (&lt; 400) |
| PD | Johnson_1981 | not_relevant | 0 | 0 | The paper studies isosorbide dinitrate, not isosorbide mononitrate. |
| popPK | Karlsson_1993_PAGE | relevant | 9 | 1 | The paper is a population PK study of isosorbide mononitrate, but only relative changes (e.g., 25% higher volume) are mentioned in the abstract without specific numeric parameter values. |
| PGx | Karlsson_1993_PAGE | not_relevant | 0 | 0 | The paper analyzes PK parameters of isosorbide mononitrate in relation to study type and concomitant medication (beta-blockers), but does not investigate or report any effects based on gene variants or genotypes. |
| popPK | Ki_2018 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of end-tidal carbon dioxide on cerebral oxygen saturation and does not report pharmacokinetic parameters for isosorbide mononitrate. |
| PD | Ki_2018 | not_relevant | 0 | 0 | The paper analyzes the relationship between end-tidal CO2 and cerebral oxygen saturation, not the pharmacodynamics of isosorbide mononitrate. |
| popPK | Lee_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of malonyl-sildenafil in mice, using isosorbide mononitrate only as a probe for drug-drug interactions (hypotension) rather than as the subject of PK analysis. |
| PD | Lee_2023 | not_relevant | 0 | 0 | The paper focuses on a PDE5 inhibitor (malonyl-sildenafil); isosorbide mononitrate is used only as a negative control to demonstrate lack of systemic interaction, with no PD or exposure-response analysis performed for it. |
| popPK | Merz_1992 | relevant | 4 | 5 | The study reports non-compartmental PK parameters (AUC, Cmax, MRT) for isosorbide mononitrate, but lacks specific compartmental parameters like clearance (CL) or volume (V) required for population PK modeling. |
| PD | Merz_1992 | not_relevant | 2 | 1 | The paper reports bioequivalence and qualitative PD observations (plateau effect on SBP &gt;1.5 umol/l) but does not provide numeric PD parameters (Emax, EC50) or a fitted concentration-effect curve. |
| popPK | Momi_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacological properties of NCX 6560 and atorvastatin, using isosorbide mononitrate only as a positive control/comparator without reporting its pharmacokinetic parameters. |
| PD | Momi_2007 | not_relevant | 0 | 0 | The paper focuses on NCX 6560 and atorvastatin; isosorbide mononitrate is only mentioned as a positive control in a single-dose mortality and blood pressure experiment without any dose-response curve or PD parameter estimation. |
| PGx | Panfili_2012 | not_relevant | 0 | 0 | The paper reports a pharmacodynamic adverse effect (bladder hypotonia) of ranolazine, not a pharmacogenomic effect on the PK/PD of isosorbide mononitrate. |
| popPK | Pello_1992 | irrelevant | 2 | 1 | The study focuses on isosorbide dinitrate as the subject drug, reporting only plasma concentration ranges for its metabolite isosorbide mononitrate without providing specific PK parameters like clearance or volume. |
| PD | Pello_1992 | not_relevant | 2 | 1 | The study reports PK parameters and a qualitative change in blood pressure response to a challenge dose (tolerance), but does not provide a concentration-effect curve or numeric PD parameters (Emax, EC50) for isosorbide mononitrate. |
| popPK | Sinnappah_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of metformin, not isosorbide mononitrate. |
| PD | Sinnappah_2020 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of metformin in haemodialysis patients and does not contain any data or analysis regarding isosorbide mononitrate or any pharmacodynamic/exposure-response relationships. |
| popPK | Somogyi-Végh_2019 | irrelevant | 0 | 0 | The paper is a retrospective analysis of drug interaction prevalence in pharmacy dispensing data and does not report any pharmacokinetic parameters for isosorbide mononitrate. |
| PD | Somogyi-Végh_2019 | not_relevant | 0 | 0 | The paper is a retrospective analysis of drug interaction prevalence in prescription data and contains no pharmacokinetic or pharmacodynamic modeling or numeric PD parameters. |
| popPK | Stokes_1999 | irrelevant | 1 | 0 | The study focuses on pharmacodynamic effects (blood pressure and pulse wave) and only mentions plasma nitrate concentrations without reporting quantitative pharmacokinetic parameters like clearance or volume. |
| PD | Stokes_1999 | not_relevant | 3 | 2 | The study reports qualitative changes in blood pressure and pulse wave parameters at peak and trough concentrations but does not provide a concentration-effect curve or numeric PD parameters (e.g., EC50, Emax) for isosorbide mononitrate. |
| popPK | Stokes_2003 | irrelevant | 0 | 0 | The study focuses on pharmacodynamic effects (blood pressure and pulse wave contour) rather than pharmacokinetic parameters, and no PK values are reported. |
| PD | Stokes_2003 | not_relevant | 2 | 1 | The paper reports qualitative and percentage changes in hemodynamic parameters (e.g., 50% decrease in augmentation index) but does not provide concentration-effect data, PK/PD modeling, or numeric PD parameters like Emax or EC50. |
| popPK | Stokes_2003_2 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of blood pressure and pulse wave contour, reporting no pharmacokinetic parameters for isosorbide mononitrate. |
| PD | Stokes_2003_2 | not_relevant | 2 | 1 | The paper reports qualitative pharmacodynamic effects (BP reduction) and statistical significance but does not provide numeric PD parameters (Emax, EC50) or a concentration-effect curve. |
| popPK | Thadani_1988 | irrelevant | 1 | 0 | The text is a qualitative review discussing general pharmacokinetic properties without reporting any specific quantitative parameter values (e.g., CL, V, t1/2) for isosorbide mononitrate. |
| PD | Thadani_1988 | not_relevant | 1 | 0 | The text is a qualitative review stating that plasma concentrations of isosorbide mononitrate do not reliably predict clinical effects due to tolerance, and it provides no numeric PD parameters or concentration-effect curves. |
| popPK | unknown_1994 | irrelevant | 0 | 0 | no_text gate: only 120 chars of text extracted (&lt; 400) |
| PD | unknown_1994 | not_relevant | 0 | 0 | The provided text is only a title and file description for a conference abstract book, containing no specific data, models, or numeric parameters for isosorbide mononitrate. |
| popPK | unknown_2016 | irrelevant | 0 | 0 | no_text gate: only 107 chars of text extracted (&lt; 400) |
| PD | unknown_2016 | not_relevant | 0 | 0 | The provided text is only a conference header and contains no data, analysis, or mention of isosorbide mononitrate pharmacodynamics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bisosorbide_mononitrate%5D&amp;body=Drug%3A%20isosorbide_mononitrate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_isosorbide_mononitrate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
