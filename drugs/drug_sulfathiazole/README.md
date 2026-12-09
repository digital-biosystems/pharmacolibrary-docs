<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D06B&quot;,&quot;href&quot;:&quot;atc/D06B.md&quot;},{&quot;label&quot;:&quot;sulfathiazole&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Sulfathiazole_Bevill1977_reference&quot;,&quot;label&quot;:&quot;Bevill_1977_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sulfathiazole/Sulfathiazole_Bevill1977_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# sulfathiazole

- **generic name:** sulfathiazole
- **ATC codes:** `D06BA02`, `J01EB07`
- **DrugBank:** [DB06147](https://go.drugbank.com/drugs/DB06147) · **PubChem:** [CID 5340](https://pubchem.ncbi.nlm.nih.gov/compound/5340)
- **molar mass:** 255.317 g/mol (C9H9N3O2S2) — DrugBank
- **groups:** approved, vet_approved, withdrawn

## About

Sulfathiazole is a short-acting sulfonamide antibiotic used to treat vaginal infections and other conditions requiring topical antimicrobial care. It is applied topically or vaginally in forms such as ointments, creams, powders, or tablets. It was withdrawn as a general treatment because less toxic alternatives became available.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q408427](https://www.wikidata.org/wiki/Q408427), [Wikipedia](https://en.wikipedia.org/wiki/Sulfathiazole?oldid=1332223298) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| sulfathiazole | parent | 255.317 | C9H9N3O2S2 | DrugBank | [5340](https://pubchem.ncbi.nlm.nih.gov/compound/5340) | Bevill_1977, Vitková_2021 |

## Start here

> **Bevill_1977_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> sheep. [Run it in the simulator](drugs/drug_sulfathiazole/Sulfathiazole_Bevill1977_reference.md?tab=Simulation) · [record](drugs/drug_sulfathiazole/Sulfathiazole_Bevill1977_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="sheep" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">sheep</span><br><sub>blocking: cross_check_disputed</sub> | [Bevill_1977_reference](drugs/drug_sulfathiazole/Sulfathiazole_Bevill1977_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Bevill RF et al., Disposition of sulfonamides in food-pro…, Journal of pharmaceutical s… (1977) | [10.1002/jps.2600660923](https://doi.org/10.1002/jps.2600660923) |
| <span class="pk-rf" hidden data-species="pig" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [VAN_1994_reference](drugs/drug_sulfathiazole/Sulfathiazole_VAN1994_reference.md) | — | 1-compartment (no model) | 0 | VAN Poucke LSG et al., Pharmacokinetics and Tissue Residues of…, Journal of food protection (1994) | [10.4315/0362-028X-57.9.796](https://doi.org/10.4315/0362-028X-57.9.796) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Vitková_2021_reference](drugs/drug_sulfathiazole/Sulfathiazole_Vitkov2021_reference.md) | — | 1-compartment (no model) | 1 | Vitková Z et al., In-Vivo Analysis and Model-Based Predic…, Molecules (Basel, Switzerla… (2021) | [10.3390/molecules26185602](https://doi.org/10.3390/molecules26185602) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Baran_2006_growth](drugs/drug_sulfathiazole/pd_Baran_2006_growth.md) | growth ← sulfathiazole · inhibition effect | — | Baran W et al., Toxicity and biodegradability of sulfon…, Chemosphere (2006) | [10.1016/j.chemosphere.2006.04.040](https://doi.org/10.1016/j.chemosphere.2006.04.040) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=sulfathiazole).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| — | adipose tissue | `CYP19A1` inducer | DrugBank actor |
| — | ovary | `CYP19A1` inducer | DrugBank actor |
| — | testis | `CYP19A1` inducer | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 21:59 | 0:54 | 1/2/0 | 1/0/0 | 0/0/0 | 41,237/2,368 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 3  ·  extracted 0  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bevill_1977.pdf` | Bevill RF et al., Disposition of sulfonamides in food-pro…, Journal of pharmaceutical s… (1977) | popPK | 10 | [10.1002/jps.2600660923](https://doi.org/10.1002/jps.2600660923) | [903868](https://pubmed.ncbi.nlm.nih.gov/903868) | The paper explicitly reports quantitative disposition parameters (elimination half-life and volume of distribution) for sulfathiazole in sheep. |
| `VAN_1994.pdf` | VAN Poucke LSG et al., Pharmacokinetics and Tissue Residues of…, Journal of food protection (1994) | popPK | 10 | [10.4315/0362-028X-57.9.796](https://doi.org/10.4315/0362-028X-57.9.796) | [31121795](https://pubmed.ncbi.nlm.nih.gov/31121795) | The paper reports quantitative pharmacokinetic parameters (clearance, volume of distribution, half-lives, bioavailability) for sulfathiazole in pigs based on a two-compartment model. |
| `Jain_1995.pdf` | Jain SK et al., Deposition kinetics, metabolism and uri…, DTW. Deutsche tierarztliche… (1995) | popPK | 8 |  | [8591739](https://pubmed.ncbi.nlm.nih.gov/8591739) | The study investigates the pharmacokinetics of sulfathiazole in sheep using a two-compartment model, but the evidence provided is an abstract that describes the findings qualitatively without listing specific numeric parameter values. |
| `Koritz_1977.pdf` | Koritz GD et al., Disposition of sulfonamides in food-pro…, American journal of veterin… (1977) | popPK | 8 |  | [883726](https://pubmed.ncbi.nlm.nih.gov/883726) | The abstract reports the study's focus on sulfathiazole PK in sheep and provides specific numeric values for half-life (1.3 h) and bioavailability (73%), but lacks the full set of disposition parameters (CL, V, ka) typically found in the results or tables of the full paper. |

<sub>queue written 2026-10-07 21:59 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baran_2006 | irrelevant | 0 | 0 | The paper investigates photocatalytic degradation and toxicity of sulfathiazole in aquatic systems, not its pharmacokinetics in a biological host. |
| popPK | Bartlett_2013 | irrelevant | 0 | 0 | The study assesses the toxicity of sulfathiazole to freshwater amphipods, reporting LC50/EC50 values, but contains no pharmacokinetic parameters (clearance, volume, etc.). |
| popPK | Jain_1995 | relevant | 8 | 0 | The study investigates the pharmacokinetics of sulfathiazole in sheep using a two-compartment model, but the evidence provided is an abstract that describes the findings qualitatively without listing specific numeric parameter values. |
| popPK | Koritz_1977 | relevant | 8 | 3 | The abstract reports the study's focus on sulfathiazole PK in sheep and provides specific numeric values for half-life (1.3 h) and bioavailability (73%), but lacks the full set of disposition parameters (CL, V, ka) typically found in the results or tables of the full paper. |
| popPK | Shen_2013 | irrelevant | 0 | 0 | The paper studies the effect of sulfathiazole as an antibiotic/inhibitor on ammonia-oxidizing microbes, not its pharmacokinetics. |
| popPK | Wammer_2006 | irrelevant | 0 | 0 | The study is an environmental photochemistry/antibacterial activity analysis, not a pharmacokinetic study, and reports EC50 values rather than PK parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsulfathiazole%5D&amp;body=Drug%3A%20sulfathiazole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sulfathiazole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 21:59 UTC</sub>
