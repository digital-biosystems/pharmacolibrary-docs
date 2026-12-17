<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Odanacatib&quot;}]"></div>

# Odanacatib

- **generic name:** Odanacatib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06670](https://go.drugbank.com/drugs/DB06670) · **PubChem:** [CID 10152654](https://pubchem.ncbi.nlm.nih.gov/compound/10152654)
- **molar mass:** 525.56 g/mol (C25H27F4N3O3S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Odanacatib">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| odanacatib | parent | 525.56 | C25H27F4N3O3S | DrugBank | [10152654](https://pubchem.ncbi.nlm.nih.gov/compound/10152654) | Zajic_2016 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q17 — no SI value to build from</sub> | [Zajic_2016_reference](drugs/drug_odanacatib/Odanacatib_Zajic2016_reference.md) | — | 1-compartment (no model) | 4 | Zajic S et al., The Absolute Bioavailability and Effect…, Drug metabolism and disposi… (2016) | [10.1124/dmd.116.069906](https://doi.org/10.1124/dmd.116.069906) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Anderson_2014_WAI_uNTx_Cr](drugs/drug_odanacatib/pd_Anderson_2014_WAI_uNTx_Cr.md) | weighted average inhibition (WAI) of urine amino-terminal cross-linked telopeptide of type I collagen/creatinine (uNTx/Cr) ← odanacatib · direct Emax (saturable) effect | — | Anderson MS et al., Odanacatib, a selective cathepsin K inh…, The Journal of clinical end… (2014) | [10.1210/jc.2013-1688](https://doi.org/10.1210/jc.2013-1688) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Zajic_2020_uNTx_Cr](drugs/drug_odanacatib/pd_Zajic_2020_uNTx_Cr.md) | urinary N-terminal telopeptide normalized by creatinine ← odanacatib · direct sigmoid Emax (Hill) effect | — | Zajic S et al., A phase 1 pooled PK/PD analysis of bone…, Journal of pharmacokinetics… (2020) | [10.1007/s10928-020-09699-9](https://doi.org/10.1007/s10928-020-09699-9) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Stoch_2013_2_uNTx_Cr](drugs/drug_odanacatib/pd_Stoch_2013_2_uNTx_Cr.md) | urine NTx/creatinine ← Odanacatib · direct Emax (saturable) effect | — | Stoch SA et al., Odanacatib, a selective cathepsin K inh…, British journal of clinical… (2013) | [10.1111/j.1365-2125.2012.04471.x](https://doi.org/10.1111/j.1365-2125.2012.04471.x) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Zajic_2011_PAGE_dfBMD](drugs/drug_odanacatib/pd_Zajic_2011_PAGE_dfBMD.md) | distal forearm bone mineral density ← Odanacatib · disease-progression model | — | Stefan Zajic et al., Semi-mechanistic PK/PD Model of the Eff…, PAGE (2011) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Zajic_2011_PAGE_lsBMD](drugs/drug_odanacatib/pd_Zajic_2011_PAGE_lsBMD.md) | lumbar spine bone mineral density ← Odanacatib · disease-progression model | — | Stefan Zajic et al., Semi-mechanistic PK/PD Model of the Eff…, PAGE (2011) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Zajic_2011_PAGE_uNTx](drugs/drug_odanacatib/pd_Zajic_2011_PAGE_uNTx.md) | creatine adjusted urinary aminoterminal crosslinked telopeptides of Type I collagen (uNTx) ← Odanacatib · direct sigmoid Emax (Hill) effect | — | Stefan Zajic et al., Semi-mechanistic PK/PD Model of the Eff…, PAGE (2011) | — |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=odanacatib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CTSK (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 15:16 | 7:03 | 1/0/0 | 6/0/0 | 0/0/0 | 175,855/24,472 | einfracz / qwen3.8-27b | 4 | 3/1 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 39 matched, 39 returned
- **screened:** 9  ·  **relevant:** 5
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_8 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Jaworowicz_2020.pdf` | Jaworowicz D et al., Population Pharmacokinetic Analysis of…, Journal of clinical pharmac… (2020) | popPK | 10 | [10.1002/jcph.1606](https://doi.org/10.1002/jcph.1606) | [32302427](https://pubmed.ncbi.nlm.nih.gov/32302427) | The paper describes a population PK model for odanacatib in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| `Kassahun_2011.pdf` | Kassahun K et al., Pharmacokinetics and metabolism in rats…, Drug metabolism and disposi… (2011) | popPK | 10 | [10.1124/dmd.110.037184](https://doi.org/10.1124/dmd.110.037184) | [21422190](https://pubmed.ncbi.nlm.nih.gov/21422190) | The paper reports quantitative PK parameters (half-life, bioavailability) for odanacatib in animals, but specific values for clearance (CL) and volume (V) are not explicitly listed in the provided text. |
| `Zajic_2016.pdf` | Zajic S et al., The Absolute Bioavailability and Effect…, Drug metabolism and disposi… (2016) | popPK | 10 | [10.1124/dmd.116.069906](https://doi.org/10.1124/dmd.116.069906) | [27402726](https://pubmed.ncbi.nlm.nih.gov/27402726) | The study reports quantitative PK parameters (CL, Vd, bioavailability) for odanacatib in humans, with specific values provided in the text. |
| `Kassahun_2014.pdf` | Kassahun K et al., Disposition and metabolism of the cathe…, Drug metabolism and disposi… (2014) | popPK | 9 | [10.1124/dmd.113.056580](https://doi.org/10.1124/dmd.113.056580) | [24553380](https://pubmed.ncbi.nlm.nih.gov/24553380) | The paper reports key PK parameters (t1/2, Tmax) and mass balance for odanacatib in humans, but specific values for clearance (CL) and volume (V) are not explicitly listed in the provided text. |
| `Chen_2018.pdf` | Chen X et al., Odanacatib Pharmacokinetics Comparison…, Clinical pharmacology in dr… (2018) | popPK | 8 | [10.1002/cpdd.434](https://doi.org/10.1002/cpdd.434) | [29443463](https://pubmed.ncbi.nlm.nih.gov/29443463) | The study reports quantitative PK parameters (half-life, AUC, Cmax) for odanacatib in humans, but lacks specific values for clearance (CL) or volume of distribution (V). |
| `Stoch_2013_2.pdf` | Stoch SA et al., Odanacatib, a selective cathepsin K inh…, British journal of clinical… (2013) | popPK | 8 | [10.1111/j.1365-2125.2012.04471.x](https://doi.org/10.1111/j.1365-2125.2012.04471.x) | [23013236](https://pubmed.ncbi.nlm.nih.gov/23013236) | The paper reports qualitative PK parameters (half-life, dose proportionality) and PD modeling values, but lacks specific numeric values for clearance (CL) or volume of distribution (V) in the provided text. |
| `Stoch_2017.pdf` | Stoch SA et al., Coadministration of Rifampin Significan…, Journal of clinical pharmac… (2017) | popPK | 8 | [10.1002/jcph.780](https://doi.org/10.1002/jcph.780) | [27321774](https://pubmed.ncbi.nlm.nih.gov/27321774) | The study reports quantitative PK parameters (AUC ratio, half-life) for odanacatib in humans, but lacks specific clearance (CL) or volume (V) values. |
| `Stone_2019.pdf` | Stone JA et al., Clinical and translational pharmacology…, British journal of clinical… (2019) | popPK | 8 | [10.1111/bcp.13869](https://doi.org/10.1111/bcp.13869) | [30663085](https://pubmed.ncbi.nlm.nih.gov/30663085) | The text provides specific quantitative PK parameters for odanacatib in humans, including clearance (13 mL/min), half-life (84.8 hr), and exposure metrics (AUC, Cmin). |

<sub>queue written 2026-12-15 15:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anderson_2014 | relevant | 4 | 2 | The study reports PK parameters (AUC) for odanacatib in humans, but the evidence only provides a geometric mean ratio for sex comparison rather than absolute quantitative disposition parameters (CL, V, ka) or a compartmental model. |
| popPK | Bafail_2020 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of dentin matrix properties and protease inhibition, not a pharmacokinetic study reporting disposition parameters for odanacatib. |
| popPK | Jaworowicz_2020 | relevant | 10 | 2 | The paper describes a population PK model for odanacatib in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Jensen_2010 | irrelevant | 2 | 0 | The study reports only a mean plasma concentration (511.7 nM) and does not provide quantitative disposition parameters such as clearance, volume of distribution, or half-life. |
| popPK | Kassahun_2014 | relevant | 9 | 4 | The paper reports key PK parameters (t1/2, Tmax) and mass balance for odanacatib in humans, but specific values for clearance (CL) and volume (V) are not explicitly listed in the provided text. |
| popPK | Kim_2022 | irrelevant | 0 | 0 | The paper is a high-throughput screen in zebrafish for neuroprotective compounds in Parkinson's disease models and does not mention odanacatib or report any pharmacokinetic parameters for it. |
| popPK | Marcantonio_2014 | irrelevant | 2 | 0 | The study reports only a geometric mean ratio (GMR) for AUC in a drug-drug interaction context, without providing absolute quantitative disposition parameters (CL, V, ka, t1/2) for odanacatib. |
| popPK | McCrea_2019 | irrelevant | 2 | 0 | The study is a Thorough QTc (TQT) safety assessment that mentions PK assessment but provides no quantitative pharmacokinetic parameter values (CL, V, ka, etc.) in the evidence. |
| popPK | Minisola_2014 | irrelevant | 0 | 0 | The paper is a review article that discusses odanacatib's mechanism and clinical efficacy but does not report original quantitative pharmacokinetic parameters (CL, V, etc.). |
| popPK | Police_2015 | irrelevant | 2 | 0 | The paper describes the development and validation of an HPLC method and mentions application to a PK study, but no quantitative pharmacokinetic parameters (CL, V, t1/2, etc.) for odanacatib are provided in the evidence. |
| popPK | Stoch_2013 | irrelevant | 0 | 0 | The study evaluates the effect of odanacatib on warfarin pharmacokinetics, not the pharmacokinetic parameters of odanacatib itself. |
| popPK | Stoch_2013_2 | relevant | 8 | 4 | The paper reports qualitative PK parameters (half-life, dose proportionality) and PD modeling values, but lacks specific numeric values for clearance (CL) or volume of distribution (V) in the provided text. |
| popPK | Stoch_2013_3 | irrelevant | 1 | 0 | The study assesses the effect of odanacatib on the pharmacokinetics of digoxin (a comparator/probe drug), not the disposition parameters of odanacatib itself. |
| popPK | Zajic_2011_PAGE | relevant | 8 | 0 | The paper describes a population PK/PD model for odanacatib in humans, but the specific numeric PK parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Zajic_2020 | irrelevant | 2 | 0 | The paper describes a PK/PD model for biomarkers (uNTx/Cr) and mentions PK data but does not provide quantitative PK parameters (CL, V, etc.) for odanacatib in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bodanacatib%5D&amp;body=Drug%3A%20odanacatib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_odanacatib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 15:13 UTC</sub>
