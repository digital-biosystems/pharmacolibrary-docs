<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;trametinib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Trametinib_Ravix2024_reference&quot;,&quot;label&quot;:&quot;Ravix_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trametinib/Trametinib_Ravix2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Trametinib_Balakirouchenane2020_final_tra_model&quot;,&quot;label&quot;:&quot;Balakirouchenane_2020_final_tra_model&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_trametinib/Trametinib_Balakirouchenane2020_final_tra_model.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

# trametinib

- **generic name:** trametinib
- **ATC codes:** `L01EE01`
- **DrugBank:** [DB08911](https://go.drugbank.com/drugs/DB08911) · **PubChem:** [CID 11707110](https://pubchem.ncbi.nlm.nih.gov/compound/11707110)
- **molar mass:** 615.3948 g/mol (C26H23FIN5O4) — DrugBank
- **groups:** approved, investigational

## About

Trametinib is a protein kinase inhibitor and MEK inhibitor used to treat various cancers, including melanoma and non-small-cell lung carcinoma. The medication is administered orally in tablet form. It is authorised in the European Union for the treatment of melanoma and glioma.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7833138](https://www.wikidata.org/wiki/Q7833138), [Wikipedia](https://en.wikipedia.org/wiki/Trametinib?oldid=1374787236) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| trametinib | parent | 615.395 | C26H23FIN5O4 | DrugBank | [11707110](https://pubchem.ncbi.nlm.nih.gov/compound/11707110) | Balakirouchenane_2020, Ouellet_2016, Ravix_2024 |
| dabrafenib | metabolite | 519.56 | C23H20F3N5O2S2 | PubChem | [44462760](https://pubchem.ncbi.nlm.nih.gov/compound/44462760) | Balakirouchenane_2020 |
| hydroxy-dabrafenib | metabolite | 535.559 | C23H20F3N5O3S2 | PubChem | [57989740](https://pubchem.ncbi.nlm.nih.gov/compound/57989740) | Balakirouchenane_2020 |

## Start here

> **Ravix_2024_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> adult oncology patients with solid tumours, n = 33. [Run it in the simulator](drugs/drug_trametinib/Trametinib_Ravix2024_reference.md?tab=Simulation) · [record](drugs/drug_trametinib/Trametinib_Ravix2024_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Ravix_2024 · CL</text><circle cx="408.1" cy="30.0" r="4" fill="#78909c"><title>Ravix_2024 · CL: 4.2 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Ouellet_2016 · CL/F</text><circle cx="225.1" cy="46.0" r="4" fill="#ef6c00"><title>Ouellet_2016 · CL/F: 1.26 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Ravix_2024_reference](drugs/drug_trametinib/Trametinib_Ravix2024_reference.md) | ▶ model + simulator | 2-compartment, IV | 4 | Ravix A et al., Population Pharmacokinetics of Trametin…, Cancers (2024) | [10.3390/cancers16122193](https://doi.org/10.3390/cancers16122193) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Ouellet_2016_reference](drugs/drug_trametinib/Trametinib_Ouellet2016_reference.md) | — | 1-compartment (no model) | 1 | Ouellet D et al., Population pharmacokinetics and exposur…, Cancer chemotherapy and pha… (2016) | [10.1007/s00280-016-2993-y](https://doi.org/10.1007/s00280-016-2993-y) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Balakirouchenane_2020_dlt](drugs/drug_trametinib/Trametinib_Balakirouchenane2020_dlt.md) | — | parent + metabolite (no model) | 0 | Balakirouchenane D et al., Population Pharmacokinetics/Pharmacodyn…, Cancers (2020) | [10.3390/cancers12040931](https://doi.org/10.3390/cancers12040931) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: T3_output_variable</sub><br><sub>blocking: T3_topology_template</sub> | [↳ final_tra_model](drugs/drug_trametinib/Trametinib_Balakirouchenane2020_final_tra_model.md) | ▶ model + simulator | 2-compartment, oral | 6 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ no_dlt](drugs/drug_trametinib/Trametinib_Balakirouchenane2020_no_dlt.md) | — | parent + metabolite (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Groenland_2023_OS](drugs/drug_trametinib/pd_Groenland_2023_OS.md) | overall survival ← trametinib · time-to-event model | — | Groenland SL et al., Exposure-response analyses of BRAF- and…, Cancer chemotherapy and pha… (2023) | [10.1007/s00280-023-04517-8](https://doi.org/10.1007/s00280-023-04517-8) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Groenland_2023_PFS](drugs/drug_trametinib/pd_Groenland_2023_PFS.md) | progression-free survival ← trametinib · time-to-event model | — | Groenland SL et al., Exposure-response analyses of BRAF- and…, Cancer chemotherapy and pha… (2023) | [10.1007/s00280-023-04517-8](https://doi.org/10.1007/s00280-023-04517-8) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 08:06 | 0:04 | 2/3/0 | 2/0/0 | 0/0/0 | 3,725/169 | einfracz / qwen3.8-27b | 13 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 4  ·  **relevant:** 2
- **records:** 5  ·  extracted 1  ·  needs review 1  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Takada_2024.pdf` | Takada M et al., Population Pharmacokinetics, Pharmacody…, Veterinary and comparative… (2024) | popPK | 8 | [10.1111/vco.12989](https://doi.org/10.1111/vco.12989) | [38889903](https://pubmed.ncbi.nlm.nih.gov/38889903) | The study is a pharmacokinetic assessment in dogs, but specific disposition parameters (CL, Vd) are not provided, only steady-state concentration and qualitative saturation kinetics. |

<sub>queue written 2026-11-24 08:06 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Goldwirt_2021_2 | relevant | 3 | 0 | The study reports individual Bayesian-estimated AUC and Ctrough for trametinib, which are quantitative exposure parameters, but the specific numeric values are not provided in the abstract or evidence text. |
| PGx | Goldwirt_2021_2 | not_relevant | 0 | 0 | The study reports pharmacokinetic-pharmacodynamic relationships for the drugs but does not investigate genetic variants or their impact on PK/PD parameters. |
| popPK | Groenland_2023 | irrelevant | 2 | 1 | The study reports exposure-response relationships and concentration thresholds (Cmin) for efficacy, but does not provide quantitative population pharmacokinetic parameters (CL, V, Q, ka) or a compartmental model. |
| PGx | Groenland_2023 | not_relevant | 0 | 0 | The study analyzes exposure-response relationships (PK to PD/outcome) but does not report the effect of gene variants or genotypes on PK/PD parameters. |
| popPK | Hartman_2023 | irrelevant | 0 | 0 | This in-vitro melanoma study reports drug-response EC50 values, not trametinib disposition parameters. |
| popPK | Infante_2012 | irrelevant | 5 | 0 | The study reports only qualitative PK descriptors (half-life, variability, peak:trough ratio) without numeric values for clearance, volume, or compartmental model parameters. |
| PGx | Infante_2012 | not_relevant | 0 | 0 | The paper describes a standard phase 1 dose-escalation trial reporting population PK/PD and safety, but it does not analyze any relationship between gene variants/genotypes and PK or PD parameters. |
| popPK | Isberner_2022 | relevant | 8 | 2 | Human trametinib PK is modeled, but readable CL/F and V/F estimates are not provided here; the extracted numeric AUC is not a disposition parameter. |
| popPK | Kim_2019_2 | irrelevant | 2 | 0 | The paper is a narrative review discussing PK/PD considerations in melanoma treatment, and no specific quantitative disposition parameter values (CL, V, etc.) for trametinib are present in the provided text. |
| PGx | Kim_2019_2 | not_relevant | 1 | 2 | The text is a general review abstract focusing on standard-of-care melanoma therapies and PK/PD modeling, but it does not report specific pharmacogenomic associations (gene variants affecting PK/PD) for trametinib. |
| popPK | Ouellet_2016 | relevant | 10 | 2 | The paper describes a population PK model for trametinib and identifies covariates affecting clearance, but specific numeric parameter values (CL, V, Q) are not listed in the provided evidence, only qualitative relationships and concentration medians. |
| PGx | Ouellet_2016 | not_relevant | 0 | 0 | The paper analyzes standard demographic and physiological covariates (sex, weight, renal/hepatic function) and clinical tumor markers (LDH, stage) but does not investigate genetic variants or pharmacogenomic covariates. |
| popPK | Pfeifer_2023 | irrelevant | 0 | 0 | This in-vitro cell-sensitivity study reports trametinib EC50 effects, not pharmacokinetic disposition parameters. |
| popPK | Takada_2024 | relevant | 8 | 2 | The study is a pharmacokinetic assessment in dogs, but specific disposition parameters (CL, Vd) are not provided, only steady-state concentration and qualitative saturation kinetics. |
| PGx | Takada_2024 | not_relevant | 0 | 0 | The study reports general pharmacokinetic and pharmacodynamic data for trametinib in dogs, but it does not investigate or report any association between specific gene variants/genotypes and these parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this page](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Btrametinib%5D&body=Drug%3A%20trametinib%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_trametinib/%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 08:06 UTC</sub>
