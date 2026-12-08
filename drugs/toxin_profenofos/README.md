<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Profenofos&quot;}]"></div>

# Profenofos

- **generic name:** Profenofos
- **T3DB:** [T3D4528](http://www.t3db.ca/toxins/T3D4528) · **PubChem:** [CID 38779](https://pubchem.ncbi.nlm.nih.gov/compound/38779)

## About

Profenofos is an insecticide used on a wide variety of crops to control many pests but mainly Lepidoptera and mites. It is non-systemic with contact and stomach action, and an acetylcholinesterase (AChE) inhibitor. It is a broad-spectrum organophosphorous pesticide that is used widely in cotton fields for insect control. …

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Profenofos is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4528">T3DB T3D4528</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 41198-08-7 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:38845">ChEBI 38845</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| Profenofos | parent | 373.626 | C11H15BrClO3PS | PubChem | [38779](https://pubchem.ncbi.nlm.nih.gov/compound/38779) | Dadson_2013, Dhanarisi_2025 |
| 4-bromo-2-chlorophenol | metabolite | 207.451 | C6H4BrClO | PubChem | [19859](https://pubchem.ncbi.nlm.nih.gov/compound/19859) | Dadson_2013 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Dadson_2013_reference](drugs/toxin_profenofos/Profenofos_Dadson2013_reference.md) | — | 1-compartment (no model) | 3 | Dadson OA et al., Metabolism of profenofos to 4-bromo-2-c…, Toxicology (2013) | [10.1016/j.tox.2013.01.023](https://doi.org/10.1016/j.tox.2013.01.023) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Dhanarisi_2025_reference](drugs/toxin_profenofos/Profenofos_Dhanarisi2025_reference.md) | — | 1-compartment (no model) | 0 | Dhanarisi J et al., The relationships of plasma profenofos…, Clinical toxicology (Philad… (2025) | [10.1080/15563650.2024.2437119](https://doi.org/10.1080/15563650.2024.2437119) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 0.30).">human + animal</span> | [Das_2006_AChE](drugs/toxin_profenofos/pd_Das_2006_AChE.md) | acetylcholinesterase ← profenofos · inhibition effect | — | Das GP et al., Effect of four organophosphorus compoun…, Toxicology mechanisms and m… (2006) | [10.1080/15376520600719281](https://doi.org/10.1080/15376520600719281) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">fish</span> | [Li_2025_AChE_inhibition_rate](drugs/toxin_profenofos/pd_Li_2025_AChE_inhibition_rate.md) | acetylcholinesterase inhibition rate biomarker turnover ← S-profenofos | — | Li W et al., Enantioselective toxicological effects…, Food chemistry (2025) | [10.1016/j.foodchem.2025.144925](https://doi.org/10.1016/j.foodchem.2025.144925) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 22:50 | 11:03 | 0/2/0 | 2/0/0 | 0/0/0 | 177,846/23,886 | einfracz / qwen3.8-27b | 11 | 0/4 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 76 matched, 50 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dadson_2013.pdf` | Dadson OA et al., Metabolism of profenofos to 4-bromo-2-c…, Toxicology (2013) | popPK | 10 | [10.1016/j.tox.2013.01.023](https://doi.org/10.1016/j.tox.2013.01.023) | [23415833](https://pubmed.ncbi.nlm.nih.gov/23415833) | The paper reports quantitative Vmax and Km values for the metabolism of profenofos to BCP in human liver microsomes. |
| `Dhanarisi_2025.pdf` | Dhanarisi J et al., The relationships of plasma profenofos…, Clinical toxicology (Philad… (2025) | popPK | 10 | [10.1080/15563650.2024.2437119](https://doi.org/10.1080/15563650.2024.2437119) | [39807620](https://pubmed.ncbi.nlm.nih.gov/39807620) | The paper reports quantitative toxicokinetic parameters for profenofos, specifically absorption and elimination half-lives in humans, with values explicitly stated in the results text. |
| `Takegami_2015.pdf` | Takegami S et al., Partitioning of organophosphorus pestic…, Spectrochimica acta. Part A… (2015) | popPK | 6 | [10.1016/j.saa.2015.02.061](https://doi.org/10.1016/j.saa.2015.02.061) | [25775945](https://pubmed.ncbi.nlm.nih.gov/25775945) | The paper reports a partition coefficient (lipophilicity) for profenofos, which is a toxicokinetic parameter, but the specific numeric values are not present in the provided text, only the relative ranking and method description. |
| `Das_2006.pdf` | Das GP et al., Effect of four organophosphorus compoun…, Toxicology mechanisms and m… (2006) | pd | 4 | [10.1080/15376520600719281](https://doi.org/10.1080/15376520600719281) | [20021020](https://www.ncbi.nlm.nih.gov/pubmed/20021020) | metadata signals extractable PD data (IC50) |
| `Abass_2009.pdf` | Abass K et al., An evaluation of the cytochrome P450 in…, Journal of environmental sc… (2009) | pgx | 7 | [10.1080/03601230902997766](https://doi.org/10.1080/03601230902997766) | [20183062](https://www.ncbi.nlm.nih.gov/pubmed/20183062) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |

<sub>queue written 2026-12-06 22:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abass_2009 | not_relevant | 0 | 0 | The paper reports in vitro CYP inhibition by profenofos, not a pharmacogenomic effect on PK/PD parameters. |
| PGx | Abass_2013 | not_relevant | 0 | 0 | The paper reports enzyme inhibition of CYPs by profenofos, but it does not involve human genetic variants or genotypes. |
| popPK | Abdel-Halim_2006 | irrelevant | 0 | 0 | The paper is an environmental monitoring study reporting residue concentrations in water, sediment, and fish, as well as biomarker activity, with no toxicokinetic parameters for profenofos. |
| popPK | Cabrera_2023 | irrelevant | 0 | 0 | The paper is an environmental monitoring and ecotoxicological risk assessment study that reports pesticide concentrations in water but does not provide any toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for profenofos. |
| PGx | Dadson_2013 | not_relevant | 6 | 2 | The paper identifies CYP2C19 and CYP2B6 as key enzymes for profenofos metabolism but does not report data on how specific gene variants or genotypes alter pharmacokinetic parameters; it only suggests polymorphisms as potential biomarkers. |
| popPK | Ireland_2026 | irrelevant | 0 | 0 | The paper reports mixture toxicity interactions and benchmark concentrations (BMCs) for behavioral readouts in planarians, but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for profenofos. |
| popPK | Kumar_2018 | irrelevant | 0 | 0 | The paper reports environmental residue concentrations in honey, not toxicokinetic parameters for profenofos. |
| popPK | Li_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Moerenhout_2024 | relevant | 9 | 2 | The paper develops a PBK model for profenofos and reports Vmax/Km values, but the specific numeric parameters and validation data are located in the Supporting Information tables which are not provided in the evidence. |
| popPK | Phopin_2024 | irrelevant | 2 | 3 | The paper reports in vitro binding constants (Ka) and predicted ADMET properties for profenofos binding to bovine serum albumin, but lacks experimental kinetic parameters like half-life, clearance, or tissue partition coefficients in a biological system. |
| popPK | Shankarganesh_2022 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and resistance data, not quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Sun_2000 | irrelevant | 0 | 0 | The paper reports LD50 values (acute toxicity endpoints) for pesticide mixtures, which are not toxicokinetic parameters, and no specific kinetic values for profenofos are provided. |
| popPK | Takegami_2015 | relevant | 6 | 2 | The paper reports a partition coefficient (lipophilicity) for profenofos, which is a toxicokinetic parameter, but the specific numeric values are not present in the provided text, only the relative ranking and method description. |
| popPK | Venkateswara_2007 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprofenofos%5D&amp;body=Drug%3A%20profenofos%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_profenofos%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 22:47 UTC</sub>
