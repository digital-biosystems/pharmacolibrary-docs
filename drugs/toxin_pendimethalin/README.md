<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Pendimethalin&quot;}]"></div>

# Pendimethalin

- **generic name:** Pendimethalin
- **T3DB:** [T3D0890](http://www.t3db.ca/toxins/T3D0890) · **PubChem:** [CID 38479](https://pubchem.ncbi.nlm.nih.gov/compound/38479)

## About

Pendimethalin is a preemergent herbicide used to prevent crabgrass from germinating. Pendimethalin was included in a biocide ban proposed by the Swedish Chemicals Agency and approved by the European Parliament in January 13, 2009.

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal.
- **Sources and uses:** Pendimethalin is a selective herbicide used to control most annual grasses and certain broadleaf weeds in field corn, potatoes, rice, cotton, soybeans, tobacco, peanuts and sunflowers. It is used both preemergence, that is before weed seeds have sprouted, and early postemergence.
- **Mechanism of toxicity:** Inhibits cell division and cell elongation.
- **Health effects:** Poisoning can produce an allergic hypersensitivity dermatitis or asthma with bronchospasm and wheezing with chronic exposure. Moreover, abnormalities of the hematopoietic system, liver, and kidneys may follow.
- **Acute toxicity:** LD50: >5000 mg/kg (Oral, Rat)
LD50: >5000 mg/kg (Dermal, Rabbit)
- **Treatment:** In case of oral exposure, administer charcoal as a slurry. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0890">T3DB T3D0890</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 40487-42-1</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| pendimethalin | parent | 281.312 | C13H19N3O4 | PubChem | [38479](https://pubchem.ncbi.nlm.nih.gov/compound/38479) | Demuth_2026 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human + animal" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 1.00).">human + animal</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub> | [Demuth_2026_reference](drugs/toxin_pendimethalin/Pendimethalin_Demuth2026_reference.md) | — | 1-compartment (no model) | 3 | Demuth P et al., How robust are transcriptomics-based po…, Archives of toxicology (2026) | [10.1007/s00204-026-04598-3](https://doi.org/10.1007/s00204-026-04598-3) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Kaur_2026_chromosomal_abnormalities](drugs/toxin_pendimethalin/pd_Kaur_2026_chromosomal_abnormalities.md) | chromosomal abnormalities ← pendimethalin · stimulation effect | — | Kaur R et al., Phytotoxicity of pyroxasulfone and pend…, Journal of environmental sc… (2026) | [10.1080/03601234.2026.2740391](https://doi.org/10.1080/03601234.2026.2740391) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Kaur_2026_dry_weight](drugs/toxin_pendimethalin/pd_Kaur_2026_dry_weight.md) | dry weight ← pendimethalin · direct sigmoid Emax (Hill) effect | — | Kaur R et al., Phytotoxicity of pyroxasulfone and pend…, Journal of environmental sc… (2026) | [10.1080/03601234.2026.2740391](https://doi.org/10.1080/03601234.2026.2740391) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Kaur_2026_mitotic_index](drugs/toxin_pendimethalin/pd_Kaur_2026_mitotic_index.md) | mitotic index ← pendimethalin · inhibition effect | — | Kaur R et al., Phytotoxicity of pyroxasulfone and pend…, Journal of environmental sc… (2026) | [10.1080/03601234.2026.2740391](https://doi.org/10.1080/03601234.2026.2740391) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 16:23 | 8:16 | 0/1/0 | 3/0/0 | 0/0/0 | 219,629/20,546 | einfracz / qwen3.8-27b | 9 | 1/4 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 44 matched, 44 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Van_2014.pdf` | Van Meter RJ et al., Estimating terrestrial amphibian pestic…, Environmental pollution (Ba… (2014) | popPK | 8 | [10.1016/j.envpol.2014.07.003](https://doi.org/10.1016/j.envpol.2014.07.003) | [25063914](https://pubmed.ncbi.nlm.nih.gov/25063914) | The paper reports body burden concentrations in frogs after dermal exposure to pendimethalin, but the specific numeric value for pendimethalin is not isolated in the evidence (only a range across all pesticides is given). |
| `Alavanja_2004.pdf` | Alavanja MC et al., Pesticides and lung cancer risk in the…, American journal of epidemi… (2004) | pd | 5 | [10.1093/aje/kwh290](https://doi.org/10.1093/aje/kwh290) | [15496540](https://www.ncbi.nlm.nih.gov/pubmed/15496540) | metadata signals extractable PD data (exposureresponse) |
| `Andreotti_2009.pdf` | Andreotti G et al., Agricultural pesticide use and pancreat…, International journal of ca… (2009) | pd | 5 | [10.1002/ijc.24185](https://doi.org/10.1002/ijc.24185) | [19142867](https://www.ncbi.nlm.nih.gov/pubmed/19142867) | metadata signals extractable PD data (exposure-response) |
| `Aprea_2016.pdf` | Aprea MC et al., Assessment of exposure to pesticides du…, Journal of occupational and… (2016) | pd | 5 | [10.1080/15459624.2016.1143948](https://doi.org/10.1080/15459624.2016.1143948) | [26853603](https://www.ncbi.nlm.nih.gov/pubmed/26853603) | metadata signals extractable PD data (exposure-response) |
| `Lebov_2016.pdf` | Lebov JF et al., Pesticide use and risk of end-stage ren…, Occupational and environmen… (2016) | pd | 5 | [10.1136/oemed-2014-102615](https://doi.org/10.1136/oemed-2014-102615) | [26177651](https://www.ncbi.nlm.nih.gov/pubmed/26177651) | metadata signals extractable PD data (exposure-response) |
| `Shearer_2021.pdf` | Shearer JJ et al., Pesticide use and kidney function among…, Environmental research (2021) | pd | 5 | [10.1016/j.envres.2021.111276](https://doi.org/10.1016/j.envres.2021.111276) | [33989625](https://www.ncbi.nlm.nih.gov/pubmed/33989625) | metadata signals extractable PD data (exposure-response) |

<sub>queue written 2026-12-06 16:20 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alavanja_2004 | irrelevant | 0 | 0 | no_text gate: only 71 chars of text extracted (&lt; 400) |
| popPK | Andreotti_2009 | irrelevant | 0 | 0 | no_text gate: only 93 chars of text extracted (&lt; 400) |
| popPK | Aprea_2016 | irrelevant | 0 | 0 | no_text gate: only 101 chars of text extracted (&lt; 400) |
| popPK | Bessa_2016 | irrelevant | 1 | 1 | The paper reports a reproductive toxicity endpoint (reduction in offspring) and a single static body burden value without a time course, half-life, or rate constants, constituting an outcome study rather than a report of quantitative kinetic parameters. |
| popPK | Bonner_2017 | irrelevant | 0 | 0 | This is an epidemiological study reporting hazard ratios for lung cancer risk associated with pesticide use, containing no toxicokinetic parameters such as half-lives, clearance, or partition coefficients for pendimethalin. |
| popPK | Clymo_2005 | irrelevant | 0 | 0 | The paper reports atmospheric partition coefficients (Kp) for environmental transport, not toxicokinetic parameters in biological systems. |
| PGx | Dücker_2019 | not_relevant | 0 | 0 | The paper focuses on flufenacet metabolism and only mentions pendimethalin as a less effective alternative in resistant weeds, without reporting pharmacogenomic effects on its specific PK or PD parameters. |
| PGx | Hirose_2005 | not_relevant | 0 | 0 | The paper reports on the effect of introducing a human CYP2B6 gene into rice on herbicide tolerance, not the effect of a human gene variant on the PK or PD of pendimethalin in humans. |
| popPK | Kaur_2026 | irrelevant | 0 | 0 | The paper reports phytotoxicity (growth inhibition) in plants, not toxicokinetic parameters (e.g., half-life, clearance) for pendimethalin. |
| popPK | Kaushik_2006 | irrelevant | 0 | 0 | The paper studies the phytotoxicity and dose-response of herbicide mixtures on rice plants, containing no toxicokinetic data for humans or animals. |
| popPK | Lebov_2016 | irrelevant | 0 | 0 | no_text gate: only 119 chars of text extracted (&lt; 400) |
| popPK | Mafra_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Martínez-Gómez_2023 | irrelevant | 0 | 0 | The paper is an exposure and biomonitoring study reporting static tissue concentrations of pendimethalin, containing no quantitative toxicokinetic parameters (such as half-lives, clearance, or rate constants). |
| popPK | Mesnage_2023 | irrelevant | 0 | 0 | The paper reports transcriptome alterations and endocrine activity (estrogen receptor activation) in cell lines but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for pendimethalin. |
| popPK | Potter_2006 | irrelevant | 0 | 0 | The paper is an environmental fate study on pesticide runoff and does not report any toxicokinetic parameters for pendimethalin. |
| popPK | Shearer_2021 | irrelevant | 0 | 0 | no_text gate: only 109 chars of text extracted (&lt; 400) |
| popPK | Stagkos-Georgiadis_2026 | irrelevant | 0 | 0 | The paper is an in vitro genotoxicity study (micronucleus test) with no toxicokinetic parameters reported for pendimethalin. |
| popPK | Van_2014 | relevant | 8 | 2 | The paper reports body burden concentrations in frogs after dermal exposure to pendimethalin, but the specific numeric value for pendimethalin is not isolated in the evidence (only a range across all pesticides is given). |
| popPK | Van_2015 | relevant | 4 | 4 | Reports bioconcentration factors (BCFs) for pendimethalin in frogs, which are kinetic-related parameters, but specific numeric values for pendimethalin alone are not explicitly listed in the text (only ranges for all pesticides), and BCF is a steady-state metric rather than a time-dependent kinetic rate constant. |
| popPK | Weichenthal_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpendimethalin%5D&amp;body=Drug%3A%20pendimethalin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_pendimethalin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 16:20 UTC</sub>
