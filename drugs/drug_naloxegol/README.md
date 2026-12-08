<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A06A&quot;,&quot;href&quot;:&quot;atc/A06A.md&quot;},{&quot;label&quot;:&quot;naloxegol&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Naloxegol_AlHuniti2016_reference&quot;,&quot;label&quot;:&quot;Al-Huniti_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_naloxegol/Naloxegol_AlHuniti2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# naloxegol

- **generic name:** naloxegol
- **ATC codes:** `A06AH03`
- **DrugBank:** [DB09049](https://go.drugbank.com/drugs/DB09049) · **PubChem:** [CID 56959087](https://pubchem.ncbi.nlm.nih.gov/compound/56959087)
- **molar mass:** 651.794 g/mol (C34H53NO11) — DrugBank
- **groups:** approved, investigational

## About

Naloxegol is a peripherally acting opioid receptor antagonist used to treat constipation caused by opioid medication. It is administered orally in tablet form. The drug is authorised in the European Union and is widely used for its intended indication.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q15708351](https://www.wikidata.org/wiki/Q15708351), [Wikipedia](https://en.wikipedia.org/wiki/Naloxegol?oldid=1322744851) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| naloxegol | parent | 651.794 | C34H53NO11 | DrugBank | [56959087](https://pubchem.ncbi.nlm.nih.gov/compound/56959087) | Al-Huniti_2016, Al-Huniti_2016_2, Al-Huniti_2017 |

## Start here

> **Al-Huniti_2016_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> healthy subjects and patients with OIC and non-OIC. [Run it in the simulator](drugs/drug_naloxegol/Naloxegol_AlHuniti2016_reference.md?tab=Simulation) · [record](drugs/drug_naloxegol/Naloxegol_AlHuniti2016_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): ka</sub> | [Al-Huniti_2016_reference](drugs/drug_naloxegol/Naloxegol_AlHuniti2016_reference.md) | ▶ model + simulator | 1-compartment, oral | 2 | Al-Huniti N et al., Population pharmacokinetics of naloxego…, British journal of clinical… (2016) | [10.1111/bcp.12756](https://doi.org/10.1111/bcp.12756) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states cumhaz</sub> | [Al-Huniti_2016_2_nlmixr2lib_ded](drugs/drug_naloxegol/Naloxegol_AlHuniti2016v2_nlmixr2lib_ded.md) | — | nonlinear / manual (no model) | 0 | Al-Huniti N et al., Population Exposure-Response Modeling o…, CPT: pharmacometrics & syst… (2016) | [10.1002/psp4.12099](https://doi.org/10.1002/psp4.12099) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_sbm](drugs/drug_naloxegol/Naloxegol_AlHuniti2016v2_nlmixr2lib_sbm.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [Al-Huniti_2017_nlmixr2lib](drugs/drug_naloxegol/Naloxegol_AlHuniti2017_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Al-Huniti N et al., Population Exposure-Response Modeling S…, CPT: pharmacometrics & syst… (2017) | [10.1002/psp4.12229](https://doi.org/10.1002/psp4.12229) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [AlHuniti_2013_ACoP_proportion_of_responders](drugs/drug_naloxegol/pd_AlHuniti_2013_ACoP_proportion_of_responders.md) | proportion of responders ← naloxegol · direct Emax (saturable) effect | — | Nidal Al-Huniti et al., Exposure Response Modeling and Simulati… (2013) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Al-Huniti_2016_2_DED](drugs/drug_naloxegol/pd_Al_Huniti_2016_2_DED.md) | diary entry discontinuation ← naloxegol · time-to-event model | — | Al-Huniti N et al., Population Exposure-Response Modeling o…, CPT: pharmacometrics & syst… (2016) | [10.1002/psp4.12099](https://doi.org/10.1002/psp4.12099) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Al-Huniti_2016_2_SBM](drugs/drug_naloxegol/pd_Al_Huniti_2016_2_SBM.md) | number of spontaneous bowel movements (SBMs) ← naloxegol · categorical (graded) response model | — | Al-Huniti N et al., Population Exposure-Response Modeling o…, CPT: pharmacometrics & syst… (2016) | [10.1002/psp4.12099](https://doi.org/10.1002/psp4.12099) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Al-Huniti_2017_SBM_response](drugs/drug_naloxegol/pd_Al_Huniti_2017_SBM_response.md) | weekly probability of response ← naloxegol · categorical (graded) response model | — | Al-Huniti N et al., Population Exposure-Response Modeling S…, CPT: pharmacometrics & syst… (2017) | [10.1002/psp4.12229](https://doi.org/10.1002/psp4.12229) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Al-Huniti_2017_dropout](drugs/drug_naloxegol/pd_Al_Huniti_2017_dropout.md) | time to discontinuation ← naloxegol · time-to-event model | — | Al-Huniti N et al., Population Exposure-Response Modeling S…, CPT: pharmacometrics & syst… (2017) | [10.1002/psp4.12229](https://doi.org/10.1002/psp4.12229) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [AlHuniti_2014_ACoP_DED](drugs/drug_naloxegol/pd_AlHuniti_2014_ACoP_DED.md) | diary entry discontinuation ← naloxegol · time-to-event model | — | N Al-Huniti et al., Population Exposure-Efﬁcacy Response An… (2014) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [AlHuniti_2014_ACoP_SBMs](drugs/drug_naloxegol/pd_AlHuniti_2014_ACoP_SBMs.md) | spontaneous bowel movements ← naloxegol · categorical (graded) response model | — | N Al-Huniti et al., Population Exposure-Efﬁcacy Response An… (2014) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=naloxegol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2C19` inhibitor, `CYP2D6` inhibitor, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: OPRM1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:08 | 0:01 | 4/0/0 | 7/0/0 | 0/0/0 | 2,697/28 | einfracz / qwen3.8-27b | 7 | 1/6 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 21 matched, 21 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 4  ·  extracted 0  ·  needs review 4  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Al-Huniti_2016.pdf` | Al-Huniti N et al., Population pharmacokinetics of naloxego…, British journal of clinical… (2016) | popPK | 10 | [10.1111/bcp.12756](https://doi.org/10.1111/bcp.12756) | [26317320](https://pubmed.ncbi.nlm.nih.gov/26317320) | The paper reports a population PK model for naloxegol with explicit numeric values for CL/F, Vc/F, and absorption rate constants in the abstract. |
| `Hruska_2024.pdf` | Hruska MW et al., Population Pharmacokinetics of Naloxego…, Clinical pharmacology in dr… (2024) | popPK | 10 | [10.1002/cpdd.1457](https://doi.org/10.1002/cpdd.1457) | [39110083](https://pubmed.ncbi.nlm.nih.gov/39110083) | The paper describes a population PK model for naloxegol, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |
| `Yu_2016.pdf` | Yu J et al., Key Findings from Preclinical and Clini…, Drug metabolism and disposi… (2016) | pgx | 8 | [10.1124/dmd.115.066720](https://doi.org/10.1124/dmd.115.066720) | [26424199](https://www.ncbi.nlm.nih.gov/pubmed/26424199) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Yu_2018.pdf` | Yu J et al., Risk of Clinically Relevant Pharmacokin…, Drug metabolism and disposi… (2018) | pgx | 7 | [10.1124/dmd.117.078691](https://doi.org/10.1124/dmd.117.078691) | [29572333](https://www.ncbi.nlm.nih.gov/pubmed/29572333) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |

<sub>queue written 2026-10-04 16:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Al-Huniti_2016 | not_relevant | 0 | 0 | The study analyzes demographic and clinical covariates (e.g., CYP3A4 inhibitors, race, gender) but does not report any pharmacogenomic effects based on specific gene variants or genotypes. |
| popPK | Al-Huniti_2017 | irrelevant | 0 | 0 | The paper describes a population exposure-response (efficacy) model for dose selection, not a pharmacokinetic model, and does not report quantitative PK parameters like clearance or volume. |
| PGx | Bui_2016 | not_relevant | 0 | 0 | The study investigates drug-drug interactions with CYP3A modulators, not the effect of a specific gene variant or genotype on pharmacokinetics. |
| PGx | Coluzzi_2022 | not_relevant | 2 | 0 | The paper is a general review of P-glycoprotein and opioids; it mentions naloxegol as a P-gp substrate but does not report specific pharmacogenomic data or quantitative PK/PD effects of gene variants on naloxegol. |
| PGx | Gudin_2020 | not_relevant | 0 | 0 | The paper discusses drug-drug and drug-food interactions affecting naloxegol PK, but does not report pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Hruska_2024 | relevant | 10 | 0 | The paper describes a population PK model for naloxegol, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |
| popPK | Lawson_2016 | irrelevant | 0 | 0 | The paper is a health utility analysis of naloxegol's efficacy on constipation and does not report any pharmacokinetic parameters. |
| PGx | Leppert_2016 | not_relevant | 3 | 5 | The paper mentions a potential association between CYP3A5 polymorphism and race-based PK differences (AUC/Cmax), but it is a review article that cites other studies rather than reporting primary pharmacogenomic data or fitted effect sizes for specific gene variants. |
| PGx | Yu_2016 | not_relevant | 0 | 0 | The paper is a review of drug-drug interactions (DDIs) and mentions naloxegol only as a CYP3A substrate, without reporting any pharmacogenomic effects on its PK or PD parameters. |
| PGx | Yu_2018 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions (DDIs) involving CYP3A and transporters, not pharmacogenomic effects of gene variants on naloxegol's PK/PD. |
| PGx | Zhou_2016 | not_relevant | 0 | 0 | The paper focuses on drug-drug interactions (DDIs) mediated by CYP3A and P-gp modulators, not on pharmacogenomic effects of genetic variants on naloxegol PK/PD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnaloxegol%5D&amp;body=Drug%3A%20naloxegol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_naloxegol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-04 16:54 UTC</sub>
