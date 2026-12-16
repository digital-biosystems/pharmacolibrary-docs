<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Endothelin-1&quot;}]"></div>

# Endothelin-1

- **generic name:** Endothelin-1
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12652](https://go.drugbank.com/drugs/DB12652) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Endothelin-1">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| endothelin_1 | metabolite | 2491.91 | C109H159N25O32S5 | PubChem | [16133807](https://pubchem.ncbi.nlm.nih.gov/compound/16133807) | Parker_2004 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q65, Q22 — no SI value to build from</sub> | [Parker_2004_reference](drugs/drug_endothelin_1/Endothelin1_Parker2004_reference.md) | — | 1-compartment (no model) | 2 | Parker JD et al., Increased endothelin-1 production in pa…, American journal of physiol… (2004) | [10.1152/ajpheart.00239.2001](https://doi.org/10.1152/ajpheart.00239.2001) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Campos_2020_contractions](drugs/drug_endothelin_1/pd_Campos_2020_contractions.md) | contractions ← endothelin-1 · stimulation effect | — | Campos R et al., Endothelium modulates electrical field…, Comparative biochemistry an… (2020) | [10.1016/j.cbpc.2020.108763](https://doi.org/10.1016/j.cbpc.2020.108763) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Ohlstein_1992_mitogenesis](drugs/drug_endothelin_1/pd_Ohlstein_1992_mitogenesis.md) | [3H]thymidine incorporation ← Endothelin-1 (ET-1) · stimulation effect | — | Ohlstein EH et al., The selective endothelin ETA receptor a…, European journal of pharmac… (1992) | [10.1016/0922-4106(92)90109-9](https://doi.org/10.1016/0922-4106(92)90109-9) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Wu_2020_IpH6_0](drugs/drug_endothelin_1/pd_Wu_2020_IpH6_0.md) | proton-evoked ASIC currents ← ET-1 · direct Emax (saturable) effect | — | Wu L et al., Endothelin-1 enhances acid-sensing ion…, Acta pharmacologica Sinica (2020) | [10.1038/s41401-019-0348-z](https://doi.org/10.1038/s41401-019-0348-z) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Keller_2025_ET_1_arm_2](drugs/drug_endothelin_1/pd_Keller_2025_ET_1_arm_2.md) | endothelin-1-induced contractions ← endothelin-1 · direct Emax (saturable) effect | — | Keller P et al., Voiding symptom severity varies indepen…, Frontiers in physiology (2025) | [10.3389/fphys.2025.1612954](https://doi.org/10.3389/fphys.2025.1612954) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Keller_2025_ET_1_arm_1](drugs/drug_endothelin_1/pd_Keller_2025_ET_1_arm_1.md) | endothelin-1-induced contractions ← endothelin-1 · direct Emax (saturable) effect | — | Keller P et al., Voiding symptom severity varies indepen…, Frontiers in physiology (2025) | [10.3389/fphys.2025.1612954](https://doi.org/10.3389/fphys.2025.1612954) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 18:56 | 7:48 | 1/0/0 | 4/1/0 | 0/0/0 | 414,039/23,937 | einfracz / qwen3.8-27b | 9 | 3/6 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 494 matched, 79 returned
- **screened:** 9  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Parker_1999.pdf` | Parker JD et al., Human endothelin-1 clearance kinetics r…, The Journal of pharmacology… (1999) | popPK | 10 |  | [10087013](https://pubmed.ncbi.nlm.nih.gov/10087013) | The study explicitly reports a three-compartment model and clearance kinetics for endothelin-1, but the specific numeric parameter values are not included in the provided evidence. |
| `Parker_2004.pdf` | Parker JD et al., Increased endothelin-1 production in pa…, American journal of physiol… (2004) | popPK | 10 | [10.1152/ajpheart.00239.2001](https://doi.org/10.1152/ajpheart.00239.2001) | [14766679](https://pubmed.ncbi.nlm.nih.gov/14766679) | The paper reports quantitative pharmacokinetic parameters (Vss, clearance, production rate) for endothelin-1 in a three-compartment model. |
| `Volz_2017.pdf` | Volz AK et al., Target-Mediated Drug Disposition Pharma…, Clinical pharmacokinetics (2017) | popPK | 5 | [10.1007/s40262-017-0534-4](https://doi.org/10.1007/s40262-017-0534-4) | [28401480](https://pubmed.ncbi.nlm.nih.gov/28401480) | The study models the interaction between the drug bosentan and its endogenous target endothelin-1 (ET-1), providing a relevant PK/PD framework for ET-1 disposition, but no specific numeric PK parameter values (CL, V, etc.) for ET-1 are explicitly present in the provided text. |

<sub>queue written 2026-12-12 18:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akar_1994 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological assessment of endothelial function and vasoconstrictor sensitivity (EC50) in human vessels, not a pharmacokinetic study of endothelin-1. |
| popPK | An_2025 | irrelevant | 0 | 0 | The study examines cardiovascular biomarkers (including ET-1) in response to air pollution, not the pharmacokinetic disposition parameters of endothelin_1 as a drug. |
| popPK | Angus_1992 | irrelevant | 0 | 0 | The paper is a review regarding endothelial dysfunction and the acetylcholine test in hypertension, and does not report pharmacokinetic parameters for endothelin-1. |
| popPK | Bagrov_2000 | irrelevant | 0 | 0 | The study focuses on the mechanism of cicletanine's interaction with marinobufagenin and endothelin-1 in isolated arteries, not the pharmacokinetics of endothelin-1. |
| popPK | Benamou_2003 | irrelevant | 0 | 0 | This is an in-vitro functional study measuring spasmogenic contraction in equine tissue, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Blixt_2019 | irrelevant | 0 | 0 | The study investigates the mechanism of ET-1 mediated vasoconstriction in retinal ischemia (pharmacodynamics/mechanistic) rather than the pharmacokinetic disposition parameters of ET-1. |
| popPK | Boarder_1991 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of endothelin-1's effect on neurotransmitter release, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Bogoyevitch_1993 | irrelevant | 0 | 0 | The study focuses on in-vitro cellular signaling mechanisms (MAP kinase activation) and reports functional EC50 values, not quantitative pharmacokinetic disposition parameters like clearance or volume of distribution. |
| popPK | Campos_2020 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study on endothelial modulation of aortic contractions in a tortoise, not a pharmacokinetic study for endothelin-1. |
| popPK | Cavet_2015 | irrelevant | 0 | 0 | The paper describes an in-vitro study on cell contractility and signaling pathways where endothelin-1 is used as an agonist/challenge agent, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Chen_2021 | irrelevant | 0 | 0 | This is an epidemiological study investigating the association between NO2 exposure and health outcomes (including ET-1 levels as a biomarker), not a pharmacokinetic study of endothelin-1 disposition parameters. |
| popPK | Crespo_2001 | irrelevant | 0 | 0 | The study is an in-vitro/in-vivo vascular pharmacology experiment using endothelin-1 as a vasoconstrictor probe to assess vascular tone, not a pharmacokinetic study of endothelin-1 disposition. |
| popPK | Dingemanse_2002 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of tezosentan, and while it reports changes in endothelin-1 concentrations, it does not provide disposition parameters (CL, V, etc.) for endothelin-1 itself. |
| popPK | Dingemanse_2002_2 | irrelevant | 1 | 0 | The study reports pharmacokinetic parameters for the drug tezosentan, not for endothelin-1, which was only measured as a pharmacodynamic biomarker. |
| popPK | Dingemanse_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug tezosentan, using endothelin-1 only as a biomarker for pharmacodynamic response rather than as the subject drug. |
| popPK | Dismuke_2014 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of endothelin-1 on cell contractility (in vitro mechanism) and does not report pharmacokinetic parameters (CL, V, ka, etc.) for endothelin-1. |
| popPK | Elmoselhi_1997 | irrelevant | 0 | 0 | The study is a pharmacodynamic/mechanistic analysis of receptor subtypes and calcium mobilization in isolated tissues, not a pharmacokinetic study of endothelin-1 disposition. |
| popPK | Fedorova_2015 | irrelevant | 0 | 0 | The study investigates marinobufagenin (MBG) and spironolactone; endothelin-1 is only used as a vasoconstrictor agent in an in-vitro vascular ring experiment, not as the subject drug for PK analysis. |
| popPK | González-Rodríguez_2026 | irrelevant | 0 | 0 | The study uses Endothelin-1 as a biomarker for renal function and cardiovascular risk, reporting only plasma concentrations associated with outcomes, not pharmacokinetic disposition parameters (CL, V, half-life, etc.). |
| popPK | Grisk_2005 | irrelevant | 0 | 0 | The study examines the pharmacodynamic response (vasoconstriction) of renal arteries to endothelin-1, not the pharmacokinetic disposition parameters (CL, V, etc.) of endothelin-1. |
| popPK | Guan_2025 | irrelevant | 0 | 0 | The study investigates renal microvascular reactivity to endothelin-1 as a comparator agent in rats, not its pharmacokinetics. |
| popPK | He_1995 | irrelevant | 0 | 0 | The study is an in vitro organ bath experiment investigating vasoconstrictor responses, not a pharmacokinetic study reporting disposition parameters. |
| popPK | He_1999 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological comparison of vasodilators using endothelin-1 solely as a vasoconstrictor probe, not a study of endothelin-1 pharmacokinetics. |
| popPK | Heaps_2004 | irrelevant | 0 | 0 | This is a mechanistic pharmacodynamics study in swine using endothelin-1 as an agonist probe, not a pharmacokinetic study of endothelin-1 disposition parameters. |
| popPK | Hernández_2000 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of endothelin-1's effect on histamine-induced cAMP accumulation, not a pharmacokinetic study reporting disposition parameters for endothelin-1. |
| popPK | Jacoby_1993 | irrelevant | 0 | 0 | The study measures vasorelaxant responses of other drugs to vessels precontracted with endothelin-1, rather than modeling the pharmacokinetics of endothelin-1 itself. |
| popPK | Jacques_2000 | irrelevant | 0 | 0 | The study investigates the mechanism of action (calcium signaling) of Endothelin-1 in an in-vitro cell model, not its pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Jones_1998 | irrelevant | 0 | 0 | The study is a mechanistic pharmacology investigation of endothelin-1's effect on ion channels and phospholipases in isolated tissue, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Keller_2025 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacodynamic study measuring smooth muscle contraction responses to endothelin-1, not a pharmacokinetic study measuring drug disposition parameters. |
| popPK | Khammy_2016 | irrelevant | 0 | 0 | The study investigates in-vitro vascular reactivity (pharmacodynamics) to agonists like noradrenaline and angiotensin II, not the pharmacokinetics of endothelin_1. |
| popPK | Khasawneh_2026 | irrelevant | 0 | 0 | The study measures endothelin-1 as a biomarker/mediator in migraine patients using ELISA, rather than performing pharmacokinetic analysis of the drug endothelin-1. |
| popPK | Kihara_1995 | irrelevant | 0 | 0 | The study investigates vasoreactivity and nitric oxide synthesis mechanisms using endothelin-1 as an exogenous pharmacological agent, rather than performing a pharmacokinetic analysis of its disposition. |
| popPK | Kirshbom_1997 | irrelevant | 0 | 0 | The study measures endothelin-1 mRNA levels and receptor expression, not pharmacokinetic parameters (clearance, volume, etc.). |
| popPK | Konczalla_2016 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of levosimendan on endothelin-1-induced vasoconstriction in an in vitro rabbit model, rather than the pharmacokinetic parameters (CL, V, etc.) of endothelin-1 itself. |
| popPK | Koomen_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and exposure-response of atrasentan (an endothelin receptor antagonist), not endothelin_1 itself. |
| popPK | Le_2026 | irrelevant | 0 | 0 | The study measures endothelin-1 levels as a metabolic marker/correlate of coronary pressure, but does not perform a pharmacokinetic study or report disposition parameters (CL, V, t1/2) for endothelin-1 as a subject drug. |
| popPK | Liu_1990 | irrelevant | 0 | 0 | The study characterizes endothelin-1 receptor binding in rat cardiac tissue (receptor pharmacology/biochemistry), not the pharmacokinetics or disposition of the drug endothelin-1. |
| popPK | Liu_2009 | irrelevant | 0 | 0 | The study examines cardiovascular physiology and mediator concentrations in response to air pollution, not the pharmacokinetic disposition (clearance, volume, etc.) of endothelin-1 as a dosed drug. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper is an in vitro pharmacological study on smooth muscle contraction in porcine arteries, using endothelin-1 as an agonist rather than a drug subject for PK analysis. |
| popPK | Maas_1995 | irrelevant | 0 | 0 | The study is a pharmacological mechanistic analysis of kinin receptors in mouse vas deferens, with no pharmacokinetic parameter estimation for endothelin-1. |
| popPK | Maassen_1996 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of drug-induced contractions, not a pharmacokinetic study reporting disposition parameters for endothelin-1. |
| popPK | Magazine_1996 | irrelevant | 0 | 0 | This is a mechanistic in vitro study on vascular tone and mediator release, not a pharmacokinetic study reporting quantitative disposition parameters for endothelin-1. |
| popPK | Makdessi_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of intracellular calcium signaling, not a pharmacokinetic study reporting disposition parameters for endothelin-1. |
| popPK | Miyauchi_1996 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic investigation of vascular reactivity, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Montagnani_1999 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of endothelin-1's receptor-mediated vasoconstrictor effects, not a pharmacokinetic study. |
| popPK | Moummi_1992 | irrelevant | 0 | 0 | The study is an in vitro pharmacological assay measuring contractile potency (EC50), not a pharmacokinetic study reporting disposition parameters for endothelin-1. |
| popPK | Murakoshi_1995 | irrelevant | 0 | 0 | The study is an in vitro functional assay in Xenopus oocytes determining receptor affinity (KA), not a pharmacokinetic study reporting disposition parameters (CL, V, ka, t1/2) for the drug endothelin-1. |
| popPK | Murat_1999 | irrelevant | 0 | 0 | The study is an in vitro pharmacological assessment of vascular reactivity and does not report pharmacokinetic parameters (CL, V, t1/2) for endothelin-1. |
| popPK | Ohlstein_1992 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor-mediated mitogenesis, reporting pharmacodynamic potency (EC50) rather than population pharmacokinetic parameters (CL, V, t1/2) for endothelin-1. |
| popPK | Parker_1999 | relevant | 10 | 0 | The study explicitly reports a three-compartment model and clearance kinetics for endothelin-1, but the specific numeric parameter values are not included in the provided evidence. |
| popPK | Peroni_2006 | irrelevant | 0 | 0 | The study reports pharmacodynamic data (EC50 values) for vascular reactivity to endothelin-1, not pharmacokinetic parameters like clearance or volume. |
| popPK | Rivera_2002 | irrelevant | 0 | 0 | The study measures the pharmacodynamic effect (Gardos channel activity) of endothelin-1 as a signaling molecule, not its pharmacokinetic disposition parameters. |
| popPK | Russell_2000 | irrelevant | 0 | 0 | The paper describes vascular reactivity and concentration-response curves in isolated mouse aorta, not pharmacokinetic disposition parameters (CL, V, t1/2, ka) for endothelin-1. |
| popPK | Shastri_2002 | irrelevant | 0 | 0 | This is a functional pharmacological study assessing vasoconstrictor responses and superoxide production, not a pharmacokinetic study reporting disposition parameters for endothelin-1. |
| popPK | Silvestroni_1999 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of lindane toxicity where endothelin-1 is used only as a natural agonist for contraction studies, not as the subject of pharmacokinetic analysis. |
| popPK | Stanimirovic_1994 | irrelevant | 0 | 0 | The study reports receptor binding and signal transduction kinetics (KD, Bmax, EC50) in an in vitro setting, not pharmacokinetic disposition parameters (CL, V, t1/2) for endothelin-1. |
| popPK | Stenman_2002 | irrelevant | 0 | 0 | The study investigates receptor expression and contractile responses in an in-vitro organ bath setup, reporting no pharmacokinetic parameters (CL, V, ka) for endothelin-1. |
| popPK | Suzuki_1994 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study of receptor signaling (phospholipase D activity) and contains no pharmacokinetic disposition parameters. |
| popPK | Volz_2017 | relevant | 5 | 0 | The study models the interaction between the drug bosentan and its endogenous target endothelin-1 (ET-1), providing a relevant PK/PD framework for ET-1 disposition, but no specific numeric PK parameter values (CL, V, etc.) for ET-1 are explicitly present in the provided text. |
| popPK | Volz_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of endothelin receptor antagonists (bosentan, clazosentan, tezosentan) using endothelin-1 as a target, rather than reporting PK parameters for endothelin-1 itself. |
| popPK | Williams_1991 | irrelevant | 0 | 0 | The study characterizes the receptor binding and pharmacological activity of sarafotoxin S6c using endothelin-1 as a comparative probe, rather than modeling the pharmacokinetics of endothelin-1 itself. |
| popPK | Wu_2016 | irrelevant | 0 | 0 | The study measures endothelin-1 as a biomarker of endothelial function in response to air pollution, not as a pharmacokinetic subject drug. |
| popPK | Wu_2020 | irrelevant | 0 | 0 | The study investigates the mechanism of action of endothelin-1 on acid-sensing ion channels (ASICs) in rat neurons and behavior, reporting electrophysiological and behavioral data (EC50, current amplitudes, flinching counts) rather than pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The study measures endothelin-1 concentrations as a vasoactive mediator to investigate the mechanism of vascular remodeling, not as a pharmacokinetic parameter (e.g., clearance or volume) for the drug. |
| popPK | Zhou_2004 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic investigation of receptor expression and vascular contraction, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Zhou_2010 | irrelevant | 0 | 0 | The study investigates the effect of JNK inhibitors on vascular tone (vasoconstriction/relaxation) using endothelin-1 as a vasoactive agonist, not a pharmacokinetic disposition study. |
| popPK | van_2024 | irrelevant | 0 | 0 | The study focuses on sunitinib-induced hypertension and renal toxicity, using endothelin-1 only as an exogenous agonist for wire myography to assess vascular reactivity, not as the subject of pharmacokinetic modeling. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bendothelin_1%5D&amp;body=Drug%3A%20endothelin_1%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_endothelin_1%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 18:55 UTC</sub>
