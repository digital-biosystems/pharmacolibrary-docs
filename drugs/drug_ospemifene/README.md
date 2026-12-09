<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G03X&quot;,&quot;href&quot;:&quot;atc/G03X.md&quot;},{&quot;label&quot;:&quot;ospemifene&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ospemifene_Kubota2014_reference&quot;,&quot;label&quot;:&quot;Kubota_2014_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ospemifene/Ospemifene_Kubota2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ospemifene_Kubota2017_reference&quot;,&quot;label&quot;:&quot;Kubota_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ospemifene/Ospemifene_Kubota2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# ospemifene

- **generic name:** ospemifene
- **ATC codes:** `G03XC05`
- **DrugBank:** [DB04938](https://go.drugbank.com/drugs/DB04938) · **PubChem:** [CID 3036505](https://pubchem.ncbi.nlm.nih.gov/compound/3036505)
- **molar mass:** 378.891 g/mol (C24H23ClO2) — DrugBank
- **groups:** approved

## About

Ospemifene is a selective estrogen receptor modulator used to treat dyspareunia, which is pain during sexual intercourse, mainly in postmenopausal women. It is taken orally as a tablet. The medication is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7107372](https://www.wikidata.org/wiki/Q7107372), [Wikipedia](https://en.wikipedia.org/wiki/Ospemifene?oldid=1329012723) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ospemifene | parent | 378.891 | C24H23ClO2 | DrugBank | [3036505](https://pubchem.ncbi.nlm.nih.gov/compound/3036505) | Kubota_2014_PAGE, Kubota_2017 |

## Start here

> **Kubota_2017_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> adult women. [Run it in the simulator](drugs/drug_ospemifene/Ospemifene_Kubota2017_reference.md?tab=Simulation) · [record](drugs/drug_ospemifene/Ospemifene_Kubota2017_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Kubota_2014_PAGE · CL/F</text><circle cx="526.7" cy="30.0" r="4" fill="#ef6c00"><title>Kubota_2014_PAGE · CL/F: 9.16 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Kubota_2017 · CL/F</text><circle cx="526.7" cy="46.0" r="4" fill="#ef6c00"><title>Kubota_2017 · CL/F: 9.16 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T3_topology_template</sub><br><sub>blocking: T6_deviations</sub> | [Kubota_2014_PAGE_reference](drugs/drug_ospemifene/Ospemifene_Kubota2014_reference.md) | ▶ model + simulator | 2-compartment, oral | 5 | Ryuji Kubota et al., Population Pharmacokinetics of Ospemife…, PAGE (2014) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: Vd, Tlag left at base-class defaults</sub> | [Kubota_2017_reference](drugs/drug_ospemifene/Ospemifene_Kubota2017_reference.md) | ▶ model + simulator | 2-compartment, oral | 5 | Kubota R et al., Population pharmacokinetics of ospemife…, International journal of cl… (2017) | [10.5414/CP202821](https://doi.org/10.5414/CP202821) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ospemifene).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | liver | `CYP2B6` substrate, `CYP2C19` substrate, `CYP2C9` substrate, `CYP2D6` inhibitor, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ESR1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:38 | 0:21 | 2/0/0 | 0/0/0 | 0/0/0 | 7,035/2,960 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kubota_2014_PAGE.pdf` | Ryuji Kubota et al., Population Pharmacokinetics of Ospemife…, PAGE (2014) | popPK | 10 |  |  | The abstract explicitly provides quantitative population PK parameters (CL/F, V2/F, Q/F, V3/F, ka) for ospemifene in humans. |
| `Lehtinen_2013.pdf` | Lehtinen T et al., Effects of cytochrome P450 inhibitors a…, Biopharmaceutics & drug dis… (2013) | pgx | 7 | [10.1002/bdd.1853](https://doi.org/10.1002/bdd.1853) | [23852652](https://www.ncbi.nlm.nih.gov/pubmed/23852652) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Tolonen_2013.pdf` | Tolonen A et al., Ospemifene metabolism in humans in vitr…, Drug metabolism and drug in… (2013) | pgx | 7 | [10.1515/dmdi-2013-0016](https://doi.org/10.1515/dmdi-2013-0016) | [23729558](https://www.ncbi.nlm.nih.gov/pubmed/23729558) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |

<sub>queue written 2026-12-07 22:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Lehtinen_2013 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions with CYP modulators (phenotypic effects), not the impact of specific gene variants or genotypes on ospemifene pharmacokinetics. |
| PGx | Tolonen_2013 | not_relevant | 2 | 0 | The paper describes the metabolic pathways and CYP enzyme involvement for ospemifene but does not report any pharmacogenomic study linking specific gene variants/genotypes to changes in PK/PD parameters. |
| PGx | Turpeinen_2013 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (effect of ospemifene on other drugs) and general CYP enzyme activity, but it does not report on genetic variants or pharmacogenomic factors affecting ospemifene pharmacokinetics or pharmacodynamics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bospemifene%5D&amp;body=Drug%3A%20ospemifene%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ospemifene%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 22:38 UTC</sub>
