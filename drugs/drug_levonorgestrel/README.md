<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G03A&quot;,&quot;href&quot;:&quot;atc/G03A.md&quot;},{&quot;label&quot;:&quot;levonorgestrel&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Levonorgestrel_Adeojo2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Adeojo_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_levonorgestrel/Levonorgestrel_Adeojo2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# levonorgestrel

- **generic name:** levonorgestrel
- **ATC codes:** `G03AA07`, `G03AB03`, `G03AC03`, `G03AD01`, `G03FA11`, `G03FB09`
- **DrugBank:** [DB00367](https://go.drugbank.com/drugs/DB00367) · **PubChem:** [CID 13109](https://pubchem.ncbi.nlm.nih.gov/compound/13109)
- **molar mass:** 312.4458 g/mol (C21H28O2) — DrugBank
- **groups:** approved, investigational

## About

Levonorgestrel is a synthetic progestin used for hormonal contraception and the treatment of endometriosis and adenomyosis. It is typically taken orally as a tablet, or delivered via intrauterine devices and subcutaneous implants for longer-term release. It is a widely used essential medicine available as a generic drug in many regions.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q416950](https://www.wikidata.org/wiki/Q416950), [Wikipedia](https://en.wikipedia.org/wiki/Levonorgestrel?oldid=1352426285) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| levonorgestrel | parent | 312.446 | C21H28O2 | DrugBank | [13109](https://pubchem.ncbi.nlm.nih.gov/compound/13109) | Adeojo_2024, Kim_2023, Li_2026, Reinecke_2018, Stanczyk_2022 |

## Start here

> **Adeojo_2024_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Pooled across four trials in adult women (Adeojo 2024 Supplementary Table S1): Back 1987 (n = 5, healthy women, oral and intravenous levonorgestrel crossover, co-administered with ethinylestradiol), Kook 2002 (n = 16, single oral dose), Carten 2012 (n = 21, two oral doses 12 h apart, crossover with, n = 80. [Run it in the simulator](drugs/drug_levonorgestrel/Levonorgestrel_Adeojo2024_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_levonorgestrel/Levonorgestrel_Adeojo2024_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Adeojo_2024_nlmixr2lib](drugs/drug_levonorgestrel/Levonorgestrel_Adeojo2024_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 6 | Adeojo (2024) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2, released</sub> | [Kim_2023_nlmixr2lib_biexprelease](drugs/drug_levonorgestrel/Levonorgestrel_Kim2023_nlmixr2lib_biexprelease.md) | — | nonlinear / manual (no model) | 0 | Kim (2023) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states released</sub> | [↳ nlmixr2lib_firstorderrelease](drugs/drug_levonorgestrel/Levonorgestrel_Kim2023_nlmixr2lib_firstorderrelease.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_vaginal, vaginal_lumen, vaginal_…</sub> | [Li_2026_nlmixr2lib_pbpk](drugs/drug_levonorgestrel/Levonorgestrel_Li2026_nlmixr2lib_pbpk.md) | — | nonlinear / manual (no model) | 0 | Li (2026) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect, shbg, depot_ethinylestradiol,…</sub> | [Reinecke_2018_nlmixr2lib_coc](drugs/drug_levonorgestrel/Levonorgestrel_Reinecke2018_nlmixr2lib_coc.md) | — | nonlinear / manual (no model) | 0 | Reinecke I et al., An Integrated Population Pharmacokineti…, Journal of clinical pharmac… (2018) | [10.1002/jcph.1288](https://doi.org/10.1002/jcph.1288) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect, shbg</sub> | [↳ nlmixr2lib_implant](drugs/drug_levonorgestrel/Levonorgestrel_Reinecke2018_nlmixr2lib_implant.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_iusrelease](drugs/drug_levonorgestrel/Levonorgestrel_Reinecke2018_nlmixr2lib_iusrelease.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect, shbg</sub> | [↳ nlmixr2lib_ivoral](drugs/drug_levonorgestrel/Levonorgestrel_Reinecke2018_nlmixr2lib_ivoral.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect, shbg</sub> | [↳ nlmixr2lib_lngius12](drugs/drug_levonorgestrel/Levonorgestrel_Reinecke2018_nlmixr2lib_lngius12.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect, shbg</sub> | [↳ nlmixr2lib_lngius20](drugs/drug_levonorgestrel/Levonorgestrel_Reinecke2018_nlmixr2lib_lngius20.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect, shbg</sub> | [↳ nlmixr2lib_lngius8](drugs/drug_levonorgestrel/Levonorgestrel_Reinecke2018_nlmixr2lib_lngius8.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect, shbg</sub> | [↳ nlmixr2lib_progestinonlypill](drugs/drug_levonorgestrel/Levonorgestrel_Reinecke2018_nlmixr2lib_progestinonlypill.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Stanczyk_2022_nlmixr2lib](drugs/drug_levonorgestrel/Levonorgestrel_Stanczyk2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Stanczyk FZ et al., Extended regimen of a levonorgestrel/et…, PloS one (2022) | [10.1371/journal.pone.0279640](https://doi.org/10.1371/journal.pone.0279640) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Naqvi_1984_reference](drugs/drug_levonorgestrel/Levonorgestrel_Naqvi1984_reference.md) | — | 1-compartment (no model) | 0 | Naqvi RH et al., Pharmacokinetics of levonorgestrel in t…, Contraception (1984) | [10.1016/0010-7824(84)90081-7](https://doi.org/10.1016/0010-7824(84)90081-7) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Markiewicz_1994_AP](drugs/drug_levonorgestrel/pd_Markiewicz_1994_AP.md) | alkaline phosphatase (AP) activity biomarker turnover ← levonorgestrel | — | Markiewicz L et al., Estrogenic and progestagenic activities…, The Journal of steroid bioc… (1994) | [10.1016/0960-0760(94)90254-2](https://doi.org/10.1016/0960-0760(94)90254-2) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Markiewicz_1994_AP_2](drugs/drug_levonorgestrel/pd_Markiewicz_1994_AP_2.md) | alkaline phosphatase (AP) activity biomarker turnover ← levonorgestrel | — | Markiewicz L et al., Estrogenic and progestagenic activities…, The Journal of steroid bioc… (1994) | [10.1016/0960-0760(94)90254-2](https://doi.org/10.1016/0960-0760(94)90254-2) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.">Not simulated</span> <span class="pk-badge pk-badge--neutral" title="Adverse-reaction risk allele; no quantitative PK/PD parameter effect.">safety allele</span> | **UGT1A1** | `safety` — adverse-reaction risk (HLA / safety allele) — no parameter shift | safety_allele | [Agyemang_2023](drugs/drug_levonorgestrel/pgx_Agyemang_2023_UGT1A1_safety.md) | Agyemang N et al., Pharmacogenetic interactions of efavire…, Pharmacogenetics and genomi… (2023) | [10.1097/FPC.0000000000000501](https://doi.org/10.1097/FPC.0000000000000501) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2B6** | `Q19` · AUCt | metabolism | [Agyemang_2023](drugs/drug_levonorgestrel/pgx_Agyemang_2023_CYP2B6_Q19.md) | Agyemang N et al., Pharmacogenetic interactions of efavire…, Pharmacogenetics and genomi… (2023) | [10.1097/FPC.0000000000000501](https://doi.org/10.1097/FPC.0000000000000501) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **NAT2** | `Q19` · AUCt | metabolism | [Agyemang_2023](drugs/drug_levonorgestrel/pgx_Agyemang_2023_NAT2_Q19.md) | Agyemang N et al., Pharmacogenetic interactions of efavire…, Pharmacogenetics and genomi… (2023) | [10.1097/FPC.0000000000000501](https://doi.org/10.1097/FPC.0000000000000501) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=levonorgestrel).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP2B6` metabolism, `CYP3A4` substrate, `CYP3A5` substrate, `NAT2` metabolism, `UGT1A1` safety_allele | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate, `NAT2` metabolism, `UGT1A1` safety_allele | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| — | liver | `SRD5A1` inhibitor | DrugBank actor |
| — | prostate gland | `AR` binder, `SRD5A1` inhibitor | DrugBank actor |
| — | skin | `SRD5A1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ESR1 (other/unknown), NR3C1 (binder), PGR (modulator), SHBG (binder), SHBG (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:52 | 0:01 | 13/1/0 | 2/0/0 | 1/0/2 | 1,257/87 | einfracz / qwen3.8-27b | 16 | 1/15 | 16/0 | 0 |

## Coverage

- **PubMed hits:** 371 matched, 114 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 14  ·  extracted 1  ·  needs review 12  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Molins_2018_ACoP_2.pdf` | Emilie A Molins et al., Population pharmacokinetics of 1.5 mg l… (2018) | popPK | 10 |  |  | Study reports population PK parameters for levonorgestrel, but specific numeric values for CL, Vss, and Ka are described qualitatively (e.g., "smaller Cmax", "longer half-lives") without explicit figures in the provided text. |

<sub>queue written 2026-12-08 05:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abel_2008 | not_relevant | 0 | 0 | The study investigates drug-drug interactions with maraviroc in a mixed-phenotype population and does not report genotype-stratified PK/PD results for levonorgestrel. |
| popPK | Balazki_2025_PAGE | irrelevant | 0 | 0 | The paper describes a simulation software tool (CTS) for predicting drug-drug interactions and does not report original quantitative pharmacokinetic parameters (e.g., CL, V) derived from data for levonorgestrel. |
| popPK | Cano-Nicolau_2016 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study using zebrafish and cell lines to investigate endocrine disruption, not a pharmacokinetic study, and it contains no disposition parameters (CL, V, etc.). |
| PGx | Chen_2013 | not_relevant | 0 | 0 | The study evaluates drug-drug interactions (vortioxetine with oral contraceptives) and does not report on pharmacogenomic effects of gene variants on levonorgestrel. |
| PGx | Cherala_2014 | not_relevant | 0 | 0 | The study examines the effect of the drug levonorgestrel on CYP2C9 activity (a drug-drug interaction), rather than the effect of a genetic variant on the PK/PD of levonorgestrel. |
| PGx | Cicali_2021 | not_relevant | 0 | 0 | The paper focuses on drug-drug interactions (CYP3A4 inhibitors/inducers) and physiological factors (BMI), reporting no pharmacogenomic effects of genetic variants on levonorgestrel PK. |
| PGx | Cicali_2022 | not_relevant | 0 | 0 | The paper focuses on CYP3A4-mediated drug-drug interactions (DDIs) and physiologically-based pharmacokinetic modeling, not on genetic variants affecting levonorgestrel pharmacokinetics. |
| popPK | Cicali_2023_PAGE | irrelevant | 1 | 1 | The paper is a PBPK modeling simulation of a subcutaneous implant, providing simulation outputs (mean plasma concentrations) rather than empirically extracted PK parameter values (CL, V, ka) for the drug itself. |
| PGx | Cicali_2023_PAGE | not_relevant | 0 | 0 | The paper focuses on drug-drug interactions (CYP3A4 induction/inhibition) via rifampin/itraconazole, not pharmacogenomic variants or genotypes. |
| popPK | Czarny_2019 | irrelevant | 0 | 0 | This is an in-vitro ecotoxicology study measuring the effect of levonorgestrel on algal growth, not a pharmacokinetic study of levonorgestrel disposition in an organism. |
| popPK | Darwish_2014 | irrelevant | 1 | 0 | The study focuses on the population pharmacokinetic model for ethinyl estradiol (EE), not levonorgestrel, and no numerical PK parameters for levonorgestrel are reported in the evidence. |
| PGx | Edelman_2012 | not_relevant | 0 | 0 | The paper studies the effect of the drug (COC) on CYP3A4 activity (midazolam clearance) in obese women, but does not report on genetic variants or genotypes affecting levonorgestrel PK/PD. |
| PGx | Falcão_2013 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (eslicarbazepine) rather than the effect of a gene variant or genotype. |
| PGx | Fallah_2012 | not_relevant | 0 | 0 | The paper compares the effects of oral contraceptives on metabolic markers (leptin, adiponectin, lipids) between two groups but does not measure the pharmacokinetic (e.g., plasma concentrations) or pharmacodynamic parameters of levonorgestrel itself. |
| popPK | FischerHolzhausen_2025_PAGE | relevant | 8 | 3 | The paper describes a PBPK model for levonorgestrel and reports specific concentration values (in µmol/L) for plasma and tissues (myometrium/endometrium), but does not list standard compartmental PK parameters like CL, V, or half-life directly in the text, relying instead on simulated predictions compared to observed data. |
| popPK | Fotherby_1990 | irrelevant | 3 | 0 | The paper is a review discussing problems in pharmacokinetic analysis and lacks specific quantitative parameter values in the provided evidence. |
| popPK | Fraczkiewicz_2025_PAGE | irrelevant | 2 | 0 | The paper describes a PBPK modeling study where levonorgestrel is one of several comedications used to validate the model for gastric emptying effects, but no specific quantitative PK parameters for levonorgestrel are reported in the text or evidence. |
| PGx | Frey_2016 | not_relevant | 0 | 0 | The study evaluates a drug-drug interaction between riociguat and levonorgestrel, not a pharmacogenomic effect. |
| popPK | García_2024 | irrelevant | 2 | 0 | The paper focuses on developing novel analytical mathematical solutions for convolution in PK models, using levonorgestrel only as a theoretical application case to demonstrate the method, without reporting original quantitative population or compartmental PK parameter values for levonorgestrel. |
| PGx | Hatorp_2003 | not_relevant | 0 | 0 | The study investigates drug-drug interactions on the pharmacokinetics of repaglinide, not pharmacogenomic effects on levonorgestrel. |
| popPK | Higgins_2016 | irrelevant | 0 | 0 | The study evaluates sexual function and satisfaction outcomes in users of levonorgestrel contraceptives but does not report any pharmacokinetic parameters. |
| PGx | Hoehndorf_2012 | not_relevant | 0 | 0 | The paper suggests a drug-disease association (levonorgestrel and cystic fibrosis) using network analysis but does not report specific pharmacokinetic or pharmacodynamic parameters affected by genetic variants. |
| popPK | Hofmann_2020 | relevant | 10 | 2 | This is a population pharmacokinetic study of levonorgestrel, but the provided text only contains relative exposure comparisons (folds) and qualitative statements, lacking specific numeric PK parameter values (CL, V, ka, etc.). |
| PGx | Huth_2024 | not_relevant | 0 | 0 | The study evaluates drug-drug interactions between icenticaftor and levonorgestrel, and does not investigate gene variants or genotypes. |
| PGx | Hézode_2019 | not_relevant | 0 | 0 | The study evaluates the safety and efficacy of HCV antivirals (elbasvir/grazoprevir) in women taking oral contraceptives, but it does not report any gene variants, genotypes, or pharmacogenomic effects on the PK/PD of levonorgestrel. |
| popPK | Jeng_1992 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study regarding cell proliferation and does not report pharmacokinetic disposition parameters for levonorgestrel. |
| popPK | Jensen_2023 | relevant | 10 | 3 | The paper reports a population PK model for levonorgestrel with specific exposure (concentration) values in the abstract, but the core PK parameters (CL, V) are not explicitly listed in the provided text. |
| popPK | Jensen_2023_2 | irrelevant | 1 | 0 | The paper describes a method for monitoring protocol compliance via concentration measurements and does not report pharmacokinetic parameters (CL, V, half-life) for levonorgestrel. |
| PGx | Laine_1999 | not_relevant | 0 | 0 | The study examines the effect of a drug (HRT/levonorgestrel) on the pharmacokinetics of tacrine (drug-drug interaction), not the effect of a gene variant or genotype on levonorgestrel. |
| PGx | Le_2021 | not_relevant | 0 | 0 | The paper focuses on drug-drug interactions with CYP3A4 inducers, not pharmacogenomic effects of genetic variants on levonorgestrel pharmacokinetics. |
| PGx | Lingineni_2022 | not_relevant | 0 | 0 | The paper investigates the impact of drug-drug interactions (CYP3A4 inducers) and obesity on levonorgestrel exposure, but does not report pharmacogenomic effects (gene variants/genotypes). |
| popPK | Lundeen_2001 | irrelevant | 0 | 0 | The study is a mechanistic investigation of gene expression (C3 mRNA) in rat uterine tissue, not a pharmacokinetic study, and contains no PK parameters for levonorgestrel. |
| popPK | Luo_2019 | relevant | 10 | 2 | The paper is a population PK study of levonorgestrel, but the provided evidence contains only statistical trends and p-values, with specific numeric parameter values likely in tables or figures not included. |
| popPK | Madhavan_1981 | relevant | 8 | 2 | The study reports a compartmental model and qualitative agreement of half-lives, MCR, and Vd with human data, but specific numeric values for these parameters are not provided in the text. |
| PGx | Malhotra_2009 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions involving fesoterodine; while it mentions CYP2D6 metabolizer status for fesoterodine's metabolite (5-HMT), it does not report any pharmacogenomic effect on the PK or PD parameters of levonorgestrel. |
| popPK | Markiewicz_1994 | irrelevant | 0 | 0 | The study reports in vitro receptor binding potency (EC50, efficacy) rather than in vivo pharmacokinetic disposition parameters like clearance or volume of distribution. |
| popPK | Massaux_2025_PAGE | relevant | 6 | 2 | The paper reports a single simulated Cmax value for levonorgestrel in a PBPK comparison, but lacks a full set of quantitative disposition parameters (CL, V, Q) required for comprehensive PK extraction. |
| popPK | Massaux_2026_PAGE | irrelevant | 3 | 6 | The study uses levonorgestrel as a test case to compare PBPK platform structures (ADAM/R vs Simcyp vs PK-Sim) rather than estimating population PK parameters (CL, V, Q, ka) for the drug itself, focusing instead on absorption metrics (Fa, Cmax, AUC) from virtual simulations. |
| PGx | Mazzarino_2018 | not_relevant | 0 | 0 | The paper focuses on the metabolic profile of SR9009, not the pharmacokinetics or pharmacodynamics of levonorgestrel. |
| PGx | McGready_2003 | not_relevant | 0 | 0 | The study investigates the effect of pregnancy and oral contraceptives (containing levonorgestrel) on the metabolism of proguanil, not the effect of a genetic variant on levonorgestrel's PK/PD. |
| popPK | Molins_2018_ACoP_2 | relevant | 10 | 4 | Study reports population PK parameters for levonorgestrel, but specific numeric values for CL, Vss, and Ka are described qualitatively (e.g., "smaller Cmax", "longer half-lives") without explicit figures in the provided text. |
| PGx | Natale_2016 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (netupitant increasing levonorgestrel exposure), not a pharmacogenomic effect involving a gene variant. |
| PGx | Niculescu_2020 | not_relevant | 0 | 0 | The paper uses levonorgestrel as an example of a drug identified in bioinformatic drug repurposing analyses for Alzheimer's disease; it does not report pharmacokinetic or pharmacodynamic parameters or genetic variants affecting the drug's response. |
| PGx | Palovaara_2003 | not_relevant | 1 | 1 | The paper investigates the effect of hormone pretreatment on CYP2B6 activity using bupropion as a probe substrate, not the effect of a gene variant on levonorgestrel pharmacokinetics. |
| PGx | Palovaara_2003_2 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (OCs affecting omeprazole PK) and does not report pharmacogenomic effects on levonorgestrel PK/PD. |
| PGx | Pinter_2003 | not_relevant | 0 | 0 | The study investigates the effect of VDR genotype on bone metabolism markers, not on the pharmacokinetic or pharmacodynamic parameters of levonorgestrel itself. |
| PGx | Porsová-Dutoit_2006 | not_relevant | 0 | 0 | The text is a general review of male hormonal contraception principles and methods, containing no data on gene variants or genotypes affecting levonorgestrel pharmacokinetics or pharmacodynamics. |
| PGx | Purohit_2025 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions of ritlecitinib, not the effect of gene variants or genotypes on levonorgestrel pharmacokinetics. |
| popPK | Reinecke_2016_PAGE | relevant | 10 | 0 | The paper describes a population PK model for levonorgestrel in humans, but no numeric parameter values (CL, V, Q, etc.) are provided in the evidence; only qualitative descriptions of the model structure are available. |
| popPK | Reinecke_2017 | relevant | 10 | 0 | The paper describes a population PK analysis for levonorgestrel, but no specific quantitative parameter values (CL, V, etc.) are present in the provided evidence text. |
| popPK | Reinecke_2018 | relevant | 10 | 3 | The paper describes an integrated population PK analysis for levonorgestrel, but the abstract provided does not list specific numeric parameter values (CL, V, etc.), which are likely in the main text or tables not included in the evidence. |
| popPK | Reinecke_2019_PAGE | relevant | 9 | 2 | The paper describes an integrated population PK model for levonorgestrel and reports derived exposure metrics (daily doses, serum concentrations), but the specific compartmental PK parameter estimates (CL, V, Q, ka) are not explicitly listed in the provided text. |
| PGx | Roberts_2021 | not_relevant | 0 | 0 | The paper assesses a drug-drug interaction (pharmacokinetic) involving dolutegravir, not a gene variant/genotype. |
| PGx | Rordorf_2005 | not_relevant | 0 | 0 | The paper reports the pharmacokinetics of lumiracoxib, not levonorgestrel. |
| PGx | Sabo_2015 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (faldaprevir) affecting pharmacokinetics, not a pharmacogenomic effect (gene variant/genotype) on levonorgestrel. |
| popPK | Schlachter_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for atogepant, not levonorgestrel, which is only mentioned as a concomitant medication. |
| PGx | Sechaud_2024 | not_relevant | 0 | 0 | The study reports pharmacokinetic interactions between midostaurin and levonorgestrel (drug-drug interaction), not the effect of a gene variant/genotype (pharmacogenomic effect) on levonorgestrel parameters. |
| PGx | Shi_2020 | not_relevant | 0 | 0 | The paper studies fertility control in Brandt's voles and does not report pharmacogenomic effects of gene variants on levonorgestrel's PK or PD. |
| popPK | Stanczyk_2022 | relevant | 9 | 3 | The paper describes a population pharmacokinetic model for levonorgestrel and reports simulated non-compartmental parameters (AUC, Cmax), but the specific model structural parameters (clearance, volume, rate constants) are referenced in supplementary tables not provided in the evidence. |
| PGx | Stanczyk_2024_2 | not_relevant | 2 | 0 | The provided abstract describes a review of progestogen metabolism and mentions that the review discusses how genetic polymorphisms alter metabolism, but it does not report a specific pharmacogenomic effect on a PK or PD parameter for levonorgestrel in the text itself. |
| PGx | Sunaga_2021 | not_relevant | 0 | 0 | The study evaluates a drug-drug interaction (CYP3A4-inducing medications) rather than a pharmacogenomic effect of a specific genetic variant. |
| popPK | Toulitsis_2024 | relevant | 5 | 2 | The paper reports absorption duration and input rate estimates for levonorgestrel from a bioequivalence study re-analysis, but key disposition parameters (CL, V) are not explicitly provided as final values in the text. |
| popPK | Vieira_2019 | irrelevant | 2 | 0 | The study reports raw concentration measurements and qualitative trends for an LNG-IUD but does not report quantitative population pharmacokinetic parameters (CL, V, etc.) for levonorgestrel. |
| popPK | Young_2025 | irrelevant | 0 | 0 | The study is an immunological trial examining HIV co-receptor expression in response to hormonal contraception and does not report pharmacokinetic parameters (CL, V, etc.) for levonorgestrel. |
| popPK | de_2020 | irrelevant | 4 | 3 | Levonorgestrel is used as a probe drug to assess ibrutinib interactions, not as the primary subject for population PK modeling, and while relative GMRs are present, standalone absolute PK parameter values are in Table 3 (not fully provided in text). |
| PGx | de_2020 | not_relevant | 0 | 0 | The study investigates the effect of ibrutinib (a drug) on the pharmacokinetics of levonorgestrel, not the effect of a genetic variant or genotype. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevonorgestrel%5D&amp;body=Drug%3A%20levonorgestrel%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_levonorgestrel%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 08:31 UTC</sub>
