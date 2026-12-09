<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01F&quot;,&quot;href&quot;:&quot;atc/J01F.md&quot;},{&quot;label&quot;:&quot;lincomycin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Lincomycin_Adam1979_reference&quot;,&quot;label&quot;:&quot;Adam_1979_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lincomycin/Lincomycin_Adam1979_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# lincomycin

- **generic name:** lincomycin
- **ATC codes:** `J01FF02`
- **DrugBank:** [DB01627](https://go.drugbank.com/drugs/DB01627) · **PubChem:** [CID 3000540](https://pubchem.ncbi.nlm.nih.gov/compound/3000540)
- **molar mass:** 406.54 g/mol (C18H34N2O6S) — DrugBank
- **groups:** approved, investigational, vet_approved

## About

Lincomycin is a lincosamide antibiotic that treats staphylococcal and pneumococcal infections. It is administered by intravenous, intramuscular, subconjunctival, or oral routes. It is approved for medical and veterinary use.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q423428](https://www.wikidata.org/wiki/Q423428), [Wikipedia](https://en.wikipedia.org/wiki/Lincomycin?oldid=1329259877) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| lincomycin | parent | 406.54 | C18H34N2O6S | DrugBank | [3000540](https://pubchem.ncbi.nlm.nih.gov/compound/3000540) | Adam_1979, Sreeshitha_2014 |

## Start here

> **Adam_1979_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> healthy adults, n = 10. [Run it in the simulator](drugs/drug_lincomycin/Lincomycin_Adam1979_reference.md?tab=Simulation) · [record](drugs/drug_lincomycin/Lincomycin_Adam1979_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Adam_1979_reference](drugs/drug_lincomycin/Lincomycin_Adam1979_reference.md) | ▶ model + simulator | 1-compartment, IV | 3 | Adam D et al., [Serum concentration and kinetics after…, Arzneimittel-Forschung (1979) | — |
| <span class="pk-rf" hidden data-species="cattle" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cattle</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q88 — no SI value to build from</sub> | [Sreeshitha_2014_reference](drugs/drug_lincomycin/Lincomycin_Sreeshitha2014_reference.md) | — | 1-compartment (no model) | 4 | Sreeshitha Gouri S et al., Pharmacokinetics of lincomycin followin…, Tropical animal health and… (2014) | [10.1007/s11250-014-0595-4](https://doi.org/10.1007/s11250-014-0595-4) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Guo_2016_3_gross_photosynthesis_oxygen_evolution_rate](drugs/drug_lincomycin/pd_Guo_2016_3_gross_photosynthesis_oxygen_evolution_rate.md) | gross photosynthesis (oxygen evolution rate) ← lincomycin · direct sigmoid Emax (Hill) effect | — | Guo J et al., Effects of Antibiotics on the Growth an…, Archives of environmental c… (2016) | [10.1007/s00244-016-0305-5](https://doi.org/10.1007/s00244-016-0305-5) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Guo_2016_3_growth_cell_density](drugs/drug_lincomycin/pd_Guo_2016_3_growth_cell_density.md) | growth (cell density) ← lincomycin · direct sigmoid Emax (Hill) effect | — | Guo J et al., Effects of Antibiotics on the Growth an…, Archives of environmental c… (2016) | [10.1007/s00244-016-0305-5](https://doi.org/10.1007/s00244-016-0305-5) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=lincomycin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | skeletal muscle | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| distribution | blood | `ORM1` binder | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-13 11:16 | 6:30 | 2/0/0 | 2/0/0 | 0/0/0 | 289,366/28,781 | einfracz / qwen3.8-27b | 7 | 2/5 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 9  ·  **relevant:** 2
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Adam_1979.pdf` | Adam D et al., [Serum concentration and kinetics after…, Arzneimittel-Forschung (1979) | popPK | 10 |  | [582106](https://pubmed.ncbi.nlm.nih.gov/582106) | The abstract contains explicit quantitative pharmacokinetic parameters (half-life, volume of distribution, clearance, AUC) for lincomycin in humans. |
| `Sreeshitha_2014.pdf` | Sreeshitha Gouri S et al., Pharmacokinetics of lincomycin followin…, Tropical animal health and… (2014) | popPK | 10 | [10.1007/s11250-014-0595-4](https://doi.org/10.1007/s11250-014-0595-4) | [24792222](https://pubmed.ncbi.nlm.nih.gov/24792222) | The study reports quantitative pharmacokinetic parameters (Vd, half-life, etc.) for lincomycin in buffalo calves, with all numeric values clearly presented in the evidence. |
| `Koroleva_1977.pdf` | Koroleva VG et al., [Optimal regime of intravenous administ…, Antibiotiki (1977) | popPK | 9 |  | [883786](https://pubmed.ncbi.nlm.nih.gov/883786) | Study reports a two-compartment model for lincomycin in humans and provides specific dosing rates derived from PK constants, but explicit CL, V, or t1/2 values are not listed in the provided text. |

<sub>queue written 2026-10-13 11:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Guo_2016 | irrelevant | 0 | 0 | The paper reports ecotoxicity data (EC50 values) for lincomycin on algae, not pharmacokinetic disposition parameters. |
| popPK | Guo_2016_2 | irrelevant | 0 | 0 | The paper reports ecotoxicity data (EC50) for aquatic organisms, not pharmacokinetic disposition parameters. |
| popPK | Guo_2016_3 | irrelevant | 0 | 0 | The study is an ecotoxicological assessment of antibiotic effects on algal growth and physiology, not a pharmacokinetic study, and reports no disposition parameters like clearance or volume. |
| popPK | Huang_2020 | irrelevant | 0 | 0 | The study focuses on the PK/PD of tilmicosin; lincomycin is only tested as a comparator for MIC susceptibility, with no pharmacokinetic data provided for it. |
| popPK | Koroleva_1977 | relevant | 9 | 4 | Study reports a two-compartment model for lincomycin in humans and provides specific dosing rates derived from PK constants, but explicit CL, V, or t1/2 values are not listed in the provided text. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The study focuses on the environmental fate (soil sorption/mobility) and ecotoxicity (LC50/EC50) of lincomycin, not its pharmacokinetic disposition parameters. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rifaximin, with lincomycin used only as a clinical comparator for efficacy (cure rates) and no PK parameters are reported for lincomycin. |
| popPK | Zheng_2024 | irrelevant | 1 | 0 | The study reports pharmacokinetic parameters for the subject drug NZX (antibacterial peptide), using lincomycin only as a comparator agent. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blincomycin%5D&amp;body=Drug%3A%20lincomycin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lincomycin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-13 11:11 UTC</sub>
