<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Cyclopamine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cyclopamine_Welch2009_reference&quot;,&quot;label&quot;:&quot;Welch_2009_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cyclopamine/Cyclopamine_Welch2009_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# Cyclopamine

- **generic name:** Cyclopamine
- **T3DB:** [T3D4082](http://www.t3db.ca/toxins/T3D4082) · **PubChem:** [CID 442972](https://pubchem.ncbi.nlm.nih.gov/compound/442972)

## About

Cyclopamine is a naturally occurring chemical that belongs to the group of steroidal jerveratrum alkaloids. It is a teratogen isolated from the corn lily (Veratrum californicum) that causes usually fatal birth defects. It can prevent the fetal brain from dividing into two lobes (holoprosencephaly) and cause the development of a single eye (cyclopia). …

- **Category:** Plant Toxin, Natural Toxin
- **Sources and uses:** It is a teratogen isolated from the corn lily (Veratrum californicum) that causes usually fatal birth defects. Cyclopamine is useful in studying the role of Hh in normal development, and as a potential treatment for certain cancers in which Hh is overexpressed.
- **Mechanism of toxicity:** Cyclopamine causes usually fatal birth defects. It can prevent the fetal brain from dividing into two lobes (holoprosencephaly) and cause the development of a single eye (cyclopia). …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4082">T3DB T3D4082</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 4449-51-8</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cyclopamine | parent | 411.63 | C27H41NO2 | PubChem | [442972](https://pubchem.ncbi.nlm.nih.gov/compound/442972) | Lipinski_2008, Welch_2009 |

## Start here

> **Welch_2009_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> pregnant ewes. [Run it in the simulator](drugs/toxin_cyclopamine/Cyclopamine_Welch2009_reference.md?tab=Simulation) · [record](drugs/toxin_cyclopamine/Cyclopamine_Welch2009_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="sheep" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">sheep</span> | [Welch_2009_reference](drugs/toxin_cyclopamine/Cyclopamine_Welch2009_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Welch KD et al., Cyclopamine-induced synophthalmia in sh…, Journal of applied toxicolo… (2009) | [10.1002/jat.1427](https://doi.org/10.1002/jat.1427) |
| <span class="pk-rf" hidden data-species="mouse" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Lipinski_2008_reference](drugs/toxin_cyclopamine/Cyclopamine_Lipinski2008_reference.md) | — | 1-compartment (no model) | 1 | Lipinski RJ et al., Dose- and route-dependent teratogenicit…, Toxicological sciences : an… (2008) | [10.1093/toxsci/kfn076](https://doi.org/10.1093/toxsci/kfn076) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 0.95).">mouse</span> | [Fan_2011_Hh_signaling_dependent_motor_neuron_differentiation](drugs/toxin_cyclopamine/pd_Fan_2011_Hh_signaling_dependent_motor_neuron_differentiation.md) | Hh signaling-dependent motor neuron differentiation ← cyclopamine (Cyc) · inhibition effect | — | Fan Q et al., Tumor shrinkage by cyclopamine tartrate…, Chinese journal of cancer (2011) | [10.5732/cjc.011.10157](https://doi.org/10.5732/cjc.011.10157) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 0.90).">human + animal</span> | [Lipinski_2010_Hh](drugs/toxin_cyclopamine/pd_Lipinski_2010_Hh.md) | Hh signaling ← cyclopamine · inhibition effect | — | Lipinski RJ et al., Identification of Hedgehog signaling in…, Toxicology in vitro : an in… (2010) | [10.1016/j.tiv.2010.04.011](https://doi.org/10.1016/j.tiv.2010.04.011) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 22:18 | 10:19 | 1/1/0 | 2/0/0 | 0/0/0 | 122,529/17,854 | openai / gpt-6-luna | 13 | 1/2 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 49 matched, 49 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 1  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Welch_2009.pdf` | Welch KD et al., Cyclopamine-induced synophthalmia in sh…, Journal of applied toxicolo… (2009) | popPK | 10 | [10.1002/jat.1427](https://doi.org/10.1002/jat.1427) | [19301244](https://pubmed.ncbi.nlm.nih.gov/19301244) | Reports cyclopamine elimination half-life in ewes as 1.1 ± 0.1 h. |
| `Lipinski_2008.pdf` | Lipinski RJ et al., Dose- and route-dependent teratogenicit…, Toxicological sciences : an… (2008) | popPK | 9 | [10.1093/toxsci/kfn076](https://doi.org/10.1093/toxsci/kfn076) | [18411234](https://pubmed.ncbi.nlm.nih.gov/18411234) | Mouse steady-state concentrations are numeric, but detailed kinetic parameters are not shown in the provided evidence. |

<sub>queue written 2026-12-06 22:15 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Balbuena_2011 | not_relevant | 0 | 0 | The paper discusses cyclopamine’s effects on ABCG2 and pathway activity, but does not report a gene variant, genotype, or phenotype changing a cyclopamine PK/PD parameter. |
| popPK | Baral_2025 | irrelevant | 0 | 0 | The paper reports in-silico PDE-5 binding results, not cyclopamine toxicokinetic parameters. |
| PGx | Chua_2016 | not_relevant | 0 | 0 | The study examines cyclopamine’s effects on ABCG2 expression and localization, not how genetic variation changes a pharmacokinetic or pharmacodynamic parameter of cyclopamine. |
| popPK | Feldmann_2008 | irrelevant | 0 | 0 | Cyclopamine is mentioned only qualitatively; no numeric kinetic values are reported. |
| PGx | Feng_2026 | not_relevant | 0 | 0 | The paper reports in silico cyclopamine sensitivity by risk group, not a genetic effect on a cyclopamine PK or PD parameter. |
| popPK | Hirose_2009 | irrelevant | 0 | 0 | Cyclopamine is only used as a signaling inhibitor; no cyclopamine toxicokinetic parameters are reported. |
| PGx | Huang_2012 | not_relevant | 0 | 0 | The study examines cyclopamine effects on cancer cells but reports no gene variant, genotype, or phenotype effect on a cyclopamine PK or PD parameter. |
| PGx | Liu_2016 | not_relevant | 0 | 0 | The study examines isocyclopamine effects on doxorubicin accumulation and transporter expression, not a gene variant/genotype/phenotype effect on cyclopamine PK or PD. |
| popPK | Ricciardella_2026 | irrelevant | 1 | 0 | The study reports qualitative plasma stability and cyclopamine release in vitro but no numeric toxicokinetic parameters. |
| PGx | Shi_2012 | not_relevant | 0 | 0 | The paper reports cyclopamine effects on H460 cell growth and cell cycle, but no gene variant, genotype, or phenotype effect on a cyclopamine PK or PD parameter. |
| PGx | Singh_2011 | not_relevant | 0 | 0 | The paper studies cyclopamine-KAAD as an inhibitor of Hedgehog signaling, not how a gene variant or genotype changes a cyclopamine PK or PD parameter. |
| popPK | Smith_2013 | irrelevant | 0 | 0 | The reported kinetic values are for IPI-926, a cyclopamine derivative, not cyclopamine itself. |
| PGx | Smith_2013 | not_relevant | 0 | 0 | No gene variant, genotype, or phenotype effects on IPI-926 pharmacokinetic or pharmacodynamic parameters are reported. |
| popPK | Taş_2004 | irrelevant | 0 | 0 | Reports clinical lesion responses but no quantitative toxicokinetic parameters for cyclopamine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyclopamine%5D&amp;body=Drug%3A%20cyclopamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cyclopamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 22:16 UTC</sub>
