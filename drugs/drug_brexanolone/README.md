<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;brexanolone&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Brexanolone_Wald2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Wald_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brexanolone/Brexanolone_Wald2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# brexanolone

- **generic name:** brexanolone
- **ATC codes:** `N06AX29`
- **DrugBank:** [DB11859](https://go.drugbank.com/drugs/DB11859) · **PubChem:** [CID 92786](https://pubchem.ncbi.nlm.nih.gov/compound/92786)
- **molar mass:** 318.4935 g/mol (C21H34O2) — DrugBank
- **groups:** approved, investigational

## About

Brexanolone is a neuroactive steroid that acts as a positive modulator of GABA receptors. It is given as an intravenous injection and is poorly absorbed when taken by mouth.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2482223](https://www.wikidata.org/wiki/Q2482223), [Wikipedia](https://en.wikipedia.org/wiki/Allopregnanolone?oldid=1384707701) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| allopregnanolone (brexanolone) | parent | 318.493 | C21H34O2 | DrugBank | [92786](https://pubchem.ncbi.nlm.nih.gov/compound/92786) | Wald_2022 |

## Start here

> **Wald_2022_nlmixr2lib** — <span class="pk-badge pk-badge--orange">Needs review</span> Postpartum depression (144 patients from studies 202A, 202B, 202C and the open-label PPD study 201) and healthy lactating women &lt;= 6 months postpartum (12 volunteers from study 547-CLP-108), n = 156. [Run it in the simulator](drugs/drug_brexanolone/Brexanolone_Wald2022_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_brexanolone/Brexanolone_Wald2022_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: T1_tmax</sub> | [Wald_2022_nlmixr2lib](drugs/drug_brexanolone/Brexanolone_Wald2022_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Wald J et al., Allopregnanolone Concentrations in Brea…, Clinical pharmacokinetics (2022) | [10.1007/s40262-022-01155-w](https://doi.org/10.1007/s40262-022-01155-w) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ reference](drugs/drug_brexanolone/Brexanolone_Wald2022_reference.md) | — | general linear (no model) | 10 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Bukanova_2021_I_GABA](drugs/drug_brexanolone/pd_Bukanova_2021_I_GABA.md) | GABA-induced chloride current peak amplitude (normalized, potentiation by allopregnanolone) in Purkinje cells of rat cerebellum ← allopregnanolone (ALLO) · direct sigmoid Emax (Hill) effect | — | Bukanova J et al., Epipregnanolone as a Positive Modulator…, Biomolecules (2021) | [10.3390/biom11060791](https://doi.org/10.3390/biom11060791) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">rat</span> | [Cabral_1994_uterine_contractions](drugs/drug_brexanolone/pd_Cabral_1994_uterine_contractions.md) | rat uterine contractions induced by KCl (60 mM) ← allopregnanolone · inhibition effect | — | Cabral R et al., Progesterone and pregnanolone derivativ…, General pharmacology (1994) | [10.1016/0306-3623(94)90029-9](https://doi.org/10.1016/0306-3623(94)90029-9) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Charalampopoulos_2005_catecholamine_levels](drugs/drug_brexanolone/pd_Charalampopoulos_2005_catecholamine_levels.md) | catecholamine levels ← allopregnanolone · direct sigmoid Emax (Hill) effect | — | Charalampopoulos I et al., Dehydroepiandrosterone sulfate and allo…, Endocrinology (2005) | [10.1210/en.2005-0263](https://doi.org/10.1210/en.2005-0263) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">other organism</span> | [Horishita_2018_INa](drugs/drug_brexanolone/pd_Horishita_2018_INa.md) | INa of Nav1.3 with β1 ← allopregnanolone sulfate · direct Emax (saturable) effect | — | Horishita T et al., The neurosteroid allopregnanolone sulfa…, Journal of pharmacological… (2018) | [10.1016/j.jphs.2018.01.010](https://doi.org/10.1016/j.jphs.2018.01.010) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Data from bacteria, fungi or plants, not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">other organism</span> | [Horishita_2018_INa_2](drugs/drug_brexanolone/pd_Horishita_2018_INa_2.md) | INa of Nav1.3 with β3 ← allopregnanolone sulfate · direct Emax (saturable) effect | — | Horishita T et al., The neurosteroid allopregnanolone sulfa…, Journal of pharmacological… (2018) | [10.1016/j.jphs.2018.01.010](https://doi.org/10.1016/j.jphs.2018.01.010) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span> | [Vuu_2022_absolute_power_spectral_density](drugs/drug_brexanolone/pd_Vuu_2022_absolute_power_spectral_density.md) | absolute power spectral density ← allopregnanolone · direct sigmoid Emax (Hill) effect | — | Vuu I et al., Intravenous and Intramuscular Allopregn…, The Journal of pharmacology… (2022) | [10.1124/jpet.121.000736](https://doi.org/10.1124/jpet.121.000736) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Wang_2008_Ca2_i](drugs/drug_brexanolone/pd_Wang_2008_Ca2_i.md) | intracellular calcium concentration increase ← allopregnanolone (APα) · direct Emax (saturable) effect | — | Wang JM et al., Allopregnanolone-induced rise in intrac…, BMC neuroscience 9 Suppl 2(… (2008) | [10.1186/1471-2202-9-S2-S11](https://doi.org/10.1186/1471-2202-9-S2-S11) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">other animal</span> | [Yu_2019_Inhibition_of_3H_tenocyclidine_binding_to_Torpedo_nAChR_desensitized_state](drugs/drug_brexanolone/pd_Yu_2019_Inhibition_of_3H_tenocyclidine_binding_to_Torpedo_nA.md) | Inhibition of [3H]tenocyclidine binding to Torpedo nAChR (desensitized state) ← F4N3Bzoxy-AP (11β-(p-azidotetrafluorobenzoyloxy)allopregnanolone) · inhibition effect | — | Yu Z et al., A photoreactive analog of allopregnanol…, The Journal of biological c… (2019) | [10.1074/jbc.RA118.007172](https://doi.org/10.1074/jbc.RA118.007172) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=brexanolone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: AKR1B1 (substrate), GABRA1 (inhibitor), GABRA1 (positive allosteric modulator), GABRB2 (inhibitor), GABRD (inhibitor), GABRG2 (inhibitor), GABRG3 (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 00:42 | 0:04 | 1/1/0 | 8/0/0 | 0/0/0 | 3,878/271 | einfracz / qwen3.8-27b | 19 | 6/10 | 19/0 | 0 |

## Coverage

- **PubMed hits:** 204 matched, 109 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bandara_2020 | irrelevant | 0 | 0 | The paper is a toxicology study on zebrafish involving GABA receptor antagonists and modulators (like allopregnanolone), but does not report pharmacokinetic parameters for brexanolone. |
| PGx | Bandara_2020 | not_relevant | 0 | 0 | The study focuses on zebrafish susceptibility to GABAAR antagonists and does not involve brexanolone or human pharmacogenomics. |
| popPK | Bitran_1993 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic effects of progesterone on allopregnanolone levels and GABA receptor function in rats, not on the pharmacokinetics of brexanolone. |
| PGx | Bitran_1993 | not_relevant | 0 | 0 | The paper studies the effects of progesterone on rat behavior and allopregnanolone levels; it does not mention brexanolone or any genetic variants affecting its pharmacokinetics or pharmacodynamics. |
| popPK | Bolger_2012_PAGE | irrelevant | 0 | 0 | The study focuses on allopregnanolone (AP-alpha), not brexanolone, as the subject drug. |
| PGx | Bu_2026 | not_relevant | 1 | 1 | Narrative review mentions brexanolone only as a drug class; no gene variant effect on its PK/PD parameters reported. |
| popPK | Bukanova_2021 | irrelevant | 0 | 0 | This is an in-vitro patch-clamp electrophysiology study of epipregnanolone (a brexanolone stereoisomer) on GABA currents, with no PK disposition parameters (CL, V, half-life, or PK model) for brexanolone. |
| popPK | Bukanova_2025 | irrelevant | 0 | 0 | This is an in vitro electrophysiology study of GABA-A receptor modulation by allopregnanolone and amiloride, not a pharmacokinetic study for brexanolone. |
| PGx | Bukanova_2025 | not_relevant | 0 | 0 | The paper studies the interaction between allopregnanolone and amiloride on GABA receptors in rats, which is unrelated to the pharmacogenomics or PK/PD of brexanolone. |
| popPK | Cabral_1994 | irrelevant | 0 | 0 | The paper studies the pharmacodynamic effect of progesterone derivatives on rat smooth muscle and does not report pharmacokinetic parameters for brexanolone. |
| PGx | Cabral_1994 | not_relevant | 0 | 0 | The paper studies the pharmacodynamics of progesterone derivatives in rat uterine smooth muscle and does not report any pharmacogenomic effects (gene variants) on brexanolone. |
| popPK | Carver_2016 | irrelevant | 0 | 0 | The paper studies zinc's effect on GABA receptors in mouse hippocampus and does not report pharmacokinetic parameters for brexanolone. |
| PGx | Carver_2016 | not_relevant | 0 | 0 | The paper studies the mechanism of zinc blocking neurosteroid-sensitive GABA receptors in the hippocampus; it does not investigate pharmacogenomic effects on the PK or PD of the drug brexanolone. |
| popPK | Charalampopoulos_2004 | irrelevant | 0 | 0 | The paper studies neuroactive steroids (DHEA, allopregnanolone) in vitro for anti-apoptotic effects, not the pharmacokinetics of brexanolone. |
| PGx | Charalampopoulos_2004 | not_relevant | 0 | 0 | The paper studies the protective effects of DHEA and allopregnanolone on cell apoptosis and does not involve brexanolone or pharmacogenomics. |
| popPK | Charalampopoulos_2005 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on catecholamine production by PC12 cells, not a pharmacokinetic study of brexanolone. |
| PGx | Charalampopoulos_2005 | not_relevant | 0 | 0 | The paper discusses the physiological effects of DHEAS and allopregnanolone on catecholamine production in adrenal cells, containing no mention of brexanolone or pharmacogenomics. |
| popPK | Charalampopoulos_2006 | irrelevant | 0 | 0 | The paper discusses neurosteroids (DHEA, DHEAS, Allo) and neuronal apoptosis, containing no mention or pharmacokinetic data for brexanolone. |
| PGx | Charalampopoulos_2006 | not_relevant | 0 | 0 | The paper focuses on the neuroprotective mechanisms of endogenous neurosteroids (DHEA, Allopregnanolone) in aging and does not mention brexanolone or any pharmacogenomic influence on its PK/PD parameters. |
| popPK | Chase_2012 | irrelevant | 0 | 0 | The paper is a commentary on prognostic mortality models (SAPS-II) in ICU patients and does not contain any pharmacokinetic data for brexanolone. |
| PGx | Chase_2012 | not_relevant | 0 | 0 | The paper discusses ICU mortality prognostic models (SAPS-II) and does not mention brexanolone or pharmacogenomics. |
| popPK | Costa_1995 | irrelevant | 0 | 0 | The paper describes in vitro electrophysiological effects of progesterone withdrawal on GABA-A receptors in rats and does not report pharmacokinetic parameters for brexanolone. |
| PGx | Costa_1995 | not_relevant | 0 | 0 | The study investigates the neuropharmacology of endogenous steroid withdrawal in rats and its effect on GABAA receptors, but does not involve brexanolone or report a pharmacogenomic effect on brexanolone PK/PD. |
| popPK | Cushman_2011 | irrelevant | 0 | 0 | The paper is a behavioral pharmacology study in mice involving allopregnanolone (a metabolite of brexanolone) and ethanol, but it does not report quantitative pharmacokinetic parameters (CL, V, etc.) for brexanolone or its metabolites. |
| PGx | Cushman_2011 | not_relevant | 0 | 0 | The study investigates the genetic basis of ethanol-induced cognitive impairment and the pharmacology of allopregnanolone, not the pharmacokinetics or pharmacodynamics of brexanolone. |
| popPK | DeBattista_2024 | irrelevant | 0 | 0 | The paper is a review that mentions brexanolone only in the context of comparing it to a new drug (zuranolone), with no quantitative pharmacokinetic parameters reported. |
| PGx | DeBattista_2024 | not_relevant | 0 | 0 | The text provides a general overview of new psychotropic medications, mentioning brexanolone only in the context of its formulation, approval, and clinical use compared to zuranolone, without discussing any gene variants or pharmacogenomic effects. |
| popPK | Dodeja_2026 | irrelevant | 0 | 0 | This is a narrative review about drug transfer into human milk; brexanolone is not the subject drug and no brexanolone PK parameters appear in the evidence. |
| popPK | Durán_2009 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro receptor binding activity of allopregnanolone analogues, not the pharmacokinetics of brexanolone. |
| PGx | Durán_2009 | not_relevant | 0 | 0 | The paper reports chemical synthesis and in vitro receptor binding of allopregnanolone analogues, containing no pharmacogenomic data or in vivo PK/PD parameters for brexanolone. |
| popPK | Earl_2011 | irrelevant | 0 | 0 | The paper is an in-vitro study on calcium channel inhibition and does not contain pharmacokinetic data for brexanolone. |
| PGx | Earl_2011 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of GABA-A modulators on calcium channels in cell lines and does not report any pharmacogenomic effects or PK/PD parameters for brexanolone. |
| popPK | Etyemez_2023 | irrelevant | 0 | 0 | The study measures metabolite levels (allopregnanolone, etc.) in relation to anxiety, not brexanolone pharmacokinetics, and brexanolone is not the subject drug. |
| PGx | Etyemez_2023 | not_relevant | 0 | 0 | The paper studies endogenous progesterone metabolism in pregnancy, not the pharmacokinetics or pharmacodynamics of the drug brexanolone. |
| popPK | Fodor_2005 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology and binding assay of allopregnanolone (a metabolite) on GABA receptors, reporting no pharmacokinetic parameters. |
| PGx | Fodor_2005 | not_relevant | 0 | 0 | The paper studies the mechanism of allopregnanolone (a metabolite/analog) on GABA receptors in rat models and does not involve brexanolone pharmacokinetics or pharmacogenomics. |
| popPK | Funae_2003 | irrelevant | 0 | 0 | The paper focuses on CYP2D expression and metabolism of neurosteroids/amines in the brain, not the pharmacokinetics of brexanolone. |
| PGx | Funae_2003 | not_relevant | 0 | 0 | The paper discusses CYP2D and neurosteroids (progesterone/allopregnanolone) in the brain but does not report pharmacogenomic effects on the PK or PD parameters of brexanolone. |
| popPK | Gao_2016 | irrelevant | 0 | 0 | The study investigates the effect of PK11195 on allopregnanolone biosynthesis in meningioma cells (in vitro/mechanistic) and does not report pharmacokinetic parameters for brexanolone. |
| PGx | Gao_2016 | not_relevant | 0 | 0 | The paper studies the effect of PK11195 on meningioma cell lines and allopregnanolone biosynthesis, but does not investigate brexanolone pharmacokinetics/pharmacodynamics or the impact of genetic variants on these parameters. |
| popPK | Gao_2021 | irrelevant | 0 | 0 | The study focuses on the antitumor effects of Paeoniflorin (PF) in glioma cells and xenograft models, not the pharmacokinetics of brexanolone. |
| PGx | Gao_2021 | not_relevant | 0 | 0 | The paper discusses the effects of Paeoniflorin on glioma, not a pharmacogenomic effect on brexanolone. |
| popPK | Ghosal_2010 | irrelevant | 0 | 0 | The study concerns the pharmacokinetics/ELISA assay of allopregnanolone (a metabolite of progesterone) in Asian elephants, not the drug brexanolone. |
| PGx | Ghosal_2010 | not_relevant | 0 | 0 | The paper focuses on developing an ELISA assay to monitor reproductive cyclicity in Asian elephants, unrelated to brexanolone or pharmacogenomics. |
| popPK | Grobin_2001 | irrelevant | 0 | 0 | The paper investigates the developmental levels of allopregnanolone (a different neurosteroid) and GABA(A) receptor function in rat brain, not the pharmacokinetics of brexanolone. |
| PGx | Grobin_2001 | not_relevant | 0 | 0 | The paper studies allopregnanolone in rat development and does not mention brexanolone or human pharmacogenomics. |
| popPK | Gyenes_1994 | irrelevant | 0 | 0 | This study investigates the mechanistic effects of phosphorylation on GABA receptor function in vitro and does not report pharmacokinetic parameters for brexanolone. |
| PGx | Gyenes_1994 | not_relevant | 0 | 0 | The paper investigates GABA-A receptor phosphorylation mechanisms in cultured neurons and does not mention brexanolone or any human gene variant effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Haney_2023 | irrelevant | 0 | 0 | This paper is about AEF0117 (a CB1 signaling-specific inhibitor), not brexanolone; no brexanolone PK parameters are reported, and AEF0117 PK values largely reside in supplementary tables not provided. |
| PGx | Hart_2012 | not_relevant | 0 | 0 | Paper concerns genetic associations with subjective response to d-amphetamine, not brexanolone PK/PD parameters. |
| popPK | Horishita_2018 | irrelevant | 0 | 0 | The study investigates the mechanism of allopregnanolone on sodium channels in Xenopus oocytes and does not report pharmacokinetic parameters for brexanolone. |
| PGx | Horishita_2018 | not_relevant | 0 | 0 | The paper describes a mechanism of action (Nav1.3 inhibition) for allopregnanolone, not a pharmacogenomic effect on PK/PD for brexanolone. |
| popPK | Huang_2002 | irrelevant | 0 | 0 | The study characterizes GABA(A) receptors in rat brain slices and does not involve brexanolone or report pharmacokinetic parameters for it. |
| PGx | Huang_2002 | not_relevant | 0 | 0 | The paper characterizes GABA(A) receptors in neonatal rat brain slices and does not involve brexanolone or human pharmacogenomics. |
| popPK | Inoue_2013 | irrelevant | 0 | 0 | This is an electrophysiological study of GABAA receptors in guinea-pig adrenal medullary cells using allopregnanolone, not a pharmacokinetic study of brexanolone. |
| PGx | Inoue_2013 | not_relevant | 0 | 0 | The paper studies GABAA receptor modulation by allopregnanolone and steroids in guinea-pig adrenal cells, unrelated to brexanolone pharmacogenomics. |
| popPK | Irwin_2014 | irrelevant | 0 | 0 | The paper reviews allopregnanolone (a metabolite of brexanolone, but a distinct compound often used separately) for Alzheimer's disease, and does not provide quantitative PK parameters for brexanolone. |
| PGx | Irwin_2014 | not_relevant | 0 | 0 | The paper is a review of allopregnanolone for Alzheimer's disease and does not discuss brexanolone or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Jiang_2006 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of pregnanolone's effect on glycine receptors in rat neurons, not a pharmacokinetic study of brexanolone. |
| PGx | Jiang_2006 | not_relevant | 0 | 0 | The paper studies the pharmacodynamics of pregnanolone on glycine receptors in rat neurons, not the pharmacogenomics of brexanolone. |
| popPK | Kishimoto_2004 | irrelevant | 0 | 0 | The paper discusses CYP2D-catalyzed 21-hydroxylation of allopregnanolone and other neurosteroids in rat brain, not the pharmacokinetics of brexanolone. |
| PGx | Kishimoto_2004 | not_relevant | 0 | 0 | The paper does not report the effect of a gene variant/genotype on a PK/PD parameter for the specific drug brexanolone. |
| popPK | Lamba_2004 | irrelevant | 0 | 0 | The paper is a mechanistic study of PXR splice variants and ligand activation in human tissues, containing no pharmacokinetic parameters for brexanolone. |
| PGx | Lamba_2004 | not_relevant | 0 | 0 | The paper discusses the PXR receptor and its ligands (allopregnanolone, nicotine), but contains no data on the pharmacokinetics or pharmacodynamics of brexanolone, nor any genetic variants affecting it. |
| PGx | Lindsay_2008 | not_relevant | 2 | 3 | Review of SULT enzymes mentions allopregnanolone (related to brexanolone) as a substrate but reports no gene variant effect on brexanolone PK/PD parameters. |
| popPK | Lockhart_2002 | irrelevant | 0 | 0 | The paper reports in vitro neuroprotective effects of allopregnanolone on cell lines and contains no pharmacokinetic parameters for brexanolone or allopregnanolone. |
| PGx | Lockhart_2002 | not_relevant | 0 | 0 | The study examines the neuroprotective effects of allopregnanolone in a cell line model and does not report a pharmacogenomic effect on brexanolone. |
| popPK | Machado_2019 | irrelevant | 0 | 0 | Behavioural study in rats about fluoxetine and allopregnanolone; no brexanolone PK parameters reported. |
| popPK | Maitra_1998 | irrelevant | 0 | 0 | The paper studies GABA(A) receptor modulation by neuroactive steroids (allopregnanolone/alphaxalone) in Xenopus oocytes and does not involve brexanolone or pharmacokinetic parameters. |
| PGx | Maitra_1998 | not_relevant | 0 | 0 | The paper studies neuroactive steroids (allopregnanolone, alphaxalone) on GABA(A) receptors in Xenopus oocytes and does not involve brexanolone or human pharmacogenomics. |
| popPK | Maksay_2011 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study of GABA(A) receptor binding in mice and rats, focusing on neurosteroids, and does not report pharmacokinetic parameters for brexanolone. |
| PGx | Maksay_2011 | not_relevant | 0 | 0 | The paper studies the mechanism of action of neurosteroids (allopregnanolone, 5α-THDOC) on GABA(A) receptors in rodents and does not mention brexanolone or any human pharmacogenomic variant affecting its PK/PD. |
| popPK | Mayne_2026 | irrelevant | 0 | 0 | This is an observational study of endogenous allopregnanolone concentrations vs. psychosocial distress; brexanolone is only mentioned as a drug, with no PK parameters reported. |
| popPK | Morris_1999 | irrelevant | 0 | 0 | This is an in-vitro pharmacological study on GABA receptor modulation, not a pharmacokinetic study for brexanolone. |
| PGx | Morris_1999 | not_relevant | 0 | 0 | This paper describes the modulation of GABA receptors by neuroactive steroids and does not investigate the pharmacokinetics or pharmacodynamics of brexanolone or its relationship to specific human genotypes. |
| popPK | Mtchedlishvili_2001 | irrelevant | 0 | 0 | The paper describes in vitro electrophysiology of GABA(A) receptors in rats and does not study brexanolone or report pharmacokinetic parameters. |
| PGx | Mtchedlishvili_2001 | not_relevant | 0 | 0 | The paper studies allopregnanolone (not brexanolone) in a rat epilepsy model and does not involve human gene variants or pharmacogenomics. |
| popPK | Mtchedlishvili_2003 | irrelevant | 0 | 0 | The study is an electrophysiological investigation of GABA-A receptor modulation by allopregnanolone in rats, not a pharmacokinetic study of brexanolone. |
| PGx | Mtchedlishvili_2003 | not_relevant | 0 | 0 | The paper studies developmental changes in GABA(A) receptor sensitivity to neurosteroids in rats, not the pharmacogenomics of brexanolone. |
| popPK | Nik_2017 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological assay of GABAA receptors using neuroactive steroids (including allopregnanolone, but not brexanolone) and does not contain pharmacokinetic data. |
| PGx | Nik_2017 | not_relevant | 0 | 0 | The paper describes a high-throughput assay for GABAA receptor modulators and does not mention brexanolone or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Nipper_2019 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic (anticonvulsant) effects of ganaxolone in mice and does not report brexanolone pharmacokinetics. |
| PGx | Nipper_2019 | not_relevant | 0 | 0 | The paper studies the pharmacodynamic effect of ganaxolone, not brexanolone. |
| popPK | Niwa_2008 | irrelevant | 0 | 0 | The study investigates the in-vitro metabolism of progesterone and allopregnanolone by CYP2D enzymes, not the pharmacokinetics of brexanolone. |
| PGx | Niwa_2008 | not_relevant | 0 | 0 | The paper does not mention brexanolone; it investigates the metabolic effects of psychotropic drugs on progesterone and allopregnanolone. |
| popPK | Niwa_2009 | irrelevant | 0 | 0 | The paper is a review on the oxidation of endogenous substrates (e.g., allopregnanolone) by CYP450 enzymes and does not report population pharmacokinetic parameters for brexanolone. |
| PGx | Niwa_2009 | not_relevant | 0 | 0 | The paper is a review of CYP450 metabolism of endogenous compounds and does not report on the PK/PD of brexanolone. |
| popPK | Niwa_2015 | irrelevant | 0 | 0 | The paper is a review of in vitro CYP450 metabolism of steroid hormones (including allopregnanolone, a stereoisomer of brexanolone) and does not report quantitative population PK parameters for brexanolone. |
| PGx | Niwa_2015 | not_relevant | 0 | 0 | The paper reviews the metabolism of endogenous steroids by cytochrome P450 enzymes and does not investigate brexanolone or its pharmacokinetics/pharmacodynamics. |
| popPK | Nookala_2026 | irrelevant | 2 | 0 | Review of pediatric extrapolation strategies; brexanolone only mentioned as a case example with no PK parameter values reported. |
| PGx | Oakley_2023 | not_relevant | 2 | 3 | No drug brexanolone administered or PK/PD parameters measured; only endogenous neurosteroid metabolism linked to AKR1C variants. |
| popPK | Pierce_2020 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study on GABA receptors in Xenopus oocytes, not a pharmacokinetic study of brexanolone. |
| PGx | Pierce_2020 | not_relevant | 0 | 0 | The paper investigates GABA receptor desensitization mechanisms and does not involve brexanolide or any pharmacogenomic analysis. |
| popPK | Piette_2020 | irrelevant | 0 | 0 | The paper is a review of progesterone pharmacodynamics and safety and does not provide quantitative population PK parameters for brexanolone. |
| PGx | Piette_2020 | not_relevant | 0 | 0 | The paper is a general review of progesterone pharmacodynamics and safety; it does not discuss brexanolone or specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Pignataro_1997 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on neurosteroid binding in avian CNS, not a pharmacokinetic study of brexanolone. |
| PGx | Pignataro_1997 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of epipregnanolone and other neurosteroids on GABA(A) receptors in avian CNS, with no mention of brexanolone or pharmacogenomic variations. |
| popPK | Pignataro_2001 | irrelevant | 0 | 0 | The study investigates GABA(A) receptor pharmacology in chick optic lobes using epipregnanolone, not the pharmacokinetics of brexanolone. |
| PGx | Pignataro_2001 | not_relevant | 0 | 0 | The paper investigates the effects of the neurosteroid epipregnanolone on GABA(A) receptors in chick optic lobes and does not mention brexanolone, human genetics, or pharmacogenomics. |
| popPK | Pinna_2014 | irrelevant | 0 | 0 | This is a behavioral pharmacology study of ganaxolone (not brexanolone) in mice with no PK disposition parameters reported. |
| popPK | Prince_1993 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of steroid binding to GABAA receptors in rat brain membranes, not a pharmacokinetic study of brexanolone. |
| PGx | Prince_1993 | not_relevant | 0 | 0 | The paper studies GABA-A receptor binding in rat brain membranes and does not involve brexanolone or any human pharmacogenomic analysis of PK/PD parameters. |
| popPK | Prommer_2026 | irrelevant | 0 | 0 | The paper is a review of zuranolone (a different drug) in palliative care and does not report population pharmacokinetic parameters for brexanolone. |
| PGx | Prommer_2026 | not_relevant | 0 | 0 | The paper discusses zuranolone, not brexanolone, and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Raikes_2022 | irrelevant | 0 | 0 | The study evaluates allopregnanolone (a different drug) for Alzheimer's disease and reports imaging outcomes, not pharmacokinetic parameters for brexanolone. |
| PGx | Raikes_2022 | not_relevant | 0 | 0 | The paper does not report on brexanolone, nor does it describe a pharmacogenomic effect on PK/PD parameters. |
| popPK | Reddy_2017 | irrelevant | 0 | 0 | The paper is a mechanistic study on GABA-A receptor expression in mice and does not report pharmacokinetic parameters for brexanolone. |
| PGx | Reddy_2017 | not_relevant | 0 | 0 | The paper investigates the mechanism of GABA-A receptor regulation by progesterone in mice and does not involve the drug brexanolone or human pharmacogenomics. |
| popPK | Romeo_1994 | irrelevant | 0 | 0 | The study focuses on the behavioral pharmacology of allopregnanolone (a steroid) and its precursors, not the pharmacokinetics of brexanolone. |
| PGx | Romeo_1994 | not_relevant | 0 | 0 | The paper investigates a different drug (not brexanolone) and reports no pharmacogenomic effects on PK or PD parameters. |
| popPK | Saraf_2022 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and EEG effects of FPT in mice, not the pharmacokinetics of brexanolone. |
| PGx | Saraf_2022 | not_relevant | 0 | 0 | The paper investigates a different drug (FPT) in a mouse model and does not report pharmacogenomic effects on the PK or PD of brexanolone. |
| popPK | Savechenkov_2017 | irrelevant | 0 | 0 | The paper describes the synthesis and pharmacological evaluation of neurosteroid photoaffinity ligands (analogues of allopregnanolone) in in vitro systems, not the pharmacokinetics of brexanolone. |
| PGx | Savechenkov_2017 | not_relevant | 0 | 0 | The paper focuses on the synthesis of photoaffinity ligands for GABAA receptors and does not involve brexanolone or pharmacogenomics. |
| popPK | Sherer_2023 | irrelevant | 0 | 0 | Observational study of hormones/anxiety in pregnancy; no brexanolone PK parameters reported. |
| popPK | Sitruk-Ware_2018 | irrelevant | 0 | 0 | The paper is a review of non-clinical studies of progesterone and its metabolites, containing no quantitative pharmacokinetic parameters or specific data for brexanolone. |
| PGx | Sitruk-Ware_2018 | not_relevant | 0 | 0 | The paper discusses non-clinical studies of progesterone generally and does not report any pharmacogenomic effects on the PK or PD of brexanolone. |
| popPK | Smith_2014 | irrelevant | 0 | 0 | The study investigates the mechanism of action of pregnenolone sulfate on neuronal signaling, not the pharmacokinetics of brexanolone. |
| PGx | Smith_2014 | not_relevant | 0 | 0 | The paper studies the mechanism of action of pregnenolone sulfate (PregS) on Ca2+ signaling and CREB activation, which is distinct from brexanolone and does not report any pharmacogenomic effects. |
| popPK | Sun_2023 | irrelevant | 0 | 0 | This is a cryo-EM structural study of GABA_A receptors with allopregnanolone binding; no PK disposition parameters (CL, V, half-life, population-PK model) for brexanolone are reported. |
| popPK | Syafni_2022 | irrelevant | 0 | 0 | Natural products chemistry study of GABAA allosteric modulators; allopregnanolone is only a co-administered probe, no brexanolone PK parameters. |
| popPK | Tanchuck-Nipper_2015 | irrelevant | 0 | 0 | The paper studies ethanol and allopregnanolone in mice, and does not report pharmacokinetic parameters for brexanolone. |
| PGx | Tanchuck-Nipper_2015 | not_relevant | 0 | 0 | The paper investigates the effect of Srd5a1 genotype on ethanol's pharmacodynamic effects and withdrawal, not on the PK/PD of brexanolone. |
| popPK | Verleye_2001 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and receptor binding of etifoxine and allopregnanolone in rodents, and does not report any pharmacokinetic parameters for brexanolone. |
| PGx | Verleye_2001 | not_relevant | 0 | 0 | The paper investigates GABA(A) receptor modulation by etifoxine and allopregnanolone, not the pharmacokinetics or pharmacodynamics of brexanolone, and lacks any pharmacogenomic analysis. |
| popPK | Vuu_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of allopregnanolone, not brexanolone. |
| PGx | Vuu_2022 | not_relevant | 0 | 0 | The paper studies allopregnanolone in dogs and does not mention brexanolone or any pharmacogenomic analysis. |
| popPK | Wang_2008 | irrelevant | 0 | 0 | In vitro calcium signaling study of allopregnanolone in rat neurons; no PK disposition parameters for brexanolone. |
| popPK | Waters_1997 | irrelevant | 0 | 0 | The study investigates the cytoprotective effects of neurosteroids on rabbit renal cells and does not contain pharmacokinetic data for brexanolone. |
| PGx | Waters_1997 | not_relevant | 0 | 0 | The paper investigates cytoprotective mechanisms of GABA-A modulators in renal cells and does not mention brexanolone or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Wenzel_2021 | irrelevant | 0 | 0 | This is a pharmacodynamic/metabolite ratio study in humans focusing on neuroactive steroids and depression, not a PK parameter estimation study for brexanolone. |
| PGx | Wenzel_2021 | not_relevant | 0 | 0 | The study investigates endogenous neuroactive steroid metabolism ratios associated with depression status and does not involve the administration of exogenous brexanolone or report pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Xu_2016 | irrelevant | 0 | 0 | The study is an in-vitro investigation of breast cancer cell lines using PK11195 and does not involve brexanolone pharmacokinetics or disposition parameters. |
| PGx | Xu_2016 | not_relevant | 0 | 0 | The paper studies PK11195 and allopregnanolone biosynthesis in breast cancer cell lines, not the pharmacogenomics of brexanolone. |
| popPK | Yu_2002 | irrelevant | 0 | 0 | The paper studies allopregnanolone (a different neurosteroid), not brexanolone, and reports in-vitro functional/toxicity data rather than pharmacokinetic parameters. |
| PGx | Yu_2002 | not_relevant | 0 | 0 | The paper studies the effects of allopregnanolone and GABA on cell toxicity, not the pharmacogenomics of brexanolone. |
| popPK | Zolkowska_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for allopregnanolone and ganaxolone, not brexanolone, which is the required subject drug. |
| PGx | Zolkowska_2018 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of allopregnanolone and ganaxolone, not brexanolone, and contains no pharmacogenomic data. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | The paper discusses various unrelated drugs (rosiglitazone, GM6, T3D-959, eteplirsen, EG-1962) and contains no information on brexanolone pharmacokinetics. |
| PGx | unknown_2018 | not_relevant | 0 | 0 | The paper discusses a different drug (T3D-959) for Alzheimer's disease and does not mention brexanolone or pharmacogenomic effects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrexanolone%5D&amp;body=Drug%3A%20brexanolone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_brexanolone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 22:02 UTC</sub>
