<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lanoteplase&quot;}]"></div>

# Lanoteplase

- **generic name:** Lanoteplase
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06245](https://go.drugbank.com/drugs/DB06245) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Kostis_2002_reference](drugs/drug_lanoteplase/Lanoteplase_Kostis2002_reference.md) | — | 1-compartment (no model) | 2 | Kostis JB et al., Comparison of pharmacokinetics of lanot…, Clinical pharmacokinetics (2002) | [10.2165/00003088-200241060-00005](https://doi.org/10.2165/00003088-200241060-00005) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Vachharajani_2011_reference](drugs/drug_lanoteplase/Lanoteplase_Vachharajani2011_reference.md) | — | 1-compartment (no model) | 0 | Vachharajani NN et al., The effects of age and gender on the ph…, British journal of clinical… (2011) | [10.1111/j.1365-2125.2011.04003.x](https://doi.org/10.1111/j.1365-2125.2011.04003.x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 16:23 | 6:28 | 1/1/0 | 0/0/0 | 0/0/0 | 85,371/48,437 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 28 matched, 28 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Vachharajani_2011.pdf` | Vachharajani NN et al., The effects of age and gender on the ph…, British journal of clinical… (2011) | popPK | 10 | [10.1111/j.1365-2125.2011.04003.x](https://doi.org/10.1111/j.1365-2125.2011.04003.x) | [21545481](https://pubmed.ncbi.nlm.nih.gov/21545481) | The study reports quantitative pharmacokinetic parameters (CL, Vss) for lanoteplase in healthy human subjects with specific numeric values provided in the abstract. |
| `Kostis_2002.pdf` | Kostis JB et al., Comparison of pharmacokinetics of lanot…, Clinical pharmacokinetics (2002) | popPK | 9 | [10.2165/00003088-200241060-00005](https://doi.org/10.2165/00003088-200241060-00005) | [12074692](https://pubmed.ncbi.nlm.nih.gov/12074692) | The study reports quantitative pharmacokinetic parameters (clearance, half-life) for lanoteplase in humans, with specific numeric values provided in the abstract. |
| `Komoriya_2007.pdf` | Komoriya K et al., Characterization of the hepatic disposi…, Drug metabolism and disposi… (2007) | popPK | 8 | [10.1124/dmd.106.012518](https://doi.org/10.1124/dmd.106.012518) | [17178768](https://pubmed.ncbi.nlm.nih.gov/17178768) | The study reports quantitative disposition parameters (uptake clearance, rate constants) for lanoteplase in rodents, but specific numeric values are not present in the provided abstract text. |

<sub>queue written 2026-12-14 16:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Azaro_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and safety of crenigacestat, taladegib, LY3023414, and abemaciclib, with no mention of lanoteplase. |
| popPK | Bendell_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of LY3023414, not lanoteplase. |
| popPK | Chiorean_2023 | irrelevant | 0 | 0 | The study evaluates abemaciclib and other agents in pancreatic cancer and does not involve lanoteplase. |
| popPK | Gusev_2018 | irrelevant | 0 | 0 | The text is a general review of thrombolytic therapy history and does not report any quantitative pharmacokinetic parameters for lanoteplase. |
| PGx | Gusev_2018 | not_relevant | 0 | 0 | The text is a general review of thrombolytic therapy history and does not mention lanoteplase or any pharmacogenomic effects. |
| popPK | Komoriya_2007 | relevant | 8 | 2 | The study reports quantitative disposition parameters (uptake clearance, rate constants) for lanoteplase in rodents, but specific numeric values are not present in the provided abstract text. |
| PGx | Komoriya_2007 | not_relevant | 0 | 0 | The paper describes the pharmacokinetics of lanoteplase in rodents and the role of specific receptors (LRP, ASGP) in its disposition, but it does not report on human genetic variants or genotypes affecting these parameters. |
| popPK | Kondo_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of LY3023414, not lanoteplase. |
| PGx | Kostis_2002 | not_relevant | 0 | 0 | The paper compares the pharmacokinetics of lanoteplase and alteplase but does not investigate the impact of any gene variant or genotype on these parameters. |
| popPK | Llevadot_2000 | irrelevant | 2 | 0 | The paper is a clinical trial summary that mentions qualitative PK properties (reduced clearance, prolonged half-life) but provides no quantitative PK parameter values or compartmental models. |
| popPK | Llevadot_2001 | irrelevant | 2 | 0 | This is a narrative review of bolus fibrinolytics that discusses lanoteplase but does not provide original quantitative pharmacokinetic parameter values (CL, V, etc.) in the text. |
| popPK | Nordt_1999 | irrelevant | 2 | 0 | The paper is a review of pharmacokinetic and pharmacodynamic data without providing original quantitative parameter values in the evidence. |
| popPK | Sweeney_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of samotolisib and enzalutamide, not lanoteplase. |
| popPK | Tolaney_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of abemaciclib, not lanoteplase. |
| popPK | Verstraete_1999 | irrelevant | 0 | 0 | The paper is a review of newer thrombolytic agents that mentions lanoteplase only qualitatively (comparing half-life to alteplase) without providing quantitative PK parameters or a PK model. |
| PGx | Verstraete_2000 | not_relevant | 0 | 0 | The text describes the development and general clinical efficacy of third-generation thrombolytics, including lanoteplase, but does not mention any gene variants, genotypes, or pharmacogenomic effects on PK/PD parameters. |
| popPK | Zauderer_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of LY3023414, not lanoteplase. |
| popPK | den_1998 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial (InTIME) focused on angiographic outcomes and safety, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| PGx | den_1998 | not_relevant | 0 | 0 | The paper reports a clinical trial comparing lanoteplase and alteplase based on weight-adjusted dosing, but it does not investigate or report any pharmacogenomic effects (gene variants) on PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blanoteplase%5D&amp;body=Drug%3A%20lanoteplase%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lanoteplase%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-14 16:18 UTC</sub>
