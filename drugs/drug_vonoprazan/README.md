<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A02B&quot;,&quot;href&quot;:&quot;atc/A02B.md&quot;},{&quot;label&quot;:&quot;vonoprazan&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Vonoprazan_Scarpignato2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Scarpignato_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_vonoprazan/Vonoprazan_Scarpignato2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# vonoprazan

- **generic name:** vonoprazan
- **ATC codes:** `A02BC08`, `A02BD17`
- **DrugBank:** [DB11739](https://go.drugbank.com/drugs/DB11739) · **PubChem:** [CID 15981397](https://pubchem.ncbi.nlm.nih.gov/compound/15981397)
- **molar mass:** 345.39 g/mol (C17H16FN3O2S) — DrugBank
- **groups:** approved, investigational

## About

Vonoprazan is a potassium-competitive acid blocker used to treat gastroduodenal ulcers, reflux esophagitis, and Helicobacter pylori infection. It is taken orally in tablet or capsule form. The drug is approved for use in Japan, Russia, and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27887191](https://www.wikidata.org/wiki/Q27887191), [Wikipedia](https://en.wikipedia.org/wiki/Vonoprazan?oldid=1337697053) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| vonoprazan | parent | 345.39 | C17H16FN3O2S | DrugBank | [15981397](https://pubchem.ncbi.nlm.nih.gov/compound/15981397) | Kong_2020, Mulford_2026, Scarpignato_2022 |

## Start here

> **Scarpignato_2022_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> healthy volunteers (387), patients with GERD (745: Japanese erosive esophagitis and European non-erosive reflux disease or mild erosive esophagitis), and renal-impairment volunteers (24), n = 1156. [Run it in the simulator](drugs/drug_vonoprazan/Vonoprazan_Scarpignato2022_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_vonoprazan/Vonoprazan_Scarpignato2022_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">100</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">1000</text><text x="184" y="34.0" font-size="11" text-anchor="end">Scarpignato_2022 · CL</text><circle cx="216.4" cy="30.0" r="4" fill="#ef6c00"><title>Scarpignato_2022 · CL: 119 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Scarpignato_2022 · CL/F</text><circle cx="216.4" cy="46.0" r="4" fill="#66bb6a"><title>Scarpignato_2022 · CL/F: 119 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Scarpignato_2022_nlmixr2lib](drugs/drug_vonoprazan/Vonoprazan_Scarpignato2022_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 6 | Scarpignato C et al., A Population Pharmacokinetic Model of V…, Journal of clinical pharmac… (2022) | [10.1002/jcph.2019](https://doi.org/10.1002/jcph.2019) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [↳ reference](drugs/drug_vonoprazan/Vonoprazan_Scarpignato2022_reference.md) | — | 1-compartment (no model) | 8 (+4 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.00).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states stomach, duodenum, jejunum, ileum, cec…</sub> | [Kong_2020_nlmixr2lib_dog_pbpk](drugs/drug_vonoprazan/Vonoprazan_Kong2020_nlmixr2lib_dog_pbpk.md) | — | nonlinear / manual (no model) | 0 | Kong WM et al., Physiologically based pharmacokinetic-p…, Acta pharmacologica Sinica (2020) | [10.1038/s41401-019-0353-2](https://doi.org/10.1038/s41401-019-0353-2) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.00).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states stomach, duodenum, jejunum, ileum, cec…</sub> | [↳ nlmixr2lib_human_pbpk](drugs/drug_vonoprazan/Vonoprazan_Kong2020_nlmixr2lib_human_pbpk.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human + animal" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.00).">human + animal</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states stomach, duodenum, jejunum, ileum, cec…</sub> | [↳ nlmixr2lib_rat_pbpk](drugs/drug_vonoprazan/Vonoprazan_Kong2020_nlmixr2lib_rat_pbpk.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3</sub> | [Mulford_2026_nlmixr2lib](drugs/drug_vonoprazan/Vonoprazan_Mulford2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Mulford DJ et al., The pharmacokinetics and safety of vono…, Journal of pediatric gastro… (2026) | [10.1002/jpn3.70368](https://doi.org/10.1002/jpn3.70368) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3</sub> | [↳ nlmixr2lib_maturation](drugs/drug_vonoprazan/Vonoprazan_Mulford2026_nlmixr2lib_maturation.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Echizen_2016_reference](drugs/drug_vonoprazan/Vonoprazan_Echizen2016_reference.md) | — | 1-compartment (no model) | 0 | Echizen H, The First-in-Class Potassium-Competitiv…, Clinical pharmacokinetics (2016) | [10.1007/s40262-015-0326-7](https://doi.org/10.1007/s40262-015-0326-7) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=vonoprazan).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder, `ORM1` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor | DrugBank actor |
| metabolism | brain | `CYP2D6` substrate | DrugBank actor |
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP2B6` substrate, `CYP2C19` inhibitor/substrate, `CYP2C9` substrate, `CYP2D6` substrate, `CYP3A4` substrate, `CYP3A5` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ATP4A (inhibitor), ATP4A (modulator), ATP4B (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 19:31 | 1:09 | 7/1/0 | 0/0/0 | 0/0/0 | 110,355/5,914 | einfracz / qwen3.8-27b | 5 | 1/4 | 5/0 | 2 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 8  ·  extracted 1  ·  needs review 6  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Scarpignato_2023.pdf` | Scarpignato C et al., A translational pharmacokinetic/pharmac…, Alimentary pharmacology & t… (2023) | popPK | 5 | [10.1111/apt.17510](https://doi.org/10.1111/apt.17510) | [37066678](https://pubmed.ncbi.nlm.nih.gov/37066678) | The paper describes a PK/PD model using an existing population PK model for vonoprazan, but no specific numeric PK parameter values (CL, V, ka, etc.) are provided in the evidence. |

<sub>queue written 2026-10-07 19:30 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Gatta_2023 | irrelevant | 0 | 0 | no_text gate: only 104 chars of text extracted (&lt; 400) |
| PD | Gatta_2023 | not_relevant | 1 | 0 | The provided text is only the title of an editorial and does not contain the full text or any numeric PD parameters. |
| popPK | Jung_2026 | relevant | 10 | 1 | The study develops a population PK/PD model for vonoprazan, but the specific numeric parameter estimates (CL, Vd, ka) are contained in Table 2, which is not provided in the evidence. |
| popPK | Mulford_2026 | relevant | 9 | 4 | The study applies a population PK model to vonoprazan in humans, but the specific table containing the model parameters (Table 2) is referenced rather than included in the evidence, leaving only AUC values. |
| popPK | Scarpignato_2023 | relevant | 5 | 0 | The paper describes a PK/PD model using an existing population PK model for vonoprazan, but no specific numeric PK parameter values (CL, V, ka, etc.) are provided in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvonoprazan%5D&amp;body=Drug%3A%20vonoprazan%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vonoprazan%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 19:30 UTC</sub>
