<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Forskolin&quot;}]"></div>

# Forskolin

- **generic name:** Forskolin
- **T3DB:** [T3D4827](http://www.t3db.ca/toxins/T3D4827) · **DrugBank:** [DB02587](https://go.drugbank.com/drugs/DB02587) · **PubChem:** [CID 47936](https://pubchem.ncbi.nlm.nih.gov/compound/47936)
- **groups:** investigational

## About

Potent activator of the adenylate cyclase system and the biosynthesis of cyclic AMP. From the plant Coleus forskohlii. Has antihypertensive, positive ionotropic, platelet aggregation inhibitory, and smooth muscle relaxant activities; also lowers intraocular pressure and promotes release of hormones from the pituitary gland.

- **Category:** Plant Toxin, Natural Toxin

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4827">T3DB T3D4827</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 64657-11-0 and 66575-29-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:42471">ChEBI 42471</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=forskolin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ADCY1 (activator), ADCY2 (unknown), ADCY5 (unknown), CFTR (inhibitor), CREBBP (activator), GNAS (unknown), KCNMA1 (activator), MAPK1 (activator), MUC2 (activator), SERPINE1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 06:23 | 56:48 | 0/0/0 | 0/0/0 | 0/0/0 | 593,058/84,242 | openai / gpt-6-luna | 31 | 6/25 | 31/0 | 0 |

## Coverage

- **PubMed hits:** 541 matched, 240 returned
- **screened:** 13  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hohl_1991.pdf` | Hohl CM et al., Compartmentation of cAMP in adult canin…, Circulation research (1991) | pd | 4 | [10.1161/01.res.69.5.1369](https://doi.org/10.1161/01.res.69.5.1369) | [1682066](https://www.ncbi.nlm.nih.gov/pubmed/1682066) | metadata signals extractable PD data (EC50) |
| `Jumblatt_1987.pdf` | Jumblatt JE et al., Alpha-2 adrenergic modulation of norepi…, Current eye research (1987) | pd | 4 | [10.3109/02713688709034843](https://doi.org/10.3109/02713688709034843) | [3038473](https://www.ncbi.nlm.nih.gov/pubmed/3038473) | metadata signals extractable PD data (EC50) |
| `Schudt_1991.pdf` | Schudt C et al., Zardaverine: a cyclic AMP specific PDE…, Agents and actions. Supplem… (1991) | pd | 4 |  | [1665311](https://www.ncbi.nlm.nih.gov/pubmed/1665311) | metadata signals extractable PD data (IC50) |
| `Kabeya_2020.pdf` | Kabeya T et al., Pharmacokinetic functions of human indu…, Drug metabolism and pharmac… (2020) | pgx | 7 | [10.1016/j.dmpk.2020.04.334](https://doi.org/10.1016/j.dmpk.2020.04.334) | [32651148](https://www.ncbi.nlm.nih.gov/pubmed/32651148) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-07 06:20 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbas_2024 | irrelevant | 1 | 0 | This protocol reports defatting outcomes for cocktails containing forskolin, not quantitative toxicokinetic parameters for forskolin. |
| popPK | Abdulnour-Nakhoul_2011 | irrelevant | 0 | 0 | Forskolin is used only to stimulate bicarbonate secretion; no toxicokinetic parameters or numeric values are reported. |
| PGx | Adachi_2024 | not_relevant | 0 | 0 | The paper reports forskolin-induced CYP3A4 expression, not a genotype- or phenotype-dependent change in a forskolin PK/PD parameter. |
| popPK | Adam_2005 | irrelevant | 0 | 0 | Forskolin is used as a stimulus, while the measured chloride response is not a kinetic parameter for forskolin. |
| popPK | Agné_2015 | irrelevant | 0 | 0 | Forskolin is only an experimental stimulant; no forskolin toxicokinetic parameters or numeric values are reported. |
| popPK | Alexander_2012 | irrelevant | 0 | 0 | Forskolin is only used to stimulate transport; no quantitative toxicokinetic parameters for forskolin are reported. |
| popPK | Allen-Gipson_2004 | irrelevant | 0 | 0 | Forskolin is only a cell assay stimulus, and no forskolin toxicokinetic parameters are reported. |
| popPK | Anand-Srivastava_1990 | irrelevant | 0 | 0 | Forskolin is only a stimulant comparator; no forskolin toxicokinetic parameters are reported. |
| popPK | Baggaley_2007 | irrelevant | 0 | 0 | Forskolin is used only to activate PKA; no forskolin toxicokinetic parameters are reported. |
| popPK | Bates_2007 | irrelevant | 0 | 0 | Forskolin is only used to activate chloride current; no forskolin toxicokinetic parameters are reported. |
| popPK | Baumeister_1998 | irrelevant | 0 | 0 | Forskolin is only used to stimulate adenylyl cyclase; no forskolin kinetic parameters are reported. |
| popPK | Bernard_1991 | irrelevant | 0 | 0 | Forskolin is only a cell-treatment co-exposure; no toxicokinetic parameters for it are reported. |
| popPK | Bertorello_1999 | irrelevant | 0 | 0 | Forskolin is used as a cellular stimulus, and no forskolin toxicokinetic parameters are reported. |
| PGx | Bihler_2026 | not_relevant | 0 | 0 | CFTR variants are evaluated for chloride transport responses to modulator therapy; forskolin is only an assay stimulus, with no gene-dependent PK/PD effect on forskolin reported. |
| popPK | Blount_2011 | irrelevant | 0 | 0 | Forskolin is only used to stimulate CFTR; the reported values measure ion transport, not forskolin kinetics. |
| popPK | Bogard_2014 | irrelevant | 0 | 0 | Forskolin is used to stimulate cell signaling, with no toxicokinetic parameters or numeric kinetic values reported. |
| popPK | Bomfim_2023 | irrelevant | 0 | 0 | Forskolin is only a cell-treatment reagent; no forskolin toxicokinetic parameters are reported. |
| popPK | Brezillon_2003 | irrelevant | 0 | 0 | Forskolin is only used to stimulate cAMP in an assay; no forskolin kinetic parameters are reported. |
| popPK | Bruce_2002 | irrelevant | 0 | 0 | Forskolin is a treatment, and the reported calcium-clearance changes are not kinetic parameters for forskolin. |
| PGx | Brüss_2005 | not_relevant | 0 | 0 | The variant impairs receptor-mediated inhibition of forskolin-stimulated cAMP; forskolin is an assay stimulus, not the drug whose PK/PD effect is reported. |
| popPK | Busch_1998 | irrelevant | 0 | 0 | Forskolin is only tested for an effect on the exchanger; no forskolin toxicokinetic values are reported. |
| popPK | Callahan_2004 | irrelevant | 0 | 0 | Forskolin is only a stimulus in an eel cell assay; no toxicokinetic parameters are reported. |
| PGx | Cavadas_2006 | not_relevant | 0 | 0 | Forskolin is used as an experimental stimulus; the paper does not report a genotype-dependent change in its pharmacokinetic or pharmacodynamic parameters. |
| PGx | Cederberg_2009 | not_relevant | 0 | 0 | The paper reports forskolin-induced Foxc2 expression in a reporter-cell model, not a gene-variant effect on a pharmacokinetic or pharmacodynamic parameter of forskolin. |
| popPK | Chen_2007 | irrelevant | 0 | 0 | Forskolin is only an experimental stimulus; no toxicokinetic parameters are reported. |
| popPK | Chen_2009 | irrelevant | 0 | 0 | Forskolin is used to stimulate cAMP, but no forskolin kinetic parameters or numeric values are reported. |
| popPK | Cho_2009 | irrelevant | 0 | 0 | Forskolin is only a comparator agonist; no forskolin toxicokinetic parameters are reported. |
| popPK | Cho_2019 | irrelevant | 0 | 0 | Forskolin is used only to stimulate chloride secretion, and no forskolin kinetic parameters are reported. |
| popPK | Cho_2022 | irrelevant | 0 | 0 | Forskolin is only an assay stimulant, and no forskolin toxicokinetic values are reported. |
| popPK | Cohen_2009 | irrelevant | 0 | 0 | Forskolin is only a stimulant in an in vitro assay, with no forskolin toxicokinetic parameters reported. |
| popPK | Communi_2001 | irrelevant | 0 | 0 | Forskolin is only used to stimulate cAMP accumulation; no forskolin toxicokinetic parameters are reported. |
| popPK | Conger_2013 | irrelevant | 0 | 0 | Forskolin is mentioned only as an experimental condition; no forskolin kinetic parameters or numeric values are reported. |
| popPK | Cuthbert_2015 | irrelevant | 0 | 0 | Forskolin is used as a secretagogue, but no toxicokinetic parameters or readable numeric forskolin values are reported; cited results are in figures not provided. |
| popPK | Davis_2007 | irrelevant | 0 | 0 | Forskolin is used to assess a physiological response, but no toxicokinetic parameters are reported. |
| popPK | Deng_1992 | irrelevant | 0 | 0 | Forskolin is a treatment, but the reported distribution values are for chloride, not forskolin. |
| popPK | Deng_2015 | irrelevant | 0 | 0 | Forskolin appears only as an assay stimulant; no forskolin toxicokinetic parameters or numeric values are reported. |
| PGx | Destoop_2026 | not_relevant | 0 | 0 | Forskolin is used as an assay stimulus; the study evaluates CFTR variant effects on ELX-02 response, not pharmacogenomic effects on forskolin PK or PD. |
| popPK | Dhainaut_1988 | irrelevant | 0 | 0 | This review reports no quantitative toxicokinetic parameters for forskolin. |
| popPK | Di_2021 | irrelevant | 0 | 0 | Forskolin is only an assay stimulant; the reported time-course values are for PQS, not forskolin. |
| PGx | Dowless_2005 | not_relevant | 0 | 0 | The paper studies forskolin-induced CYP3A4 gene expression, not how a genetic variant or phenotype changes a pharmacokinetic or pharmacodynamic parameter of forskolin. |
| popPK | Eggena_1990 | irrelevant | 0 | 0 | Forskolin is only a stimulus for antagonist uptake, with no forskolin kinetic parameters reported. |
| PGx | Eggo_1996 | not_relevant | 0 | 0 | No genetic variation or phenotype is linked to a forskolin PK or PD parameter; forskolin is used only to mimic cAMP signaling. |
| popPK | Enoksson_1997 | irrelevant | 0 | 0 | The study reports pharmacodynamic effects in adipose tissue, not forskolin toxicokinetic parameters. |
| PGx | Evseenko_2007 | not_relevant | 0 | 0 | ABCG2 knockdown is studied in forskolin-induced cell differentiation, not as a genetic effect on a pharmacokinetic or pharmacodynamic parameter of forskolin. |
| popPK | Fathi_1998 | irrelevant | 0 | 0 | Forskolin is only an assay stimulus; no forskolin toxicokinetic parameters are reported. |
| PGx | Franzellitti_2013 | not_relevant | 0 | 0 | No gene variant, genotype, or phenotype is linked to a pharmacokinetic or pharmacodynamic parameter of forskolin. |
| PGx | Furstova_2022 | not_relevant | 0 | 0 | Genetic variation is discussed in relation to CFTR modulator response measured using a forskolin-induced swelling assay, not an effect on forskolin PK or PD. |
| popPK | Gandhi_2009 | irrelevant | 0 | 0 | Forskolin is only a comparator in an in vitro transport study, with no toxicokinetic parameters reported. |
| popPK | Girault_1990 | irrelevant | 0 | 0 | Forskolin is reported only as an EC50 for ARPP-21 phosphorylation, not as a toxicokinetic parameter. |
| popPK | Goldring_1987 | irrelevant | 0 | 0 | Forskolin is only a treatment in a rat cell study; no toxicokinetic parameters for forskolin are reported. |
| popPK | Greene_1995 | irrelevant | 0 | 0 | Forskolin is only used to stimulate adenylate cyclase; no forskolin kinetic parameters are reported. |
| PGx | Hadcock_1990 | not_relevant | 0 | 0 | The paper studies cellular responses to forskolin, not how a gene variant or genotype changes a pharmacokinetic or pharmacodynamic parameter of forskolin. |
| popPK | Hansotia_2004 | irrelevant | 0 | 0 | Forskolin is mentioned only as an islet response, with no toxicokinetic parameters or numeric values. |
| popPK | Hardiman_2001 | irrelevant | 0 | 0 | Forskolin is only a treatment used to test fluid clearance, with no toxicokinetic parameters reported. |
| popPK | Hasegawa_1993 | irrelevant | 0 | 0 | Forskolin is only a cAMP agonist in an in vitro urea-transport assay, with no forskolin kinetic parameters reported. |
| popPK | Hernández_1994 | irrelevant | 0 | 0 | Forskolin is only a stimulation comparator; no forskolin toxicokinetic parameters are reported. |
| popPK | Hickman-Davis_2006 | irrelevant | 0 | 0 | Forskolin is only used as a treatment in an alveolar transport study, with no kinetic parameters reported. |
| popPK | Higuchi_1988 | irrelevant | 0 | 0 | Forskolin is a treatment affecting gene expression, with no toxicokinetic parameters reported. |
| popPK | Hirst_1995 | irrelevant | 0 | 0 | Forskolin is only used as an adenylyl-cyclase stimulus; no forskolin kinetic parameters are reported. |
| popPK | Hollenhorst_2022 | irrelevant | 0 | 0 | Forskolin is only a mechanistic reagent; no forskolin toxicokinetic parameters are reported. |
| popPK | Holt_2025 | irrelevant | 0 | 0 | Forskolin is used as an in vitro treatment, but no forskolin toxicokinetic parameters are reported. |
| popPK | Illek_2008 | irrelevant | 0 | 0 | Forskolin is only a comparator in in vitro experiments, with no forskolin toxicokinetic parameters reported. |
| popPK | Inan_1997 | irrelevant | 0 | 0 | Forskolin is used only to test renal vasodilation, with no toxicokinetic parameters reported. |
| popPK | Ishibashi_1993 | irrelevant | 0 | 0 | Forskolin is only a treatment affecting channel expression; no forskolin toxicokinetic parameters are reported. |
| popPK | Ito_2004 | irrelevant | 0 | 0 | Forskolin is only tested for ATP release, with no toxicokinetic parameters or numeric values reported. |
| popPK | Ito_2011 | irrelevant | 0 | 0 | Forskolin is only a treatment, and the reported kinetic values describe amyloid-β rather than forskolin. |
| popPK | Iwatsubo_2003 | irrelevant | 0 | 0 | This review discusses forskolin’s pharmacological effects but reports no toxicokinetic parameters or numeric values. |
| popPK | Iwatsubo_2006 | irrelevant | 0 | 0 | This review reports no quantitative toxicokinetic parameters for forskolin. |
| PGx | Jakob_1995 | not_relevant | 0 | 0 | The paper reports no stimulatory effect of forskolin and no gene-variant effect on a pharmacokinetic or pharmacodynamic parameter. |
| popPK | Jarrett_2017 | irrelevant | 0 | 0 | Forskolin is only a cell-treatment agent; the reported kinetics concern DNA repair, not forskolin disposition. |
| popPK | Jazwinska_2024 | irrelevant | 0 | 0 | Forskolin is used as an experimental treatment, but the paper reports no forskolin toxicokinetic parameters; its dose is not a kinetic value. |
| popPK | Jeong_2014 | irrelevant | 0 | 0 | Forskolin is an agonist used to measure mucociliary clearance, not the subject of a toxicokinetic parameter. |
| PGx | Jiang_1999 | not_relevant | 0 | 0 | The paper studies promoter responses to forskolin in a reporter assay, not a pharmacokinetic or pharmacodynamic parameter of forskolin. |
| popPK | Joo_2016 | irrelevant | 0 | 0 | Forskolin is an experimental agonist; the numeric results describe mucociliary clearance, not its disposition. |
| popPK | Joo_2021 | irrelevant | 0 | 0 | Forskolin is an experimental agonist; the paper reports physiological responses, not forskolin kinetic parameters. |
| PGx | Kabeya_2020 | not_relevant | 0 | 0 | The paper concerns intestinal cell pharmacokinetic functions and reports no gene-variant or genotype effect on a PK/PD parameter of forskolin. |
| PGx | Kedia_2009 | not_relevant | 0 | 0 | The study reports in vitro drug effects but no gene variant, genotype, or phenotype associated with a pharmacokinetic or pharmacodynamic parameter of forskolin. |
| popPK | Kenney_1999 | irrelevant | 0 | 0 | Forskolin is only a co-treatment, and no forskolin kinetic parameters are reported. |
| popPK | Kibble_2001 | irrelevant | 0 | 0 | Forskolin is only a stimulation reagent; no forskolin toxicokinetic parameters are reported. |
| PGx | Kibble_2001 | not_relevant | 0 | 0 | Forskolin is used as an experimental stimulus, and the paper reports no pharmacogenomic effect on a pharmacokinetic or pharmacodynamic parameter of forskolin. |
| popPK | Kim_2007 | irrelevant | 0 | 0 | Forskolin is only a stimulus; the reported numeric effects are for sevoflurane, not forskolin. |
| popPK | Kim_2012 | irrelevant | 0 | 0 | Forskolin is only a channel activator; no toxicokinetic parameters or values are reported. |
| popPK | Kishimoto_1994 | irrelevant | 0 | 0 | Forskolin is a treatment, while the measured clearance concerns ANP and no forskolin kinetic parameters are reported. |
| popPK | Kreindler_2009 | irrelevant | 0 | 0 | Forskolin is only an experimental stimulus, and no toxicokinetic parameters or numeric values are reported. |
| popPK | Kreindler_2012 | irrelevant | 0 | 0 | Forskolin is only mentioned as a stimulus; no toxicokinetic parameters or numeric values are reported. |
| popPK | Kurosawa_1995 | irrelevant | 0 | 0 | Forskolin is tested for effects on ciliary function, but no toxicokinetic parameter is reported. |
| popPK | Larsson_2004 | irrelevant | 0 | 0 | Forskolin is a stimulus, while the reported turnover concerns E-cadherin and provides no kinetic parameters for forskolin. |
| popPK | Leroy_2004 | irrelevant | 0 | 0 | Forskolin is only a stimulus for chloride currents; no forskolin toxicokinetic parameters are reported. |
| popPK | Leroy_2006 | irrelevant | 0 | 0 | Forskolin appears only as a stimulus for Cl⁻ currents, with no toxicokinetic parameters reported. |
| popPK | Li_2014 | irrelevant | 0 | 0 | Forskolin was used as a steroidogenesis stimulator, but no forskolin kinetic parameters or numeric values are reported. |
| popPK | Linden_1993 | irrelevant | 0 | 0 | Forskolin is only mentioned as a cAMP-stimulation reagent; no forskolin kinetic parameters are reported. |
| popPK | Liu_2005 | irrelevant | 0 | 0 | Forskolin is only a stimulation agent; no forskolin toxicokinetic parameters are reported. |
| PGx | Lo_2023 | not_relevant | 0 | 0 | Forskolin is used as an assay stimulus; the paper evaluates CFTR variant responses to CFTR modulators, not a genotype effect on forskolin pharmacokinetics or pharmacodynamics. |
| PGx | Loerch_2024 | not_relevant | 0 | 0 | The paper studies forskolin as a treatment to mature hepatocyte-like cells, not how genetic variation changes a pharmacokinetic or pharmacodynamic parameter of forskolin. |
| popPK | Lum_1999 | irrelevant | 0 | 0 | Forskolin is only a cell-treatment agent; no toxicokinetic parameters are reported. |
| popPK | Lundell_1996 | irrelevant | 0 | 0 | Forskolin is only mentioned as a cAMP stimulant; no forskolin toxicokinetic values are reported. |
| PGx | Lye_2018 | not_relevant | 0 | 0 | Forskolin is used to induce syncytialization; no gene variant, genotype, or phenotype effect on a forskolin PK or PD parameter is reported. |
| popPK | Matsukawa_2011 | irrelevant | 0 | 0 | Forskolin is only used to stimulate acid formation; kinetic measurements concern TAK-438 and lansoprazole. |
| PGx | Mayati_2018 | not_relevant | 1 | 2 | The study examines PXR knockdown/knockout effects on forskolin-induced cell differentiation, not a gene-dependent change in a pharmacokinetic or pharmacodynamic parameter of forskolin. |
| popPK | McCormick_2020 | irrelevant | 0 | 0 | Forskolin is only used to stimulate CFTR, and the reported values measure ion transport rather than forskolin kinetics. |
| popPK | Michel_1996 | irrelevant | 0 | 0 | Forskolin is tested only for its effect on follistatin mRNA, with no toxicokinetic parameters reported. |
| popPK | Miles_2000 | irrelevant | 0 | 0 | Forskolin is only an in vitro stimulus for RGS2 expression, with no toxicokinetic parameters reported. |
| popPK | Miles_2000_2 | irrelevant | 0 | 0 | Forskolin is only an in vitro treatment affecting gene expression, with no toxicokinetic parameters reported. |
| popPK | Miles_2002 | irrelevant | 0 | 0 | Forskolin is only a cell-treatment comparator and no forskolin toxicokinetic parameters are reported. |
| PGx | Miranda_2022 | not_relevant | 0 | 0 | The study uses forskolin to stimulate cAMP signaling but does not report a genotype-dependent pharmacokinetic or pharmacodynamic parameter for forskolin. |
| PGx | Moonen_2011 | not_relevant | 0 | 0 | The paper studies developmental changes in chick artery relaxation to forskolin, not effects of genetic variants or phenotypes on its PK or PD. |
| popPK | Morgan_2003 | irrelevant | 0 | 0 | Forskolin is used as a pharmacological stimulus, with no quantitative toxicokinetic parameters reported. |
| PGx | Mori_2013 | not_relevant | 0 | 0 | The study examines forskolin-induced ABCB1 expression in bovine embryos, not how an ABCB1 variant, genotype, or phenotype changes a forskolin PK or PD parameter. |
| PGx | Mori_2014 | not_relevant | 0 | 0 | The paper studies forskolin-induced ABCB1 expression, not how a genetic variant or phenotype changes a forskolin PK or PD parameter. |
| popPK | Morris_1985 | irrelevant | 0 | 0 | The study measures adenylate cyclase activation in turkey membranes, not forskolin disposition, and provides no numeric values. |
| popPK | Murthy_2000 | irrelevant | 0 | 0 | Forskolin is only used to stimulate cAMP, and no forskolin toxicokinetic parameters are reported. |
| popPK | Nakamoto_2002 | irrelevant | 0 | 0 | The study measures dye clearance induced by forskolin, not forskolin toxicokinetics, and reports no numeric kinetic values. |
| popPK | Nie_2009 | irrelevant | 0 | 0 | Forskolin is only a channel stimulant; the numeric values are not forskolin kinetic parameters. |
| popPK | Nielsen_1998 | irrelevant | 0 | 0 | Forskolin is used as a stimulus, but no toxicokinetic parameters or numeric values are reported. |
| popPK | Nordström_2009 | irrelevant | 0 | 0 | Forskolin is a treatment in a cell study, with no toxicokinetic parameters reported. |
| PGx | Ogawa_2025 | not_relevant | 0 | 0 | The paper uses forskolin in intestinal cell culture but reports no gene variant/genotype/phenotype effect on its PK or PD parameters. |
| popPK | Olson_1996 | irrelevant | 0 | 0 | Forskolin is only a stimulus in an in vitro steroidogenesis study, with no forskolin kinetic parameters reported. |
| popPK | Parruti_1993 | irrelevant | 0 | 0 | Forskolin is only a cell-treatment agent; no toxicokinetic parameters or values are reported. |
| popPK | Pittet_2001 | irrelevant | 0 | 0 | Forskolin is only a treatment in rat experiments; no forskolin toxicokinetic parameters or numeric values are reported. |
| popPK | Rankin_1989 | irrelevant | 1 | 0 | Placental clearance is described qualitatively, with no numeric forskolin kinetic parameter reported. |
| PGx | Ratjen_2025 | not_relevant | 0 | 0 | Forskolin is used only to stimulate CFTR current in vitro; the paper does not assess a genotype effect on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Richardson_2022 | irrelevant | 0 | 0 | Forskolin is used to generate syncytiotrophoblasts; the reported kinetics are for statins, not forskolin. |
| popPK | Robinson_1989 | irrelevant | 0 | 0 | Forskolin is only a placental-response stimulus; the reported clearance values measure calcium transfer, not forskolin kinetics. |
| PGx | Rodriguez_2025 | not_relevant | 0 | 0 | Forskolin is used as an assay stimulus; the paper does not report a genotype-dependent pharmacokinetic or pharmacodynamic parameter for forskolin. |
| popPK | Rosencrans_2026 | irrelevant | 0 | 0 | Forskolin is used as a treatment, but no quantitative toxicokinetic parameters for it are reported. |
| PGx | Rowe_2011 | not_relevant | 0 | 0 | The paper studies NB54 effects across CFTR genotypes; forskolin is only used to stimulate current, with no genotype-dependent forskolin PK or PD parameter reported. |
| popPK | Salaga_2021 | irrelevant | 0 | 0 | Forskolin is only an ion-transport assay stimulus; its listed concentration is not a toxicokinetic parameter. |
| popPK | Salvatore_1993 | irrelevant | 0 | 0 | Forskolin is only an assay stimulus; no toxicokinetic parameters for forskolin are reported. |
| popPK | Santillo_1999 | irrelevant | 0 | 0 | Forskolin is used only to alter cAMP in cultured cells, with no toxicokinetic parameters reported. |
| popPK | Sartori_2002 | irrelevant | 0 | 0 | Forskolin is only mentioned as a cAMP stimulus, with no quantitative toxicokinetic parameters reported. |
| PGx | Sawada_2025 | not_relevant | 0 | 0 | Forskolin is used to differentiate BeWo cells; no genotype-dependent effect on its pharmacokinetic or pharmacodynamic parameters is reported. |
| popPK | Schmid_2015 | irrelevant | 0 | 0 | Forskolin is used only as an in vitro stimulus; no forskolin toxicokinetic parameters are reported. |
| popPK | Schneider_2001 | irrelevant | 0 | 0 | Forskolin is only a cell-treatment reagent; no forskolin toxicokinetic parameters are reported. |
| popPK | Schnúr_2019 | irrelevant | 0 | 0 | Forskolin is only a comparator, and no forskolin toxicokinetic parameters are reported. |
| popPK | Schwarzer_2008 | irrelevant | 0 | 0 | Forskolin is only used to stimulate secretion; no forskolin kinetic parameters are reported. |
| popPK | Seeger_1995 | irrelevant | 0 | 0 | Forskolin is a treatment in a lung-permeability study, with no toxicokinetic parameters reported. |
| popPK | Severi_2006 | irrelevant | 0 | 0 | Forskolin is only a cAMP-pathway activator, and no forskolin toxicokinetic parameters are reported. |
| popPK | Shamsuddin_2012 | irrelevant | 0 | 0 | Forskolin is only an assay agonist, and no toxicokinetic parameters or numeric values are reported. |
| popPK | Shaw_1991 | irrelevant | 0 | 0 | Forskolin is an experimental agonist, and the reported measurements concern placental ion transfer rather than forskolin kinetics. |
| popPK | Shen_2000 | irrelevant | 0 | 0 | Forskolin is only a culture-medium supplement; no toxicokinetic parameters are reported. |
| popPK | Shepherd_2003 | irrelevant | 0 | 0 | The kinetic values are for PDE4B4 acting on cAMP, while forskolin is only a cell-treatment agent. |
| PGx | Sidhu_1995 | not_relevant | 0 | 0 | Forskolin is used as an experimental activator of cAMP signaling; the paper reports no genotype-dependent effect on a forskolin PK or PD parameter. |
| popPK | Siushansian_1997 | irrelevant | 0 | 0 | Forskolin is only a treatment used to stimulate astrocytes; no forskolin kinetic values are reported. |
| popPK | Sousa_2010 | irrelevant | 0 | 0 | Forskolin is only a treatment intervention; no toxicokinetic parameters or numeric values are reported. |
| popPK | Stanleigh_2025 | irrelevant | 0 | 0 | Forskolin is only an assay stimulus; no forskolin toxicokinetic parameters or numeric values are reported. |
| PGx | Stanleigh_2025 | not_relevant | 0 | 0 | CFTR variants affect modulator-associated CFTR function measured using forskolin-induced swelling; the paper does not report a genotype effect on forskolin PK or PD parameters. |
| popPK | Stephens_2021 | irrelevant | 0 | 0 | Forskolin is only an in vitro stimulant; no quantitative toxicokinetic parameters for forskolin are reported. |
| PGx | Streefkerk_2002 | not_relevant | 0 | 0 | Reports how pre-contraction conditions affect forskolin responses, but no gene variant, genotype, or phenotype effect. |
| PGx | Su_2023 | not_relevant | 0 | 0 | The study examines DCVC toxicity and metabolism in forskolin-stimulated cells, but reports no gene-variant effect on a forskolin PK or PD parameter. |
| PGx | Suzuki_2020 | not_relevant | 0 | 0 | The study measures diet- and extract-related CYP activity in mice, but reports no gene variant, genotype, or phenotype effect on forskolin PK/PD. |
| PGx | Szilagyi_2019 | not_relevant | 0 | 0 | No gene variant, genotype, or phenotype effect on a forskolin PK/PD parameter is reported. |
| popPK | Tamaoki_1989 | irrelevant | 0 | 0 | Forskolin is an active agent in a ciliary-function study, but no forskolin toxicokinetic parameters are reported. |
| PGx | Tiala_2007 | not_relevant | 0 | 0 | Forskolin is used as a steroidogenesis activator, but no genotype-dependent effect on its pharmacokinetic or pharmacodynamic parameters is reported. |
| popPK | Tipirneni_2017 | irrelevant | 0 | 0 | Forskolin is used to stimulate ion transport, with no toxicokinetic parameters reported. |
| popPK | Torhan_2007 | irrelevant | 0 | 0 | Forskolin is only used to stimulate cAMP production; no forskolin kinetic parameters are reported. |
| popPK | Trotta_2007 | irrelevant | 0 | 0 | Forskolin is used as an experimental treatment, but the paper reports no toxicokinetic parameters for it. |
| PGx | Uckert_2005 | not_relevant | 0 | 0 | The paper reports forskolin effects on vaginal tissue but no gene variant, genotype, or phenotype association with a pharmacokinetic or pharmacodynamic parameter. |
| popPK | Verlinden_2015 | irrelevant | 0 | 0 | Forskolin is not studied for kinetics; its analogue NKH-477 is only an assay stimulus. |
| popPK | Virgin_2010 | irrelevant | 0 | 0 | Forskolin is only a comparator in a mouse transport assay, with no toxicokinetic parameters reported. |
| popPK | Wang_1998 | irrelevant | 0 | 0 | Forskolin is only a reagent used to stimulate cAMP; no forskolin kinetic parameters are reported. |
| popPK | Wang_2016 | irrelevant | 1 | 0 | The paper reports cellular cAMP responses to forskolin, not forskolin toxicokinetic parameters; the response values are mainly in figures not provided. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | Forskolin appears only as an inducer in an in vitro signaling assay; no kinetic parameters are reported. |
| popPK | Wohlsen_2010 | irrelevant | 0 | 0 | The paper reports ciliary beat responses to forskolin, not toxicokinetic parameters. |
| popPK | Wu_2007 | irrelevant | 0 | 0 | Forskolin is only a secretion stimulus, and no forskolin toxicokinetic values are reported. |
| PGx | Yao_2026 | not_relevant | 1 | 1 | Forskolin is tested as a treatment in the LRRK2 G2019S model, but the paper does not report a genotype-dependent change in its pharmacokinetic or pharmacodynamic response. |
| popPK | Yu_2009 | irrelevant | 0 | 0 | Forskolin is only a pharmacologic intervention in mice; no forskolin toxicokinetic parameters are reported. |
| popPK | Zhao_2012 | irrelevant | 0 | 0 | Forskolin is only mentioned as a stimulus; no toxicokinetic parameters or numeric values are reported. |
| PGx | Zuo_2022 | not_relevant | 0 | 0 | Forskolin is used as a differentiation reagent; the paper does not report a genetic effect on its PK or PD parameters. |
| PGx | de_2021 | not_relevant | 0 | 0 | The study measures CFTR-modulator rescue across CFTR genotypes using forskolin to stimulate the assay; it does not report a genotype effect on a pharmacokinetic or pharmacodynamic parameter of forskolin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bforskolin%5D&amp;body=Drug%3A%20forskolin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_forskolin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
