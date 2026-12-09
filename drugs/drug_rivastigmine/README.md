<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06D&quot;,&quot;href&quot;:&quot;atc/N06D.md&quot;},{&quot;label&quot;:&quot;rivastigmine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Rivastigmine_Gobburu2001_reference&quot;,&quot;label&quot;:&quot;Gobburu_2001_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_rivastigmine/Rivastigmine_Gobburu2001_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

# rivastigmine

- **generic name:** rivastigmine
- **ATC codes:** `N06DA03`
- **DrugBank:** [DB00989](https://go.drugbank.com/drugs/DB00989) · **PubChem:** [CID 77991](https://pubchem.ncbi.nlm.nih.gov/compound/77991)
- **molar mass:** 250.3367 g/mol (C14H22N2O2) — DrugBank
- **groups:** approved, investigational

## About

Rivastigmine is an acetylcholinesterase inhibitor used to treat dementia associated with Alzheimer's disease and Parkinson's disease. The drug is given orally or as a transdermal patch, with the patch form often chosen to reduce side effects like nausea. Rivastigmine is widely used in the European Union for Alzheimer's disease, dementia, and Parkinson's disease.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q411887](https://www.wikidata.org/wiki/Q411887), [Wikipedia](https://en.wikipedia.org/wiki/Rivastigmine?oldid=1383534357) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| rivastigmine | parent | 250.337 | C14H22N2O2 | DrugBank | [77991](https://pubchem.ncbi.nlm.nih.gov/compound/77991) | Gobburu_2001 |
| ZNS 114-666 | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: T3_output_variable</sub><br><sub>blocking: T3_topology_template</sub> | [Gobburu_2001_reference](drugs/drug_rivastigmine/Rivastigmine_Gobburu2001_reference.md) | ▶ model + simulator | 1-compartment, oral | 6 | Gobburu JV et al., Pharmacokinetic-pharmacodynamic modelin…, Journal of clinical pharmac… (2001) | [10.1177/00912700122012689](https://doi.org/10.1177/00912700122012689) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Gobburu_2001_AChE](drugs/drug_rivastigmine/pd_Gobburu_2001_AChE.md) | acetylcholinesterase activity ← ZNS 114-666 · direct Emax (saturable) effect | — | Gobburu JV et al., Pharmacokinetic-pharmacodynamic modelin…, Journal of clinical pharmac… (2001) | [10.1177/00912700122012689](https://doi.org/10.1177/00912700122012689) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Manalo_2017_AChE_inhibition](drugs/drug_rivastigmine/pd_Manalo_2017_AChE_inhibition.md) | Acetylcholinesterase inhibition (positive control Rivastigmine) ← Rivastigmine · direct Emax (saturable) effect | — | Manalo RV et al., Coconut (Cocos nucifera) Ethanolic Leaf…, Biomedicines (2017) | [10.3390/biomedicines5020017](https://doi.org/10.3390/biomedicines5020017) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=rivastigmine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | blood | `BCHE` inhibitor | DrugBank actor |
| metabolism | liver | `BCHE` inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| — | blood | `ACHE` inhibitor | DrugBank actor |
| — | neuromuscular junction | `ACHE` inhibitor | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 18:17 | 0:00 | 0/1/0 | 2/0/0 | 0/0/0 | 1,122/73 | einfracz / qwen3.8-27b | 7 | 0/7 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 21 matched, 17 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Macheras_2017_PAGE.pdf` | Panos Macheras et al., Order in patch absorption rates?, PAGE (2017) | popPK | 8 |  |  | The study analyzes the absorption kinetics of rivastigmine patches in humans using Wagner-Nelson, but specific numeric PK parameters (CL, V, ka) are not explicitly listed in the provided text. |

<sub>queue written 2026-12-07 18:17 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Atri_2015 | irrelevant | 0 | 0 | This is a clinical efficacy (AUC of clinical outcome scores) study of memantine-donepezil in Alzheimer's disease; no PK parameters for rivastigmine are reported. |
| popPK | Bhuiyan_2026 | irrelevant | 0 | 0 | Rivastigmine is only used as a comparator/standard in AChE inhibition and docking; no PK parameters for rivastigmine are reported. |
| popPK | Bon_2024 | irrelevant | 0 | 0 | Medicinal chemistry paper synthesizing rivastigmine–indole hybrids with in vitro enzyme inhibition assays; no PK parameters for rivastigmine are reported. |
| popPK | Camargo-Ayala_2024 | irrelevant | 0 | 0 | The paper focuses on the synthesis and in vitro cholinesterase inhibition/antioxidant activity of novel compounds, using rivastigmine only as a comparator in binding energy calculations, with no PK data. |
| PGx | Camargo-Ayala_2024 | not_relevant | 0 | 0 | The paper describes new cholinesterase inhibitors and compares them to rivastigmine, but does not study pharmacogenomic effects on rivastigmine's PK/PD. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | This is a registry-based effectiveness study of cognitive trajectories, not a PK study; no disposition parameters for rivastigmine are reported. |
| popPK | Farlow_2005 | irrelevant | 0 | 0 | The study is a clinical efficacy meta-analysis evaluating cognitive outcomes (ADAS-cog) and does not report any pharmacokinetic parameters for rivastigmine. |
| PGx | Farlow_2005 | not_relevant | 0 | 0 | The paper analyzes the effect of disease progression rate (clinical phenotype) on rivastigmine efficacy, not the effect of a genetic variant or genotype on PK/PD parameters. |
| PGx | Gobburu_2001 | not_relevant | 0 | 0 | The paper reports PK-PD modeling in Alzheimer's patients but does not analyze gene variants or pharmacogenomic effects. |
| popPK | Kato_1999 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of TAK-147 on choline acetyltransferase activity, where rivastigmine serves only as a negative control with no pharmacokinetic parameters reported. |
| PGx | Kato_1999 | not_relevant | 0 | 0 | The paper reports a neurotrophic effect of a different AChE inhibitor (TAK-147) on rat neurons and does not involve a pharmacogenomic effect on rivastigmine. |
| popPK | Lefèvre_2016 | relevant | 4 | 3 | Population PK analysis of rivastigmine in Alzheimer's patients, but reports only steady-state concentrations (not CL/V/ka or model parameters); concentration values are present in tables, though the PK model parameters appear only in referenced prior analyses. |
| popPK | Liu_2021 | irrelevant | 2 | 0 | The study focuses on relating in vivo PK to in vitro permeation data using mechanistic models, and no specific quantitative rivastigmine PK parameter values (CL, V, etc.) are present in the provided evidence. |
| PGx | Liu_2021 | not_relevant | 0 | 0 | The paper focuses on modeling in vivo pharmacokinetics from in vitro permeation data and contains no information regarding gene variants or pharmacogenomics. |
| popPK | Macheras_2017_PAGE | relevant | 8 | 2 | The study analyzes the absorption kinetics of rivastigmine patches in humans using Wagner-Nelson, but specific numeric PK parameters (CL, V, ka) are not explicitly listed in the provided text. |
| popPK | Mamikonyan_2015 | irrelevant | 0 | 0 | The paper is a clinical efficacy study assessing cognitive outcomes in Parkinson's disease patients and does not report pharmacokinetic parameters such as clearance, volume of distribution, or half-life for rivastigmine. |
| PGx | Mamikonyan_2015 | not_relevant | 0 | 0 | The paper reports clinical efficacy and tolerability of rivastigmine in Parkinson's disease patients but contains no analysis of genetic variants or pharmacogenomic effects on PK/PD parameters. |
| popPK | Manalo_2017 | irrelevant | 0 | 0 | Rivastigmine is only an in-vitro AChE-inhibition comparator (IC50 24.52 µg/mL); no PK disposition parameters for rivastigmine are reported. |
| popPK | Mercier_2007 | relevant | 9 | 2 | The study reports quantitative pharmacokinetic parameters (compartmental and non-compartmental) for rivastigmine in humans, but the specific numeric values are not explicitly listed in the provided evidence text, though the abstract confirms their analysis. |
| PGx | Mercier_2007 | not_relevant | 0 | 0 | The study compares pharmacokinetic parameters between different delivery formulations (transdermal patch vs capsules) and adjusts for body weight and gender, but it does not report any gene variant or genotype effects on rivastigmine PK or PD. |
| popPK | Mita_2016 | relevant | 9 | 0 | The paper describes a PK model for rivastigmine, but the specific numeric parameter values are not present in the provided abstract text. |
| PGx | Mita_2016 | not_relevant | 0 | 0 | The paper describes a pharmacokinetic model for dermal absorption but does not investigate the impact of gene variants or genotypes on PK or PD parameters. |
| popPK | Ndongo_2021 | irrelevant | 0 | 0 | This is an in-vitro pharmacodynamic study measuring acetylcholinesterase inhibition (EC50 values), not a pharmacokinetic study reporting disposition parameters for rivastigmine. |
| PGx | Ndongo_2021 | not_relevant | 0 | 0 | The paper describes an analytical method for measuring enzyme inhibition of rivastigmine in vitro, containing no genetic variants, genotypes, or pharmacogenomic analysis. |
| popPK | Wattmo_2011 | irrelevant | 0 | 0 | Clinical outcome study of ChEI efficacy in AD; no PK parameters (CL, V, ka, half-life) for rivastigmine are reported, only mean doses. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brivastigmine%5D&amp;body=Drug%3A%20rivastigmine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rivastigmine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 04:04 UTC</sub>
