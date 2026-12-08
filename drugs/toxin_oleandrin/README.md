<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Oleandrin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Oleandrin_Hong2014_reference&quot;,&quot;label&quot;:&quot;Hong_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_oleandrin/Oleandrin_Hong2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Oleandrin

- **generic name:** Oleandrin
- **T3DB:** [T3D3094](http://www.t3db.ca/toxins/T3D3094) · **PubChem:** [CID 261943](https://pubchem.ncbi.nlm.nih.gov/compound/261943)
- **groups:** investigational

## About

Oleandrin is a plant toxin found in Oleander (Nerium oleander). It causes both gastrointestinal and cardiac effects.

- **Category:** Plant Toxin, Natural Toxin
- **Route of exposure:** oral (ingestion), dermal
- **Sources and uses:** Oleandrin is a plant toxin found in Oleander (Nerium oleander).
- **Mechanism of toxicity:** Oleandrin likely exerts its toxic effects by inhibiting Na+,K+-ATPase.
- **Health effects:** Oleandrin causes both gastrointestinal and cardiac effects. Reactions to poisonings from this plant can also affect the central nervous system, possibly resulting in coma that can lead to death.
- **Treatment:** Oleandrin poisoning is treated by induced vomiting, gastric lavage, and/or administration of activated charcoal to prevent further absorption. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3094">T3DB T3D3094</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 465-16-7</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| oleandrin | parent | 576.7 | C32H48O9 | PubChem | [261943](https://pubchem.ncbi.nlm.nih.gov/compound/261943) | Hong_2014, Ni_2002 |
| Oleandrigenin | metabolite | — (mass units only) | — | — | — | — |

## Start here

> **Hong_2014_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> patients with advanced solid tumors, n = 46. [Run it in the simulator](drugs/toxin_oleandrin/Oleandrin_Hong2014_reference.md?tab=Simulation) · [record](drugs/toxin_oleandrin/Oleandrin_Hong2014_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [Hong_2014_reference](drugs/toxin_oleandrin/Oleandrin_Hong2014_reference.md) | ▶ model + simulator | retention, 1 pool | 3 | Hong DS et al., First-in-human study of pbi-05204, an o…, Investigational new drugs (2014) | [10.1007/s10637-014-0127-0](https://doi.org/10.1007/s10637-014-0127-0) |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Ni_2002_reference](drugs/toxin_oleandrin/Oleandrin_Ni2002_reference.md) | — | retention function (no model) | 2 | Ni D et al., Murine pharmacokinetics and metabolism…, Journal of experimental the… (2002) | [10.1046/j.1359-4117.2002.01052.x](https://doi.org/10.1046/j.1359-4117.2002.01052.x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-05 21:41 | 4:22 | 1/1/0 | 0/0/0 | 0/0/0 | 101,529/15,378 | ollama / glm-5.3-flash | 4 | 0/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 18 matched, 18 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ni_2002.pdf` | Ni D et al., Murine pharmacokinetics and metabolism…, Journal of experimental the… (2002) | popPK | 10 | [10.1046/j.1359-4117.2002.01052.x](https://doi.org/10.1046/j.1359-4117.2002.01052.x) | [12416031](https://pubmed.ncbi.nlm.nih.gov/12416031) | Full PK parameters (half-life, AUC, bioavailability, tissue concentrations, urinary/fecal excretion) for oleandrin are given in the abstract, though some tissue values likely reside in figures/tables not provided. |
| `Hong_2014.pdf` | Hong DS et al., First-in-human study of pbi-05204, an o…, Investigational new drugs (2014) | popPK | 9 | [10.1007/s10637-014-0127-0](https://doi.org/10.1007/s10637-014-0127-0) | [24919855](https://pubmed.ncbi.nlm.nih.gov/24919855) | Reports human PK of oleandrin itself (Cmax ~2 ng/mL, AUC 6.6–25.5 μg/L·hr, t½ 5–13 h) with numeric values in the abstract. |
| `Zhou_2019.pdf` | Zhou C et al., Circadian sensitivity to the cardiac gl…, Biochemical pharmacology (2019) | popPK | 8 | [10.1016/j.bcp.2019.08.024](https://doi.org/10.1016/j.bcp.2019.08.024) | [31472126](https://pubmed.ncbi.nlm.nih.gov/31472126) | Mouse PK/toxicity study of oleandrin with rhythmic exposure data, but the numeric PK values (exposure/AUC at ZT2 vs ZT10, toxicity markers) appear in figures/abstract references rather than readable tables here; only the flux ratio 2.9 is explicit. |

<sub>queue written 2026-12-05 21:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Botelho_2019 | irrelevant | 3 | 1 | This is a review of cardiac glycosides generally, with no numeric toxicokinetic parameter values for oleandrin present in the evidence. |
| popPK | Kanwal_2020 | irrelevant | 1 | 0 | This is a review of pharmacological mechanisms with no kinetic parameters for oleandrin and even calls for future pharmacokinetic studies. |
| popPK | Omer_2025 | irrelevant | 1 | 0 | This is an efficacy/mechanism (anticancer) study reporting IC50-style activity and docking, with no toxicokinetic parameters for oleandrin, and any ADMET values appear only summarily rather than as readable numeric kinetic data. |
| popPK | Osterloh_1982 | irrelevant | 3 | 5 | A fatal human case report with a serum digoxin-equivalent concentration and an ASSUMED volume of distribution, but no measured kinetic parameters for oleandrin itself. |
| PGx | Rashan_2023 | not_relevant | 3 | 4 | Reports correlations of cell-line genetic/protein features with Breastin/odoroiside cytotoxicity (IC50) but no fitted pharmacogenomic effect on PK/PD parameters like clearance or AUC. |
| popPK | Sharma_2023 | irrelevant | 1 | 0 | A narrative review discussing oleandrin pharmacokinetics conceptually, with no numeric kinetic parameters of its own in the evidence. |
| popPK | Smer-Barreto_2023 | irrelevant | 0 | 0 | In vitro senolytic drug-discovery screen in human cell lines; oleandrin IC50 values are pharmacodynamics, not toxicokinetics. |
| popPK | Yao_2003 | irrelevant | 0 | 0 | Oleandrin appears only as an analytical internal standard; the kinetic parameters reported belong to digoxin, not oleandrin. |
| popPK | Zhou_2019 | relevant | 8 | 4 | Mouse PK/toxicity study of oleandrin with rhythmic exposure data, but the numeric PK values (exposure/AUC at ZT2 vs ZT10, toxicity markers) appear in figures/abstract references rather than readable tables here; only the flux ratio 2.9 is explicit. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boleandrin%5D&amp;body=Drug%3A%20oleandrin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_oleandrin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-05 21:40 UTC</sub>
