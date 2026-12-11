<?xml version="1.0" encoding="UTF-8"?>
<!--
    Transforma ciclos.xml en una página HTML con el estilo de la web
    (1º DAW · Lenguajes de Marcas: XSLT y XPath)
    Autor: Wenzel Addug
-->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

    <xsl:output method="html" encoding="UTF-8" indent="yes"
                doctype-system="about:legacy-compat"/>

    <!-- Clave para agrupar los ciclos por familia (método Muenchian) -->
    <xsl:key name="por-familia" match="ciclo" use="familia"/>

    <xsl:template match="/ciclos">
        <html lang="es">
            <head>
                <meta charset="UTF-8"/>
                <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
                <title>Ciclos en XML | <xsl:value-of select="@centro"/></title>
                <link rel="icon" href="../img/favicon.png" type="image/png"/>
                <link rel="stylesheet" href="../vendors/fontawesome/css/all.min.css"/>
                <link rel="stylesheet" href="../css/estilos.css"/>
            </head>
            <body>
                <div class="cabecera-pagina">
                    <div class="contenedor">
                        <nav class="migas" aria-label="Estás en">
                            <ol>
                                <li><a href="../index.html">Inicio</a></li>
                                <li><a href="ensenanzas.html">Enseñanzas</a></li>
                                <li aria-current="page">Ciclos en XML</li>
                            </ol>
                        </nav>
                        <h1>Ciclos en XML</h1>
                        <p>
                            Esta página es el fichero <a href="../xml/ciclos.xml"><code>ciclos.xml</code></a> transformado con <a href="../xml/ciclos.xsl"><code>ciclos.xsl</code></a>.
                            Hay <xsl:value-of select="count(ciclo)"/> ciclos y
                            <xsl:value-of select="count(ciclo/modulos/modulo)"/> módulos guardados.
                        </p>
                    </div>
                </div>

                <main class="seccion">
                    <div class="contenedor texto">
                        <!-- Una sección por familia, en orden alfabético -->
                        <xsl:for-each select="ciclo[generate-id() = generate-id(key('por-familia', familia)[1])]">
                            <xsl:sort select="familia"/>
                            <xsl:variable name="familia" select="familia"/>
                            <h2><xsl:value-of select="$familia"/></h2>
                            <div class="tabla-envoltura">
                                <table class="tabla">
                                    <thead>
                                        <tr>
                                            <th scope="col">Siglas</th>
                                            <th scope="col">Ciclo</th>
                                            <th scope="col">Grado</th>
                                            <th scope="col">Horas en la empresa</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <xsl:for-each select="key('por-familia', $familia)">
                                            <xsl:sort select="siglas"/>
                                            <tr>
                                                <td><strong><xsl:value-of select="siglas"/></strong></td>
                                                <td><xsl:value-of select="nombre"/></td>
                                                <td><xsl:value-of select="@grado"/></td>
                                                <td>
                                                    <xsl:value-of select="horas/@empresa"/> de
                                                    <xsl:value-of select="horas/@total"/>
                                                    <xsl:if test="horas/@empresa &gt;= 1000"> (intensiva)</xsl:if>
                                                </td>
                                            </tr>
                                        </xsl:for-each>
                                    </tbody>
                                </table>
                            </div>
                        </xsl:for-each>

                        <!-- Plan de estudios de los ciclos que tienen módulos -->
                        <xsl:apply-templates select="ciclo[modulos]">
                            <xsl:sort select="siglas"/>
                        </xsl:apply-templates>

                        <p class="fuente">
                            Generado por el programa en Java (<code>java/gestor-tetuan</code>) a partir de la base de datos MySQL
                            y validado con <code>ciclos.xsd</code>.
                        </p>
                    </div>
                </main>
            </body>
        </html>
    </xsl:template>

    <xsl:template match="ciclo">
        <h2>Plan de estudios de <xsl:value-of select="siglas"/></h2>
        <div class="tabla-envoltura">
            <table class="tabla">
                <thead>
                    <tr>
                        <th scope="col">Código</th>
                        <th scope="col">Módulo</th>
                        <th scope="col">Curso</th>
                        <th scope="col">Horas</th>
                    </tr>
                </thead>
                <tbody>
                    <xsl:for-each select="modulos/modulo">
                        <tr>
                            <td>
                                <xsl:choose>
                                    <xsl:when test="@codigo = 'CMO'"><em>Optativo</em></xsl:when>
                                    <xsl:otherwise><xsl:value-of select="@codigo"/></xsl:otherwise>
                                </xsl:choose>
                            </td>
                            <td><xsl:value-of select="."/></td>
                            <td><xsl:value-of select="@curso"/>º</td>
                            <td><xsl:value-of select="@horas"/></td>
                        </tr>
                    </xsl:for-each>
                    <tr class="fila-descanso">
                        <td colspan="3">Total</td>
                        <td><xsl:value-of select="sum(modulos/modulo/@horas)"/></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </xsl:template>

</xsl:stylesheet>
