<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Ecklonia cava&quot;}]"></div>

# Ecklonia cava

- **generic name:** Ecklonia cava
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19252](https://go.drugbank.com/drugs/DB19252) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Ecklonia_cava">Wikipedia</a></small></p>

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
| 2026-12-12 15:58 | 13:33 | 0/0/0 | 0/0/0 | 0/0/0 | 446,992/13,064 | einfracz / qwen3.8-27b | 16 | 6/10 | 16/0 | 0 |

## Coverage

- **PubMed hits:** 40 matched, 43 returned
- **screened:** 16  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Choi_2015.pdf` | Choi BW et al., Multifunctional activity of polyphenoli…, Phytotherapy research : PTR (2015) | pd | 4 | [10.1002/ptr.5282](https://doi.org/10.1002/ptr.5282) | [25640212](https://www.ncbi.nlm.nih.gov/pubmed/25640212) | metadata signals extractable PD data (IC50) |
| `Phong_2025.pdf` | Phong NV et al., Potent β-glucuronidase inhibition by br…, International journal of bi… (2025) | pd | 4 | [10.1016/j.ijbiomac.2025.147487](https://doi.org/10.1016/j.ijbiomac.2025.147487) | [40915449](https://www.ncbi.nlm.nih.gov/pubmed/40915449) | metadata signals extractable PD data (IC50) |
| `You_2015.pdf` | You HN et al., Phlorofucofuroeckol A isolated from Eck…, European journal of pharmac… (2015) | pd | 4 | [10.1016/j.ejphar.2015.02.003](https://doi.org/10.1016/j.ejphar.2015.02.003) | [25680946](https://www.ncbi.nlm.nih.gov/pubmed/25680946) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 15:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahn_2004 | irrelevant | 0 | 0 | The paper reports in-vitro enzyme kinetics (IC50, Ki) for phlorotannins from Ecklonia cava against HIV-1, not pharmacokinetic parameters (CL, V, etc.) for the seaweed itself. |
| popPK | Ali_2026 | irrelevant | 0 | 0 | This is an exercise physiology study measuring performance and metabolic markers (glucose, lactate, power) following supplementation, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Alzarea_2025 | irrelevant | 0 | 0 | The study is a *in silico* virtual screening and molecular dynamics simulation of seaweed metabolites targeting neuraminidase 1; it does not involve the drug ecklonia_cava as a subject of pharmacokinetic analysis. |
| popPK | Artan_2008 | irrelevant | 0 | 0 | The study reports in vitro antiviral activity (EC50) of a compound derived from Ecklonia cava, not pharmacokinetic parameters. |
| popPK | Athukorala_2006 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antiproliferative and antioxidant properties, containing no pharmacokinetic data. |
| popPK | Balasubramaniyam_2026 | irrelevant | 0 | 0 | The paper is a narrative review of marine compounds for antiviral activity, reporting IC50 values for dieckol (from Ecklonia cava) against viral proteases, not pharmacokinetic parameters. |
| popPK | Cho_2019 | irrelevant | 0 | 0 | The paper is a phytochemical study focusing on the isolation and antiviral activity of phlorotannins from Ecklonia cava, and contains no pharmacokinetic data. |
| popPK | Cho_2023 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of dieckol (isolated from Ecklonia cava) on AGE/RAGE pathways and does not report any pharmacokinetic parameters. |
| popPK | Choi_2015 | irrelevant | 0 | 0 | The study focuses on the in-vitro biological and enzymatic activities of polyphenols isolated from Ecklonia cava, with no pharmacokinetic data or disposition parameters. |
| popPK | Jung_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of hepatoprotective effects and does not report pharmacokinetic parameters for Ecklonia cava. |
| popPK | Kang_2010 | irrelevant | 0 | 0 | The paper investigates the antidiabetic therapeutic effects and signaling mechanisms of Ecklonia cava but does not report any pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| popPK | Kang_2011 | irrelevant | 0 | 0 | The study focuses on in vitro antioxidant properties of a compound isolated from Ecklonia cava and does not report any pharmacokinetic parameters. |
| popPK | Kang_2012 | irrelevant | 0 | 0 | The study focuses on in vitro tyrosinase inhibition and molecular docking of a compound isolated from Ecklonia cava, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Kim_2012 | irrelevant | 0 | 0 | The study investigates the mechanism of action (SGLT1 inhibition and insulin secretion) of Ecklonia cava in diabetic mice, but does not report pharmacokinetic parameters (CL, V, etc.) for the drug itself. |
| popPK | Kim_2014 | irrelevant | 0 | 0 | The study investigates the antimicrobial and enzymatic inhibitory properties of Ecklonia cava extracts on bacteria in fish, not the pharmacokinetics of Ecklonia cava itself. |
| popPK | Kim_2019 | irrelevant | 0 | 0 | This paper investigates the in-vitro tyrosinase inhibitory activity and molecular docking of phlorotannins from Ecklonia cava, containing no pharmacokinetic or disposition parameters. |
| popPK | Kim_2022 | irrelevant | 0 | 0 | This is a review of the sedative-hypnotic effects of Ecklonia cava phlorotannins and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Kim_2024 | irrelevant | 0 | 0 | The study evaluates antiviral activity and molecular docking in vitro, not pharmacokinetic parameters. |
| popPK | Kwon_2013 | irrelevant | 0 | 0 | The study reports in vitro antiviral activity (IC50, hemagglutination inhibition) of phlorotannins isolated from *Ecklonia cava* against a virus, not pharmacokinetic disposition parameters of the drug itself. |
| popPK | Lee_2010 | irrelevant | 0 | 0 | The study investigates the pharmacological mechanism (enzyme inhibition) and glucose-lowering effect of dieckol in mice, but does not report quantitative pharmacokinetic parameters (CL, V, ka) for the compound. |
| popPK | Lee_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of anti-metastatic activity in cancer cells and does not report any pharmacokinetic parameters or disposition data for Ecklonia cava. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The paper reports enzyme inhibition (IC50) and blood glucose AUC data, not pharmacokinetic parameters (CL, V, ka, t1/2) for Ecklonia cava. |
| popPK | Lee_2017 | irrelevant | 0 | 0 | The study investigates the enzyme inhibitory activity and effect on blood glucose levels of a compound from Ecklonia cava, but does not report pharmacokinetic parameters (CL, V, etc.) for Ecklonia cava or its constituents. |
| popPK | Lee_2019 | irrelevant | 0 | 0 | The paper is an in vitro and in silico study of enzyme inhibition (BACE1/AChE) and molecular docking, containing no pharmacokinetic parameters (CL, V, t1/2) for Ecklonia cava or its phlorotannins. |
| popPK | Lee_2020 | irrelevant | 0 | 0 | This is a biomaterials study on an endotracheal tube coating using phlorotannin derived from Ecklonia cava, not a pharmacokinetic study of the drug itself. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | This is a review on marine animal by-products for cosmetics and does not contain any pharmacokinetic data or parameters for ecklonia_cava. |
| popPK | Park_2018 | irrelevant | 0 | 0 | The study investigates in vitro enzyme inhibition of alpha-glucosidase by phlorotannins derived from Ecklonia cava, not the pharmacokinetics of the drug itself. |
| popPK | Park_2018_2 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assessment of neurotoxicity protection and antioxidant activity, reporting no pharmacokinetic parameters. |
| popPK | Pereira_2021 | irrelevant | 0 | 0 | The paper is a review of seaweed diets and neurodegenerative diseases, containing no pharmacokinetic study or quantitative disposition parameters for ecklonia_cava. |
| popPK | Phong_2025 | irrelevant | 0 | 0 | The paper focuses on the in-vitro enzymatic inhibition of β-glucuronidase by Ecklonia cava metabolites, not on the pharmacokinetic parameters of the drug itself. |
| popPK | Ryu_2011 | irrelevant | 0 | 0 | The study reports in-vitro enzymatic activity (IC50) of phlorotannins from Ecklonia cava on influenza neuraminidase, containing no pharmacokinetic parameters (CL, V, ka, etc.) for the algae or its compounds. |
| popPK | Shin_2022 | irrelevant | 0 | 0 | The paper is a study on the regioselective synthesis and in-vitro cytotoxicity of dieckol derivatives, containing no pharmacokinetic data. |
| popPK | Suryaningtyas_2026 | irrelevant | 0 | 0 | The study is purely in vitro (enzymatic inhibition, cell cultures, molecular docking) and reports no in vivo pharmacokinetic parameters (CL, V, ka, etc.) for Ecklonia cava or its metabolites. |
| popPK | Wijesinghe_2011 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on ACE inhibition by phlorotannins, not a pharmacokinetic study of Ecklonia cava. |
| popPK | Yan_2021 | irrelevant | 0 | 0 | The paper reports in vitro antiviral activity (IC50) of dieckol, a compound from Ecklonia cava, not pharmacokinetic parameters for the drug itself. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The paper is a review of medicinal plants as SARS-CoV-2 protease inhibitors, reporting in-vitro IC50 values for Ecklonia cava compounds rather than population pharmacokinetic parameters. |
| popPK | Yasuda_2024 | irrelevant | 0 | 0 | The study is a mechanistic investigation of neuroprotective pathways and does not report pharmacokinetic parameters for Ecklonia cava. |
| popPK | Yoon_2009 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assessment of tyrosinase inhibition and melanin formation in cells, containing no pharmacokinetic data (CL, V, t1/2) for Ecklonia cava. |
| popPK | You_2015 | irrelevant | 0 | 0 | The study reports enzyme inhibition (IC50) and glycemic effects, but contains no pharmacokinetic disposition parameters (CL, V, ka, etc.) for Ecklonia cava or its constituents. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Becklonia_cava%5D&amp;body=Drug%3A%20ecklonia_cava%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ecklonia_cava%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
