<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Promethazine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Promethazine_Taylor1983_reference&quot;,&quot;label&quot;:&quot;Taylor_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_promethazine/Promethazine_Taylor1983_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Promethazine_Wasfi1999_reference&quot;,&quot;label&quot;:&quot;Wasfi_1999_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_promethazine/Promethazine_Wasfi1999_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Promethazine

- **generic name:** Promethazine
- **T3DB:** [T3D4560](http://www.t3db.ca/toxins/T3D4560) · **DrugBank:** [DB01069](https://go.drugbank.com/drugs/DB01069) · **PubChem:** [CID 4927](https://pubchem.ncbi.nlm.nih.gov/compound/4927)
- **groups:** approved, investigational

## About

A phenothiazine derivative with histamine H1-blocking, antimuscarinic, and sedative properties. It is used as an antiallergic, in pruritus, for motion sickness and sedation, and also in animals. [PubChem]

- **Category:** Drug, Synthetic Toxin
- **Route of exposure:** on average, 88% of a promethazine dose is absorbed after oral administration, however, the absolute bioavailability is only 25% because of first-pass clearance.
- **Sources and uses:** For the treatment of allergic disorders, and nausea/vomiting.
- **Mechanism of toxicity:** Like other H1-antagonists, promethazine competes with free histamine for binding at H1-receptor sites in the GI tract, uterus, large blood vessels, and bronchial muscle. The relief of nausea appears to be related to central anticholinergic actions and may implicate activity on the medullary chemoreceptor trigger zone.
- **Acute toxicity:** IV, Mouse: LD<sub>50</sub>=55mg/kg

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4560">T3DB T3D4560</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 60-87-7 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:8461">ChEBI 8461</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| promethazine | parent | 284.421 | C17H20N2S | PubChem | [4927](https://pubchem.ncbi.nlm.nih.gov/compound/4927) | Bassani_2008, Strenkoski-Nix_2000, Taylor_1983, Wasfi_1999 |
| Promethazine sulphoxide | metabolite | 300.42 | C17H20N2OS | PubChem | [63032](https://pubchem.ncbi.nlm.nih.gov/compound/63032) | Taylor_1983 |

## Start here

> **Taylor_1983_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> seven healthy male volunteers, n = 7. [Run it in the simulator](drugs/toxin_promethazine/Promethazine_Taylor1983_reference.md?tab=Simulation) · [record](drugs/toxin_promethazine/Promethazine_Taylor1983_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Taylor_1983_reference](drugs/toxin_promethazine/Promethazine_Taylor1983_reference.md) | ▶ model + simulator | 1-compartment, IV | 3 | Taylor G et al., Pharmacokinetics of promethazine and it…, British journal of clinical… (1983) | [10.1111/j.1365-2125.1983.tb01501.x](https://doi.org/10.1111/j.1365-2125.1983.tb01501.x) |
| <span class="pk-rf" hidden data-species="camelid" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (camelid), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">camelid</span><br><sub>blocking: T1_t_half_terminal</sub> | [Wasfi_1999_reference](drugs/toxin_promethazine/Promethazine_Wasfi1999_reference.md) | ▶ model + simulator | 1-compartment, IV | 4 | Wasfi IA et al., The pharmacokinetics of promethazine af…, Research in veterinary scie… (1999) | [10.1053/rvsc.1998.0255](https://doi.org/10.1053/rvsc.1998.0255) |
| <span class="pk-rf" hidden data-species="in vitro" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub> | [Bassani_2008_reference](drugs/toxin_promethazine/Promethazine_Bassani2008_reference.md) | — | 1-compartment (no model) | 1 | Bassani AS et al., Evaluation of the percutaneous absorpti…, International journal of ph… (2008) | — |
| <span class="pk-rf" hidden data-species="rabbit" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Patil_2026_reference](drugs/toxin_promethazine/Promethazine_Patil2026_reference.md) | — | 1-compartment (no model) | 0 | Patil SH et al., Formulation development and evaluation…, Journal of pharmaceutical s… (2026) | [10.1016/j.xphs.2026.104437](https://doi.org/10.1016/j.xphs.2026.104437) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub> | [Strenkoski-Nix_2000_reference](drugs/toxin_promethazine/Promethazine_StrenkoskiNix2000_reference.md) | — | 1-compartment (no model) | 1 | Strenkoski-Nix LC et al., Pharmacokinetics of promethazine hydroc…, American journal of health-… (2000) | [10.1093/ajhp/57.16.1499](https://doi.org/10.1093/ajhp/57.16.1499) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by qwen3.8-flash-next, p(non-human) 1.00).">rat</span> | [Paalzow_1985_nociception](drugs/toxin_promethazine/pd_Paalzow_1985_nociception.md) | nociception ← promethazine · direct sigmoid Emax (Hill) effect | — | Paalzow GH et al., Promethazine both facilitates and inhib…, Psychopharmacology (1985) | [10.1007/BF00427318](https://doi.org/10.1007/BF00427318) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=promethazine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | skeletal muscle | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | `ABCB1` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP2B6` substrate, `CYP2C9` inhibitor, `CYP2D6` inhibitor/substrate | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor, `ABCC4` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor, `ABCC3` inhibitor, `ABCC4` inhibitor | DrugBank actor |
| excretion | small intestine | `ABCC3` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA1A (target), CALM1 (inhibitor), CHRM1 (target), CHRM2 (target), CHRM3 (target), CHRM4 (target), CHRM5 (target), DRD2 (target), GRIN1 (target), HRH1 (target), HRH2 (target), KCND1 (modulator), LPAR4 (modulator), SCN1A (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-13 01:39 | 26:21 | 2/3/0 | 1/0/0 | 0/0/0 | 465,616/26,265 | einfracz / qwen3.8-flash-next | 13 | 3/9 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 159 matched, 156 returned
- **screened:** 5  ·  **relevant:** 5
- **records:** 5  ·  extracted 1  ·  needs review 1  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_12 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Strenkoski-Nix_2000.pdf` | Strenkoski-Nix LC et al., Pharmacokinetics of promethazine hydroc…, American journal of health-… (2000) | popPK | 10 | [10.1093/ajhp/57.16.1499](https://doi.org/10.1093/ajhp/57.16.1499) | [10965395](https://pubmed.ncbi.nlm.nih.gov/10965395) | The paper reports quantitative pharmacokinetic parameters (half-life, Cmax, tmax, bioavailability) for promethazine in humans, with numeric values present in the text. |
| `Taylor_1983.pdf` | Taylor G et al., Pharmacokinetics of promethazine and it…, British journal of clinical… (1983) | popPK | 10 | [10.1111/j.1365-2125.1983.tb01501.x](https://doi.org/10.1111/j.1365-2125.1983.tb01501.x) | [6849764](https://pubmed.ncbi.nlm.nih.gov/6849764) | The paper explicitly reports quantitative kinetic parameters (volume of distribution, blood clearance, oral availability, excretion) for promethazine in humans. |
| `Taylor_1983_2.pdf` | Taylor G et al., Determinants of systemic availability o…, The Journal of pharmacy and… (1983) | popPK | 10 | [10.1111/j.2042-7158.1983.tb02935.x](https://doi.org/10.1111/j.2042-7158.1983.tb02935.x) | [6134795](https://pubmed.ncbi.nlm.nih.gov/6134795) | The paper clearly reports quantitative kinetic parameters (volume of distribution, clearance, etc.) for promethazine in rabbits, but the actual numeric values are not present in the provided evidence. |
| `Wasfi_1999.pdf` | Wasfi IA et al., The pharmacokinetics of promethazine af…, Research in veterinary scie… (1999) | popPK | 10 | [10.1053/rvsc.1998.0255](https://doi.org/10.1053/rvsc.1998.0255) | [10208894](https://pubmed.ncbi.nlm.nih.gov/10208894) | The paper reports specific quantitative pharmacokinetic parameters (t1/2, Vdss, clearances) for promethazine in camels directly in the abstract text. |
| `Dancik_2023.pdf` | Dancik Y et al., A novel physiologically based pharmacok…, International journal of ph… (2023) | popPK | 8 | [10.1016/j.ijpharm.2023.123273](https://doi.org/10.1016/j.ijpharm.2023.123273) | [37507097](https://pubmed.ncbi.nlm.nih.gov/37507097) | The paper reports a PBPK model including promethazine, which is relevant, but the extracted evidence contains only AFE/AAFE accuracy metrics, not the actual numeric kinetic parameters or model values. |
| `Liu_2009.pdf` | Liu P et al., Pharmacokinetics, safety and tolerance…, European journal of drug me… (2009) | popPK | 8 | [10.1007/BF03191173](https://doi.org/10.1007/BF03191173) | [20166438](https://pubmed.ncbi.nlm.nih.gov/20166438) | The paper studies promethazine pharmacokinetics in humans, but the provided evidence only contains the abstract and lacks the specific numeric kinetic parameters (e.g., half-life, clearance) which are likely in the full text or tables. |
| `Lun_2021.pdf` | Lun J et al., Enantiomeric Separation of Dioxoprometh…, Journal of pharmaceutical s… (2021) | popPK | 8 | [10.1016/j.xphs.2021.04.015](https://doi.org/10.1016/j.xphs.2021.04.015) | [33940025](https://pubmed.ncbi.nlm.nih.gov/33940025) | The paper explicitly reports quantitative pharmacokinetic parameters for dioxopromethazine enantiomers in rats, but the specific numerical values (half-life, Cmax, etc.) are not present in the provided text. |
| `Taylor_1985.pdf` | Taylor G et al., Changes in the disposition of promethaz…, The Journal of pharmacy and… (1985) | popPK | 8 | [10.1111/j.2042-7158.1985.tb05052.x](https://doi.org/10.1111/j.2042-7158.1985.tb05052.x) | [2860221](https://pubmed.ncbi.nlm.nih.gov/2860221) | The paper reports quantitative changes in clearance (35% increase) and references elimination half-lives for promethazine in rabbits, but specific absolute numeric values for clearance and half-lives are not present in the provided abstract text, likely residing in the full tables or figures. |
| `Rukhadze_2005.pdf` | Rukhadze MD et al., Interaction of surface-active drugs in…, Biomedical chromatography :… (2005) | popPK | 7 | [10.1002/bmc.427](https://doi.org/10.1002/bmc.427) | [15473013](https://pubmed.ncbi.nlm.nih.gov/15473013) | The paper reports in vivo pharmacokinetic observations (multiple peaks, prolonged circulation, interaction effects) for promethazine in rabbits, but the provided evidence contains only qualitative descriptions and no numeric parameter values (e.g., no half-life, clearance, or AUC values are listed). |
| `Bassani_2008.pdf` | Bassani AS et al., Evaluation of the percutaneous absorpti…, International journal of ph… (2008) | popPK | 6 |  | [23969717](https://pubmed.ncbi.nlm.nih.gov/23969717) | Reports total permeation percentages and flux data for promethazine in an in vitro human skin model, which serves as a proxy for dermal absorption kinetics. |
| `Gandia_2006.pdf` | Gandia P et al., Influence of simulated weightlessness o…, Journal of clinical pharmac… (2006) | popPK | 6 | [10.1177/0091270006291032](https://doi.org/10.1177/0091270006291032) | [16920895](https://pubmed.ncbi.nlm.nih.gov/16920895) | The paper studies the pharmacokinetics of promethazine but only reports summary metrics (Cmax, Tmax, AUC ratios) qualitatively in the abstract without providing specific numeric values for parameters like half-life or clearance, and does not report a PBPK model. |
| `Patil_2026.pdf` | Patil SH et al., Formulation development and evaluation…, Journal of pharmaceutical s… (2026) | popPK | 6 | [10.1016/j.xphs.2026.104437](https://doi.org/10.1016/j.xphs.2026.104437) | [42501944](https://pubmed.ncbi.nlm.nih.gov/42501944) | The paper reports in vivo pharmacokinetic parameters (Cmax, Tmax) and bioavailability for promethazine in rabbits, though these are descriptive metrics rather than fundamental kinetic constants like t1/2, Vd, or CL. |

<sub>queue written 2026-11-13 01:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adebayo_1997 | irrelevant | 0 | 0 | The paper reports clinical pruritus intensity AUCs (pharmacodynamic/outcome data) comparing treatment effects, not toxicokinetic parameters like half-life, clearance, or volume of distribution for promethazine. |
| popPK | Ahn_2016 | irrelevant | 0 | 0 | Promethazine is used solely as an internal standard for the analysis of mequitazine; no kinetic parameters for promethazine are reported. |
| popPK | Akbor_2025 | irrelevant | 0 | 0 | Promethazine is used solely as a positive control/comparator drug in an antiemetic efficacy study; no toxicokinetic parameters (half-life, clearance, etc.) are reported for promethazine. |
| popPK | Alsaad_2014 | irrelevant | 0 | 0 | The paper is a systematic review of MDR-TB treatments that does not report any quantitative toxicokinetic parameters for promethazine. |
| popPK | Anderson_1981 | irrelevant | 0 | 0 | The paper is a review of delta-9-tetrahydrocannabinol (THC) as an antiemetic, with promethazine mentioned only as a comparative phenothiazine class, and contains no kinetic data for promethazine. |
| popPK | Asberg_1971 | irrelevant | 0 | 0 | The paper reports on nortriptyline kinetics, with promethazine not appearing as the subject of kinetic analysis at all. |
| popPK | Attia_2012 | irrelevant | 0 | 0 | The paper studies fluphenazine, dothiepin, and amitriptyline, not promethazine; promethazine is not mentioned as a subject substance. |
| popPK | Avrahami_2024 | irrelevant | 0 | 0 | The paper focuses on valproic acid kinetics and mentions promethazine only as a co-administered medication, with no kinetic parameters reported for promethazine. |
| PGx | Baig_2020 | not_relevant | 0 | 0 | The paper discusses drug repurposing for prostate cancer cell lines and does not investigate pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Benedek_1994 | irrelevant | 0 | 0 | The paper reports kinetics for moricizine and antipyrine, with promethazine not appearing at all in the provided evidence. |
| popPK | Biollaz_1985 | irrelevant | 0 | 10 | The paper studies the toxicokinetics of ethmozine, not promethazine. |
| popPK | Boraste_2024 | irrelevant | 2 | 0 | The paper focuses on formulation development (in situ gel) and in vitro/ex vivo diffusion/mucoadhesion, lacking quantitative toxicokinetic parameters (e.g., half-life, clearance, volume of distribution) or in vivo animal/human disposition data. |
| popPK | Brocks_1999 | irrelevant | 0 | 0 | The paper focuses on ethopropazine, not promethazine, and mentions promethazine only as a related compound in the context of phenothiazine derivatives. |
| popPK | Cohen_1992 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of haloperidol, bromperidol, fluphenazine, and chlorpromazine, not promethazine, which is not mentioned in the paper. |
| popPK | Curry_1990 | irrelevant | 0 | 0 | The paper studies promazine, not promethazine, so the parameters are for the wrong substance. |
| popPK | DE_1955 | irrelevant | 0 | 0 | no_text gate: only 34 chars of text extracted (&lt; 400) |
| popPK | Dancik_2023 | relevant | 8 | 2 | The paper reports a PBPK model including promethazine, which is relevant, but the extracted evidence contains only AFE/AAFE accuracy metrics, not the actual numeric kinetic parameters or model values. |
| popPK | Daniel_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of carbamazepine in rats, with phenothiazine neuroleptics acting only as co-administered comparators; no kinetic parameters for promethazine (or its isomer promazine) are reported. |
| popPK | Daniel_1995 | irrelevant | 0 | 0 | The paper concerns promazine, not promethazine, which is a different phenothiazine derivative. |
| popPK | Daniel_1998 | irrelevant | 1 | 0 | The paper investigates the pharmacokinetics of thioridazine and perazine in rats, mentioning promazine only as a comparator, with no quantitative kinetic parameters or numeric values for promethazine provided in the text. |
| popPK | Daniel_1999 | irrelevant | 2 | 0 | The paper focuses on drug interactions increasing concentrations but reports only qualitative trends (up to 300% increase) rather than specific quantitative pharmacokinetic parameters like half-lives, clearances, or volume of distributions. |
| popPK | Daniel_2003 | irrelevant | 3 | 0 | The paper is a mechanistic review discussing distribution mechanisms (lysosomal trapping, binding) qualitatively without providing quantitative toxicokinetic parameters (half-life, clearance, Vd) for promethazine specifically. |
| popPK | De_1979 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for pipotiazine, not promethazine. |
| popPK | Desager_1988 | irrelevant | 0 | 0 | The paper investigates zolpidem and chlorpromazine interactions; promethazine is not mentioned nor is any kinetic parameter for it reported. |
| popPK | Ding_2015 | irrelevant | 0 | 0 | The paper studies protein binding of phenosafranin and safranin O (phenothiazine derivatives) but does not report quantitative toxicokinetic parameters for promethazine itself. |
| popPK | Drudge_1990 | irrelevant | 0 | 0 | The paper concerns phenothiazine (PTZ) efficacy in equine strongyles, not promethazine, and contains no toxicokinetic parameters. |
| popPK | Dubinsky_1982 | irrelevant | 0 | 0 | The paper is a review of bromperidol, with promethazine not mentioned as a subject; any mention would likely be as a comparator or chemical class reference without kinetic data for promethazine. |
| PGx | Duke_2012 | not_relevant | 0 | 0 | The paper studies pharmacokinetic/pharmacodynamic drug-drug interactions (specifically CYP enzyme-mediated interactions) rather than pharmacogenomic effects (gene variants affecting PK/PD parameters). |
| popPK | Essien_1989 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for chloroquine, with promethazine used solely as a co-administered comparator or vehicle without any kinetic data. |
| PGx | Essien_1989 | not_relevant | 1 | 0 | Promethazine is used as a co-administered drug or comparator, but the study focuses on the pharmacokinetics and pharmacogenomics of Chloroquine, not Promethazine. |
| PGx | Foster_2007 | not_relevant | 3 | 1 | The paper reports a case study and literature review mentioning CYP2D6 phenotypes and promethazine, but does not report a quantified change in any specific PK or PD parameter caused by the gene variant. |
| popPK | Friedlaender_1989 | irrelevant | 0 | 0 | The paper studies renal effects of vitamin D and PTH, using promethazine merely as a calmodulin antagonist/control agent without reporting any toxicokinetic parameters for it. |
| PGx | GajdÁcs_2020 | not_relevant | 0 | 0 | The paper investigates in vitro cytotoxicity and drug-drug interactions (synergism/antagonism) between promethazine and selenocompounds in cancer cell lines, without studying pharmacogenomic effects on PK/PD parameters. |
| popPK | Gandia_2006 | relevant | 6 | 2 | The paper studies the pharmacokinetics of promethazine but only reports summary metrics (Cmax, Tmax, AUC ratios) qualitatively in the abstract without providing specific numeric values for parameters like half-life or clearance, and does not report a PBPK model. |
| popPK | Garver_1976 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for butaperazine, not promethazine; promethazine is not the subject substance. |
| popPK | Gershon_1981 | irrelevant | 0 | 0 | The paper is a review of mesoridazine, a related phenothiazine, and does not report quantitative kinetic parameters for promethazine. |
| popPK | Gex-Fabry_1990 | irrelevant | 0 | 0 | The paper focuses entirely on clomipramine kinetics; promethazine is only mentioned as a generic class (phenothiazines) acting as a comedication inhibitor, with no kinetic parameters for promethazine itself. |
| PGx | Hamelin_1998 | not_relevant | 0 | 0 | The study characterizes in vitro CYP2D6 inhibition by promethazine (and other antihistamines) but does not report how a human genetic variant alters promethazine's own PK or PD parameters. |
| PGx | He_2002 | not_relevant | 0 | 0 | The study reports in vitro enzyme inhibition data (IC50/IC20) for promethazine, not the effect of gene variants on PK/PD parameters of promethazine. |
| popPK | Howrie_1987 | irrelevant | 0 | 0 | The paper studies moracizine (ethmozine), which is a phenothiazine derivative, but promethazine is not the subject substance and is not mentioned in the text. |
| popPK | Ishizaki_1984 | irrelevant | 0 | 0 | The paper reports kinetic parameters for valproic acid and mentions chlorpromazine as a co-administered drug, but contains no data on promethazine. |
| popPK | Kennedy_1987 | irrelevant | 0 | 0 | The paper discusses drug interactions involving moricizine, not promethazine; promethazine is not mentioned at all. |
| popPK | Kim_2005 | irrelevant | 0 | 0 | The paper discusses drug binding to calsequestrin and effects on sarcoplasmic reticulum microsomes, focusing on binding affinity (Kd) and penetration, not toxicokinetic parameters like half-life or clearance; promethazine is only mentioned as part of a drug class. |
| PGx | Kirchheiner_2003 | not_relevant | 0 | 0 | The paper focuses on the pharmacogenomics of bupropion; promethazine is only mentioned in the conclusion as a potential substrate for future study, not as the investigated drug. |
| popPK | Komarov_2023 | irrelevant | 0 | 0 | Promethazine is used solely as an internal standard in an analytical method for molnupiravir; no toxicokinetic parameters are reported for promethazine. |
| popPK | Koreeda_2001 | irrelevant | 2 | 2 | The paper reports postmortem tissue concentrations and discusses volume of distribution qualitatively but provides no quantitative kinetic parameters (half-life, clearance, specific Vd values) for promethazine itself. |
| popPK | Koren_2010 | irrelevant | 0 | 0 | The paper focuses on Hsp70 and Akt clearance mechanisms, mentioning phenothiazines only as class inhibitors without any quantitative toxicokinetic parameters for promethazine. |
| popPK | Leelavathi_1985 | irrelevant | 2 | 0 | The paper describes an analytical method for detecting promethazine but does not report any quantitative kinetic parameters such as half-life, clearance, or volume of distribution. |
| popPK | Lehmann_1983 | irrelevant | 1 | 0 | The paper focuses on fentanyl kinetics; promethazine appears only as a chronic pretreatment agent for drug interaction studies, with no quantitative kinetic parameters for promethazine itself. |
| PGx | Leung_2009 | not_relevant | 2 | 0 | The paper describes a case report linking a CYP2D6 genotype to adverse acute kidney injury in a patient taking promethazine, but does not report any specific quantitative change in pharmacokinetic (e.g., AUC, Cmax) or pharmacodynamic parameters resulting from the genotype. |
| popPK | Liedholm_1985 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for dixyrazine, not promethazine. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | The paper focuses on a phenothiazine derivative (PEP) for tuberculosis treatment and does not mention promethazine or report any toxicokinetic parameters for it. |
| popPK | Liu_2009 | relevant | 8 | 2 | The paper studies promethazine pharmacokinetics in humans, but the provided evidence only contains the abstract and lacks the specific numeric kinetic parameters (e.g., half-life, clearance) which are likely in the full text or tables. |
| popPK | Lun_2021 | relevant | 8 | 0 | The paper explicitly reports quantitative pharmacokinetic parameters for dioxopromethazine enantiomers in rats, but the specific numerical values (half-life, Cmax, etc.) are not present in the provided text. |
| popPK | Martin_2016 | irrelevant | 0 | 0 | The paper focuses on the mechanism of action (Hsp70 inhibition and tau aggregation inhibition) of promethazine/phenothiazine scaffolds in vitro and ex vivo, but provides no quantitative toxicokinetic parameters such as half-lives, clearance, or partition coefficients. |
| PGx | Matsusue_2010 | not_relevant | 0 | 0 | The paper describes a case report of a patient's genotype and corresponding drug concentrations, but it does not report or analyze how the genetic variants affect the pharmacokinetic or pharmacodynamic parameters of promethazine. |
| popPK | McGrane_2022 | irrelevant | 0 | 0 | Promethazine is mentioned only as a co-exposure/interacting drug affecting haloperidol, with no kinetic parameters reported for promethazine itself. |
| PGx | McGrane_2022 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions, not pharmacogenomic effects; promethazine is mentioned only as a DDI perpetrator/interaction partner, not the victim drug with genetic data. |
| popPK | McKay_1982 | irrelevant | 0 | 0 | The paper focuses on the analytical assay for chlorpromazine, with promethazine not mentioned as a subject or providing any toxicokinetic parameters for it. |
| popPK | McKelvey_2001 | irrelevant | 1 | 0 | The study reports physiological outcomes (swallowing, apnoea) rather than quantitative toxicokinetic parameters such as half-life, clearance, or volume of distribution. |
| popPK | Miyaguchi_2006 | irrelevant | 0 | 0 | The paper describes an analytical screening method for multiple drugs, using promethazine only as a target analyte without reporting any quantitative toxicokinetic parameters. |
| popPK | Murugan_2025 | irrelevant | 0 | 0 | The paper is a review of near-infrared fluorophores for breast cancer imaging and does not contain any toxicokinetic parameters for promethazine. |
| popPK | Nachum_2006 | irrelevant | 0 | 0 | The paper concerns the pharmacokinetics of scopolamine, with promethazine mentioned only as a comparator drug for efficacy without any reported kinetic parameters. |
| PGx | Nakamura_1996 | not_relevant | 2 | 0 | The study identifies CYP2D6 as the enzyme responsible for promethazine metabolism in vitro but does not report how gene variants or phenotypes change specific pharmacokinetic or pharmacodynamic parameters. |
| popPK | Nedu_2020 | irrelevant | 0 | 0 | The paper is a review about methylene blue and proflavine, with promethazine mentioned only once in an erroneous or metaphorical phrase ("MB, a promethazine drug") and no toxicokinetic data for promethazine is present. |
| popPK | OLeary_2010 | irrelevant | 0 | 0 | The paper investigates methylene blue (MB) in mice for tau pathology; promethazine is not the subject substance and no toxicokinetic parameters for promethazine are reported. |
| popPK | Oduola_1998 | irrelevant | 2 | 1 | The paper focuses on pharmacodynamic reversal of chloroquine resistance and mentions pharmacokinetics only as a recommendation for future studies, reporting no quantitative kinetic parameters for promethazine. |
| popPK | Olalekan_2024 | irrelevant | 0 | 0 | The paper focuses on molecular docking of prolinamides for Alzheimer's disease, does not study promethazine (only its phenothiazine scaffold analog P14), and reports no toxicokinetic parameters. |
| PGx | Orlovska-Waast_2026 | not_relevant | 0 | 0 | The text is a clinical case study reporting adverse drug reactions (dystonia, QT prolongation) and dosage adjustments, but contains no genetic analysis, genotyping, or pharmacogenomic data regarding CYP enzymes or other genes affecting promethazine metabolism or response. |
| popPK | Park_2025 | irrelevant | 0 | 10 | The paper reports toxicokinetic parameters for methylene blue, not promethazine. |
| popPK | Paton_1985 | irrelevant | 3 | 8 | The paper is a general review of multiple antihistamines, not a primary study on promethazine, and the user instructions explicitly score reviews repeating other papers' values as low relevance. |
| popPK | Pieniaszek_1994 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of moricizine and its metabolites in humans; promethazine is not mentioned and no kinetic parameters for it are present. |
| popPK | Pieniaszek_1999 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for moricizine and its metabolites, not for promethazine, which is not even mentioned. |
| popPK | ROST_1954 | irrelevant | 0 | 0 | no_text gate: only 84 chars of text extracted (&lt; 400) |
| popPK | ROST_1955 | irrelevant | 0 | 0 | no_text gate: only 166 chars of text extracted (&lt; 400) |
| popPK | Rahmani_2025 | irrelevant | 0 | 0 | The paper focuses on in-silico screening of natural products for Type 2 Diabetes; promethazine is not mentioned as a subject substance, nor are any kinetic parameters for it reported. |
| popPK | Rice_1995 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for moricizine, not promethazine, and promethazine is not mentioned. |
| popPK | Ronco_2020 | irrelevant | 0 | 0 | The paper reports on a novel promazine derivative (JBC 1847), not promethazine, and lacks quantitative toxicokinetic parameters for either. |
| popPK | Rukhadze_2003 | irrelevant | 2 | 0 | The paper describes qualitative kinetic changes (peak appearance, rate variation) for promethazine in rabbits but provides no specific numeric kinetic parameters (e.g., half-life, clearance, volume) in the evidence provided. |
| popPK | Rukhadze_2005 | relevant | 7 | 1 | The paper reports in vivo pharmacokinetic observations (multiple peaks, prolonged circulation, interaction effects) for promethazine in rabbits, but the provided evidence contains only qualitative descriptions and no numeric parameter values (e.g., no half-life, clearance, or AUC values are listed). |
| popPK | Rupreht_1990 | irrelevant | 0 | 0 | The paper is a clinical review of anticholinergic syndrome symptoms and causes, mentioning promethazine only as a causative agent without reporting any kinetic parameters. |
| popPK | Saez_1989 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for amonafide, while promethazine (a phenothiazine antiemetic) is only mentioned as a supportive care co-exposure. |
| popPK | Saitoh_1988 | irrelevant | 2 | 0 | The paper reports qualitative binding affinity rankings and Scatchard analysis for several drugs including promethazine but provides no specific quantitative kinetic parameters (e.g., half-lives, clearance) for promethazine itself in the evidence. |
| popPK | Salie_2019 | irrelevant | 0 | 0 | The paper focuses on novel phenothiazine derivatives (PTZ3, PTZ4, etc.) and does not report kinetic parameters for promethazine itself. |
| popPK | Sarhan_2023 | irrelevant | 0 | 0 | The paper focuses on novel phenothiazine derivatives as anti-cancer agents, not promethazine; promethazine is not the subject substance nor are its kinetic parameters reported. |
| popPK | Sharma_2003 | irrelevant | 1 | 0 | The paper is a broad review of classic antihistamines with no quantitative kinetic parameters for promethazine reported in the text. |
| PGx | Sharma_2003 | not_relevant | 2 | 0 | The text mentions that CYP2D6 contributes to the metabolism of promethazine but does not report specific data on how CYP2D6 genotypes or phenotypes change promethazine PK/PD parameters. |
| popPK | Shibanoki_1987 | irrelevant | 1 | 1 | The study investigates monoamine metabolism and comparative elimination rates for chlorpromazine, perphenazine, triflupromazine, and E-0663, with promethazine mentioned only as a comparator in relative potency without reported quantitative kinetic parameters. |
| popPK | Singh_2014 | irrelevant | 0 | 0 | The paper focuses on thioridazine, not promethazine, and reports only microbiological efficacy data without any toxicokinetic parameters. |
| popPK | Singh_2026 | irrelevant | 0 | 0 | The paper focuses on the synthesis and antioxidant activity of novel phenothiazine derivatives, containing no toxicokinetic parameters for promethazine. |
| popPK | Staerz_2022 | irrelevant | 0 | 0 | The paper focuses on the design of proteasome activators using a phenothiazine scaffold but contains no quantitative toxicokinetic data for promethazine. |
| popPK | Störmer_2000 | irrelevant | 0 | 0 | The paper focuses exclusively on perazine metabolism, with no mention of promethazine or its kinetic parameters. |
| popPK | Subasic_2023 | irrelevant | 0 | 0 | The paper studies prochlorperazine and thioridazine, not promethazine, and reports pharmacokinetics of liposomes rather than kinetic parameters for promethazine. |
| popPK | Subasic_2024 | irrelevant | 0 | 0 | The paper focuses on prochlorperazine (PCZ), not promethazine, and reports qualitative trends regarding clearance rather than specific quantitative kinetic parameters. |
| popPK | Sutherland_1966 | irrelevant | 0 | 0 | The paper uses promethazine as a pharmacological tool (antagonist) to study capillary permeability changes in rat hearts, not to characterize the toxicokinetics of promethazine itself. |
| PGx | Suzuki_2003 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction where promethazine affects the PK of haloperidol, not a pharmacogenomic effect on promethazine's own PK/PD parameters. |
| popPK | Syrek_1996 | irrelevant | 2 | 0 | The substance is promazine, not promethazine; they are distinct chemical entities despite similar names. |
| popPK | Szemerédi_2026 | irrelevant | 0 | 0 | The paper reports on efflux pump inhibition and antibacterial activity in Escherichia coli, not on toxicokinetic parameters (absorption, distribution, metabolism, excretion) of promethazine in humans or animals. |
| popPK | Taylor_1983_2 | relevant | 10 | 0 | The paper clearly reports quantitative kinetic parameters (volume of distribution, clearance, etc.) for promethazine in rabbits, but the actual numeric values are not present in the provided evidence. |
| popPK | Taylor_1985 | relevant | 8 | 2 | The paper reports quantitative changes in clearance (35% increase) and references elimination half-lives for promethazine in rabbits, but specific absolute numeric values for clearance and half-lives are not present in the provided abstract text, likely residing in the full tables or figures. |
| popPK | Tominaga_2016 | irrelevant | 0 | 0 | The paper reports statistical correlations between biofluid concentrations in autopsy cases but provides no quantitative toxicokinetic parameters such as half-lives, clearance, or rate constants for promethazine. |
| popPK | Weibel_2020 | irrelevant | 0 | 0 | The paper is a network meta-analysis of clinical efficacy and safety outcomes (vomiting, adverse events) for postoperative nausea and vomiting, containing no toxicokinetic parameters such as half-lives, clearances, or volumes of distribution for promethazine. |
| popPK | Woosley_1987 | irrelevant | 0 | 0 | The paper focuses entirely on the pharmacokinetics of moricizine HCl, not promethazine, which is not mentioned. |
| popPK | Wójcikowski_2003 | irrelevant | 0 | 0 | The paper studies promazine (a different substance), not promethazine, and reports enzyme kinetics for promazine in human liver microsomes rather than promethazine toxicokinetics. |
| popPK | Yeung_1987 | irrelevant | 0 | 0 | The paper concerns chlorpromazine and its metabolites; promethazine is not mentioned or studied. |
| popPK | Ylitalo_1989 | irrelevant | 0 | 0 | The paper reports kinetic parameters for mequitazine, not promethazine; promethazine is not the subject substance. |
| PGx | Zhao_1999 | not_relevant | 0 | 0 | The study focuses on rokitamycin metabolism; promethazine is mentioned only as an inhibitor of rokitamycin metabolism, not as the subject drug with genotype-dependent effects. |
| popPK | de_1982 | irrelevant | 0 | 0 | This is a review article discussing rectal administration in general, mentioning promethazine only as one of many drugs whose plasma data has been reviewed, without reporting any specific quantitative kinetic parameters for promethazine itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpromethazine%5D&amp;body=Drug%3A%20promethazine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_promethazine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-13 01:35 UTC</sub>
